/* Pure zero-dependency ISO/IEC 18004 QR Code SVG generator (Byte mode, Versions 1..20, EC Level L/M) */
(() => {
  "use strict";

  const GF_EXP = new Uint8Array(512);
  const GF_LOG = new Uint8Array(256);
  {
    let x = 1;
    for (let i = 0; i < 255; i++) {
      GF_EXP[i] = x;
      GF_LOG[x] = i;
      x <<= 1;
      if (x & 0x100) x ^= 0x11d;
    }
    for (let i = 255; i < 512; i++) {
      GF_EXP[i] = GF_EXP[i - 255];
    }
  }

  function gfMul(a, b) {
    if (a === 0 || b === 0) return 0;
    return GF_EXP[GF_LOG[a] + GF_LOG[b]];
  }

  function rsGeneratorPoly(ecLen) {
    let poly = [1];
    for (let i = 0; i < ecLen; i++) {
      const next = new Array(poly.length + 1).fill(0);
      const factor = GF_EXP[i];
      for (let j = 0; j < poly.length; j++) {
        next[j] ^= poly[j];
        next[j + 1] ^= gfMul(poly[j], factor);
      }
      poly = next;
    }
    return poly;
  }

  function rsEncode(data, ecLen) {
    const gen = rsGeneratorPoly(ecLen);
    const res = new Uint8Array(data.length + ecLen);
    res.set(data);
    for (let i = 0; i < data.length; i++) {
      const coef = res[i];
      if (coef !== 0) {
        for (let j = 0; j < gen.length; j++) {
          res[i + j] ^= gfMul(gen[j], coef);
        }
      }
    }
    return res.slice(data.length);
  }

  // [totalDataCodewords, ecPerBlock, g1Count, g1Data, g2Count, g2Data] for EC Level M (versions 1..20)
  const EC_M_TABLE = [
    null,
    [16, 10, 1, 16, 0, 0],
    [28, 16, 1, 28, 0, 0],
    [44, 26, 1, 44, 0, 0],
    [64, 18, 2, 32, 0, 0],
    [86, 24, 2, 43, 0, 0],
    [108, 16, 4, 27, 0, 0],
    [124, 18, 4, 31, 0, 0],
    [154, 22, 2, 38, 2, 39],
    [182, 22, 3, 36, 2, 37],
    [216, 26, 4, 43, 1, 44],
    [254, 30, 1, 50, 4, 51],
    [290, 22, 6, 36, 2, 37],
    [334, 22, 8, 37, 1, 38],
    [365, 24, 4, 40, 5, 41],
    [415, 24, 5, 41, 5, 42],
    [453, 28, 7, 45, 3, 46],
    [507, 28, 10, 46, 1, 47],
    [563, 26, 9, 43, 4, 44],
    [627, 26, 3, 44, 11, 45],
    [669, 26, 3, 41, 13, 42]
  ];

  // Fallback EC Level L for versions 18..20 if needed for very long URLs
  const EC_L_TABLE = {
    18: [721, 30, 5, 120, 1, 121],
    19: [795, 28, 3, 113, 4, 114],
    20: [861, 28, 3, 107, 5, 108]
  };

  const ALIGNMENT_POS = [
    [],
    [],
    [6, 18],
    [6, 22],
    [6, 26],
    [6, 30],
    [6, 34],
    [6, 22, 38],
    [6, 24, 42],
    [6, 26, 46],
    [6, 28, 50],
    [6, 30, 54],
    [6, 32, 58],
    [6, 34, 62],
    [6, 26, 46, 66],
    [6, 26, 48, 70],
    [6, 26, 50, 74],
    [6, 30, 54, 78],
    [6, 30, 56, 82],
    [6, 30, 58, 86],
    [6, 34, 62, 90]
  ];

  function selectVersion(byteLen) {
    for (let v = 1; v <= 20; v++) {
      const countBits = v <= 9 ? 8 : 16;
      const capBits = EC_M_TABLE[v][0] * 8;
      if (4 + countBits + byteLen * 8 <= capBits) {
        return { version: v, ecLevel: "M", spec: EC_M_TABLE[v] };
      }
    }
    for (const v of [18, 19, 20]) {
      const capBits = EC_L_TABLE[v][0] * 8;
      if (4 + 16 + byteLen * 8 <= capBits) {
        return { version: v, ecLevel: "L", spec: EC_L_TABLE[v] };
      }
    }
    throw new Error("Data too long for QR Code (max 858 bytes)");
  }

  function encodeData(bytes, version, totalDataBytes) {
    const bits = [];
    const pushBits = (val, len) => {
      for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1);
    };

    pushBits(0b0100, 4); // Byte mode
    pushBits(bytes.length, version <= 9 ? 8 : 16);
    for (const b of bytes) pushBits(b, 8);

    const maxBits = totalDataBytes * 8;
    const termLen = Math.min(4, maxBits - bits.length);
    pushBits(0, termLen);
    while (bits.length % 8 !== 0) bits.push(0);

    const codewords = [];
    for (let i = 0; i < bits.length; i += 8) {
      let byte = 0;
      for (let j = 0; j < 8; j++) byte = (byte << 1) | bits[i + j];
      codewords.push(byte);
    }

    let padIdx = 0;
    const pads = [0xec, 0x11];
    while (codewords.length < totalDataBytes) {
      codewords.push(pads[padIdx % 2]);
      padIdx++;
    }
    return new Uint8Array(codewords);
  }

  function buildCodewords(bytes, version, spec) {
    const [totalData, ecPerBlock, g1Count, g1Data, g2Count, g2Data] = spec;
    const raw = encodeData(bytes, version, totalData);
    const dataBlocks = [];
    const ecBlocks = [];
    let offset = 0;

    for (let i = 0; i < g1Count; i++) {
      const slice = raw.slice(offset, offset + g1Data);
      offset += g1Data;
      dataBlocks.push(slice);
      ecBlocks.push(rsEncode(slice, ecPerBlock));
    }
    for (let i = 0; i < g2Count; i++) {
      const slice = raw.slice(offset, offset + g2Data);
      offset += g2Data;
      dataBlocks.push(slice);
      ecBlocks.push(rsEncode(slice, ecPerBlock));
    }

    const out = [];
    const maxDataLen = Math.max(g1Data, g2Data);
    for (let i = 0; i < maxDataLen; i++) {
      for (const blk of dataBlocks) {
        if (i < blk.length) out.push(blk[i]);
      }
    }
    for (let i = 0; i < ecPerBlock; i++) {
      for (const blk of ecBlocks) {
        out.push(blk[i]);
      }
    }
    return out;
  }

  function bchFormat(ecLevel, mask) {
    // EC M = 00, EC L = 01
    const ecBits = ecLevel === "M" ? 0b00 : 0b01;
    const data = (ecBits << 3) | mask;
    let d = data << 10;
    const poly = 0b10100110111;
    for (let i = 14; i >= 10; i--) {
      if ((d >> i) & 1) d ^= poly << (i - 10);
    }
    return ((data << 10) | d) ^ 0b101010000010010;
  }

  function golayVersion(version) {
    let d = version << 12;
    const poly = 0b1111100100101;
    for (let i = 17; i >= 12; i--) {
      if ((d >> i) & 1) d ^= poly << (i - 12);
    }
    return (version << 12) | d;
  }

  function buildMatrix(version, ecLevel, codewords) {
    const size = version * 4 + 17;
    const grid = Array.from({ length: size }, () => new Int8Array(size).fill(-1));
    const reserved = Array.from({ length: size }, () => new Uint8Array(size));

    const setMod = (r, c, val, isReserved = true) => {
      if (r < 0 || r >= size || c < 0 || c >= size) return;
      grid[r][c] = val ? 1 : 0;
      if (isReserved) reserved[r][c] = 1;
    };

    const placeFinder = (tr, tc) => {
      for (let dr = -1; dr <= 7; dr++) {
        for (let dc = -1; dc <= 7; dc++) {
          const r = tr + dr;
          const c = tc + dc;
          if (r < 0 || r >= size || c < 0 || c >= size) continue;
          const inOuter = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
          let dark = false;
          if (inOuter) {
            dark =
              dr === 0 ||
              dr === 6 ||
              dc === 0 ||
              dc === 6 ||
              (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4);
          }
          setMod(r, c, dark, true);
        }
      }
    };

    placeFinder(0, 0);
    placeFinder(0, size - 7);
    placeFinder(size - 7, 0);

    // Timing patterns
    for (let i = 8; i < size - 8; i++) {
      const dark = i % 2 === 0;
      if (!reserved[6][i]) setMod(6, i, dark, true);
      if (!reserved[i][6]) setMod(i, 6, dark, true);
    }

    // Alignment patterns (skip only the 3 corners overlapping finder patterns)
    const coords = ALIGNMENT_POS[version];
    for (const ar of coords) {
      for (const ac of coords) {
        const nearTopLeft = ar <= 8 && ac <= 8;
        const nearTopRight = ar <= 8 && ac >= size - 8;
        const nearBottomLeft = ar >= size - 8 && ac <= 8;
        if (nearTopLeft || nearTopRight || nearBottomLeft) continue;
        for (let dr = -2; dr <= 2; dr++) {
          for (let dc = -2; dc <= 2; dc++) {
            const dark = Math.abs(dr) === 2 || Math.abs(dc) === 2 || (dr === 0 && dc === 0);
            setMod(ar + dr, ac + dc, dark, true);
          }
        }
      }
    }

    // Dark module
    setMod(4 * version + 9, 8, true, true);

    // Reserve format areas
    for (let i = 0; i < 9; i++) {
      if (i !== 6) {
        reserved[8][i] = 1;
        reserved[i][8] = 1;
      }
    }
    for (let i = 0; i < 8; i++) {
      reserved[8][size - 1 - i] = 1;
      reserved[size - 1 - i][8] = 1;
    }

    // Version info for V >= 7
    if (version >= 7) {
      const vBits = golayVersion(version);
      for (let i = 0; i < 18; i++) {
        const bit = (vBits >> i) & 1;
        const r = Math.floor(i / 3);
        const c = size - 11 + (i % 3);
        setMod(r, c, bit, true);
        setMod(c, r, bit, true);
      }
    }

    // Place data bits
    const bitStream = [];
    for (const cw of codewords) {
      for (let b = 7; b >= 0; b--) bitStream.push((cw >> b) & 1);
    }

    let bitIdx = 0;
    let upward = true;
    for (let col = size - 1; col > 0; col -= 2) {
      if (col === 6) col--;
      for (let step = 0; step < size; step++) {
        const r = upward ? size - 1 - step : step;
        for (let dc = 0; dc < 2; dc++) {
          const c = col - dc;
          if (!reserved[r][c]) {
            const bit = bitIdx < bitStream.length ? bitStream[bitIdx++] : 0;
            grid[r][c] = bit;
          }
        }
      }
      upward = !upward;
    }

    // Try all 8 masks & pick lowest penalty
    const maskFn = [
      (r, c) => (r + c) % 2 === 0,
      (r, c) => r % 2 === 0,
      (r, c) => c % 3 === 0,
      (r, c) => (r + c) % 3 === 0,
      (r, c) => (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0,
      (r, c) => ((r * c) % 2) + ((r * c) % 3) === 0,
      (r, c) => (((r * c) % 2) + ((r * c) % 3)) % 2 === 0,
      (r, c) => (((r + c) % 2) + ((r * c) % 3)) % 2 === 0
    ];

    let bestMask = 0;
    let bestScore = Infinity;
    let bestGrid = null;

    for (let m = 0; m < 8; m++) {
      const candidate = grid.map((row) => Int8Array.from(row));
      const fn = maskFn[m];
      for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
          if (!reserved[r][c] && fn(r, c)) {
            candidate[r][c] ^= 1;
          }
        }
      }

      // Apply format bits
      const fmt = bchFormat(ecLevel, m);
      for (let i = 0; i <= 5; i++) candidate[8][i] = (fmt >> (14 - i)) & 1;
      candidate[8][7] = (fmt >> 8) & 1;
      candidate[8][8] = (fmt >> 7) & 1;
      candidate[7][8] = (fmt >> 6) & 1;
      for (let i = 9; i <= 14; i++) candidate[14 - i][8] = (fmt >> (14 - i)) & 1;

      for (let i = 0; i < 7; i++) candidate[size - 1 - i][8] = (fmt >> (14 - i)) & 1;
      for (let i = 7; i <= 14; i++) candidate[8][size - 15 + i] = (fmt >> (14 - i)) & 1;

      const score = evaluatePenalty(candidate, size);
      if (score < bestScore) {
        bestScore = score;
        bestMask = m;
        bestGrid = candidate;
      }
    }

    return { grid: bestGrid, size, version, mask: bestMask };
  }

  function evaluatePenalty(g, size) {
    let penalty = 0;
    // Rule 1: 5+ consecutive same color in rows/cols
    for (let r = 0; r < size; r++) {
      let run = 1;
      for (let c = 1; c < size; c++) {
        if (g[r][c] === g[r][c - 1]) run++;
        else {
          if (run >= 5) penalty += 3 + (run - 5);
          run = 1;
        }
      }
      if (run >= 5) penalty += 3 + (run - 5);
    }
    for (let c = 0; c < size; c++) {
      let run = 1;
      for (let r = 1; r < size; r++) {
        if (g[r][c] === g[r - 1][c]) run++;
        else {
          if (run >= 5) penalty += 3 + (run - 5);
          run = 1;
        }
      }
      if (run >= 5) penalty += 3 + (run - 5);
    }

    // Rule 2: 2x2 blocks
    for (let r = 0; r < size - 1; r++) {
      for (let c = 0; c < size - 1; c++) {
        const v = g[r][c];
        if (v === g[r][c + 1] && v === g[r + 1][c] && v === g[r + 1][c + 1]) penalty += 3;
      }
    }

    // Rule 3: Finder-like 1:1:3:1:1 patterns
    const pat1 = [1, 0, 1, 1, 1, 0, 1, 0, 0, 0, 0];
    const pat2 = [0, 0, 0, 0, 1, 0, 1, 1, 1, 0, 1];
    for (let r = 0; r < size; r++) {
      for (let c = 0; c <= size - 11; c++) {
        let m1 = true, m2 = true, m3 = true, m4 = true;
        for (let k = 0; k < 11; k++) {
          if (g[r][c + k] !== pat1[k]) m1 = false;
          if (g[r][c + k] !== pat2[k]) m2 = false;
          if (g[c + k][r] !== pat1[k]) m3 = false;
          if (g[c + k][r] !== pat2[k]) m4 = false;
        }
        if (m1 || m2) penalty += 40;
        if (m3 || m4) penalty += 40;
      }
    }

    // Rule 4: Dark ratio
    let dark = 0;
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) dark += g[r][c];
    }
    const pct = (dark * 100) / (size * size);
    penalty += Math.floor(Math.abs(pct - 50) / 5) * 10;
    return penalty;
  }

  function generateMatrix(text) {
    const bytes = new TextEncoder().encode(text);
    const { version, ecLevel, spec } = selectVersion(bytes.length);
    const codewords = buildCodewords(bytes, version, spec);
    return buildMatrix(version, ecLevel, codewords);
  }

  function renderSVG(text, pixelSize = 240) {
    const { grid, size } = generateMatrix(text);
    const quiet = 4;
    const total = size + quiet * 2;
    let paths = "";
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (grid[r][c]) {
          paths += `M${c + quiet},${r + quiet}h1v1h-1z`;
        }
      }
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${total} ${total}" width="${pixelSize}" height="${pixelSize}" shape-rendering="crispEdges" role="img" aria-label="QR Code"><rect width="${total}" height="${total}" fill="#ffffff"/><path d="${paths}" fill="#000000"/></svg>`;
  }

  window.AI216_QR = { generateMatrix, renderSVG };
})();
