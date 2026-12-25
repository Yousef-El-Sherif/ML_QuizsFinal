/* Compact binary + Base64URL Sync Codec for AI216 Cosmos */
(() => {
  "use strict";

  const MODES = ["quiz", "study", "flashcard"];
  const PARTS = ["all", "part1", "part2"];
  const SPECIALS = ["all", "unanswered", "wrong", "bookmarked", "warning", "repeated"];

  function toBase64Url(bytes) {
    let bin = "";
    for (let i = 0; i < bytes.length; i++) {
      bin += String.fromCharCode(bytes[i]);
    }
    return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }

  function fromBase64Url(str) {
    const pad = str.length % 4 === 0 ? "" : "=".repeat(4 - (str.length % 4));
    const b64 = str.replace(/-/g, "+").replace(/_/g, "/") + pad;
    const bin = atob(b64);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) {
      out[i] = bin.charCodeAt(i);
    }
    return out;
  }

  function encodeState(state, questions) {
    const idToIdx = new Map(questions.map((q, i) => [q.id, i]));
    const quizList = ["all", ...Array.from(new Set(questions.map((q) => q.quiz))).sort((a, b) => parseInt(a.replace("Quiz_", ""), 10) - parseInt(b.replace("Quiz_", ""), 10))];
    const tagList = ["all", ...Array.from(new Set(questions.map((q) => q.tag))).sort()];

    const lastIdx = state.lastQid && idToIdx.has(state.lastQid) ? idToIdx.get(state.lastQid) : 0xffff;
    const modeIdx = Math.max(0, MODES.indexOf(state.mode));
    const partIdx = Math.max(0, PARTS.indexOf(state.part));
    const specIdx = Math.max(0, SPECIALS.indexOf(state.special));
    const quizIdx = Math.max(0, quizList.indexOf(state.quiz));
    const tagIdx = Math.max(0, tagList.indexOf(state.tag));

    const langBits =
      ((state.qLang === "ar" ? 1 : 0) << 0) |
      ((state.expLang === "ar" ? 1 : 0) << 1) |
      ((state.uiLang === "ar" ? 1 : 0) << 2) |
      ((state.shuffle ? 1 : 0) << 3) |
      ((state.sprint ? 1 : 0) << 4);

    const page = Math.min(65535, Math.max(1, Number(state.page) || 1));
    const flashIdx = Math.min(65535, Math.max(0, Number(state.flashIdx) || 0));

    // Header: 11 bytes (without encoding strategy byte)
    const header = [
      0x01, // Codec format placeholder (replaced at byte 0 with 1=sparse, 2=dense)
      langBits,
      (modeIdx & 0x03) | ((partIdx & 0x03) << 2) | ((specIdx & 0x0f) << 4),
      quizIdx & 0xff,
      tagIdx & 0xff,
      (lastIdx >> 8) & 0xff,
      lastIdx & 0xff,
      (page >> 8) & 0xff,
      page & 0xff,
      (flashIdx >> 8) & 0xff,
      flashIdx & 0xff
    ];

    const bmSet = new Set(state.bookmarks || []);

    // Strategy 1: Sparse list of touched questions
    // Each entry: 3 bytes -> [idxHi(8), idxLo(8) wait: idx up to 412 needs 9 bits!]
    // Pack into 24 bits: [idx(10 bits), ansCode(3 bits: 0=none, 1..4=opt0..3), revealed(1 bit), bookmarked(1 bit), unused(9 bits)] -> actually 2 bytes per entry!!
    // 10 bits idx (0..1023) + 3 bits ans (0..4) + 1 bit revealed + 1 bit bookmarked = 15 bits! Fits in 2 bytes!
    const sparseBytes = [];
    for (let i = 0; i < questions.length; i++) {
      const qid = questions[i].id;
      const ans = state.answers[qid];
      const ansCode = ans !== undefined && ans >= 0 && ans <= 3 ? ans + 1 : 0;
      const rev = state.revealed && state.revealed[qid] ? 1 : 0;
      const bm = bmSet.has(qid) ? 1 : 0;
      if (ansCode === 0 && rev === 0 && bm === 0) continue;

      const packed = (i << 6) | (ansCode << 3) | (rev << 2) | (bm << 1);
      sparseBytes.push((packed >> 8) & 0xff, packed & 0xff);
    }

    // Strategy 2: Dense bitpacked (always fixed size: 413 * 5 bits = 2065 bits = 259 bytes)
    const totalDenseBits = questions.length * 5;
    const denseBytes = new Uint8Array(Math.ceil(totalDenseBits / 8));
    let bitPos = 0;
    const writeBits = (val, count) => {
      for (let b = count - 1; b >= 0; b--) {
        if ((val >> b) & 1) {
          denseBytes[bitPos >> 3] |= 1 << (7 - (bitPos & 7));
        }
        bitPos++;
      }
    };

    for (let i = 0; i < questions.length; i++) {
      const qid = questions[i].id;
      const ans = state.answers[qid];
      const ansCode = ans !== undefined && ans >= 0 && ans <= 3 ? ans + 1 : 0;
      const rev = state.revealed && state.revealed[qid] ? 1 : 0;
      const bm = bmSet.has(qid) ? 1 : 0;
      writeBits(ansCode, 3);
      writeBits(rev, 1);
      writeBits(bm, 1);
    }

    let payload;
    if (sparseBytes.length <= denseBytes.length) {
      header[0] = 0x01; // sparse
      payload = new Uint8Array(header.length + sparseBytes.length);
      payload.set(header, 0);
      payload.set(sparseBytes, header.length);
    } else {
      header[0] = 0x02; // dense
      payload = new Uint8Array(header.length + denseBytes.length);
      payload.set(header, 0);
      payload.set(denseBytes, header.length);
    }

    return toBase64Url(payload);
  }

  function decodeState(token, questions) {
    const bytes = fromBase64Url(token.trim());
    if (bytes.length < 11) throw new Error("Invalid sync token");

    const quizList = ["all", ...Array.from(new Set(questions.map((q) => q.quiz))).sort((a, b) => parseInt(a.replace("Quiz_", ""), 10) - parseInt(b.replace("Quiz_", ""), 10))];
    const tagList = ["all", ...Array.from(new Set(questions.map((q) => q.tag))).sort()];

    const strategy = bytes[0];
    if (strategy !== 0x01 && strategy !== 0x02) throw new Error("Unsupported sync version");

    const langBits = bytes[1];
    const modePartSpec = bytes[2];
    const quizIdx = bytes[3];
    const tagIdx = bytes[4];
    const lastIdx = (bytes[5] << 8) | bytes[6];
    const page = (bytes[7] << 8) | bytes[8];
    const flashIdx = (bytes[9] << 8) | bytes[10];

    const modeIdx = modePartSpec & 0x03;
    const partIdx = (modePartSpec >> 2) & 0x03;
    const specIdx = (modePartSpec >> 4) & 0x0f;

    const answers = {};
    const revealed = {};
    const bookmarks = [];

    if (strategy === 0x01) {
      for (let off = 11; off + 1 < bytes.length; off += 2) {
        const packed = (bytes[off] << 8) | bytes[off + 1];
        const qIdx = (packed >> 6) & 0x3ff;
        const ansCode = (packed >> 3) & 0x07;
        const rev = (packed >> 2) & 0x01;
        const bm = (packed >> 1) & 0x01;
        if (qIdx >= questions.length) continue;
        const qid = questions[qIdx].id;
        if (ansCode >= 1 && ansCode <= 4) answers[qid] = ansCode - 1;
        if (rev) revealed[qid] = true;
        if (bm) bookmarks.push(qid);
      }
    } else {
      let bitPos = 0;
      const body = bytes.slice(11);
      const readBits = (count) => {
        let v = 0;
        for (let b = 0; b < count; b++) {
          const byteIdx = bitPos >> 3;
          const bit = byteIdx < body.length ? (body[byteIdx] >> (7 - (bitPos & 7))) & 1 : 0;
          v = (v << 1) | bit;
          bitPos++;
        }
        return v;
      };
      for (let i = 0; i < questions.length; i++) {
        const ansCode = readBits(3);
        const rev = readBits(1);
        const bm = readBits(1);
        const qid = questions[i].id;
        if (ansCode >= 1 && ansCode <= 4) answers[qid] = ansCode - 1;
        if (rev) revealed[qid] = true;
        if (bm) bookmarks.push(qid);
      }
    }

    return {
      qLang: (langBits & 1) ? "ar" : "en",
      expLang: (langBits & 2) ? "ar" : "en",
      uiLang: (langBits & 4) ? "ar" : "en",
      shuffle: Boolean(langBits & 8),
      sprint: Boolean(langBits & 16),
      mode: MODES[modeIdx] || "quiz",
      part: PARTS[partIdx] || "all",
      special: SPECIALS[specIdx] || "all",
      quiz: quizList[quizIdx] || "all",
      tag: tagList[tagIdx] || "all",
      lastQid: lastIdx < questions.length ? questions[lastIdx].id : null,
      page: Math.max(1, page),
      flashIdx: Math.max(0, flashIdx),
      answers,
      revealed,
      bookmarks
    };
  }

  window.AI216_SYNC = { encodeState, decodeState };
})();
