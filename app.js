(() => {
  "use strict";

  const QUESTIONS = Array.isArray(window.AI216_QUESTIONS) ? window.AI216_QUESTIONS : [];
  const STORAGE_KEY = "ai216_cosmos_state_v1";

  const I18N = {
    ar: {
      appTitle: "مرصد كويزات تعلم الآلة",
      courseSubtitle: "Machine Learning & Pattern Recognition · Delta University · DULMS Previews",
      heroHeading: "بنك أسئلة كويزات AI216 المتكامل",
      heroDesc:
        "413 سؤال فريد مجمّعين من 8 كويزات مفتوحة على دالمز، مقسّمين حسب تركيز الامتحان النظري (د. دينا سيف — 23/12) مع تفسير كامل لكل إجابة وأوضاع تدريب تفاعلية.",
      statUnique: "سؤال فريد",
      statPart1: "تركيز الامتحان",
      statPart2: "باقي الأسئلة",
      statSolved: "اتحل صح",
      notesSummary: "📡 تفاصيل الترتيب، الكويزات المقفولة، ودلالات العلامات (اضغط للعرض)",
      noteWhyOrderTitle: "ليه الترتيب كده:",
      noteWhyOrderBody:
        "د. دينا سيف نزلت إعلان على دالمز يوم 23/12 إن التركيز في النظري على ML03 و ML04 و ML05 و ML08، غير أكواد المحاضرات. فالجزء الأول فيه المحاضرات دي بس (254 سؤال)، والجزء التاني فيه الباقي (مشروع ML، مقدمة ML، وشجرات القرار — 159 سؤال).",
      noteMissingTitle: "كويزات ملهاش Preview (4 من 12):",
      noteMissingBody:
        "Quiz_2 (22 أكتوبر) و Quiz_36 (19 ديسمبر) ماحدش عمله فمفيش محاولة أصلاً؛ Quiz_10 (27 أكتوبر) و Quiz_31 (15 ديسمبر) اتعملوا بس إظهار الإجابات مقفول فزرار Preview مقفول. إجمالي أسئلة الـ previews قبل شيل المتكرر 443 سؤال (30 سؤال مكررين بين Quiz_1 و Quiz_16).",
      modeQuiz: "وضع الاختبار التفاعلي",
      modeStudy: "وضع المراجعة (الحل ظاهر)",
      modeFlash: "وضع التركيز (سؤال بسؤال)",
      modeMistakes: "سجل الأخطاء",
      partAll: "كل الأسئلة",
      part1: "الجزء الأول — تركيز الامتحان",
      part2: "الجزء التاني — الباقي",
      searchPlaceholder: "ابحث في الأسئلة أو الخيارات أو الشرح (عربي / إنجليزي)...",
      allQuizzes: "كل الكويزات (8)",
      allTags: "كل المحاضرات",
      specialAll: "كل الحالات",
      specialUnanswered: "لسه ماتحلّتش",
      specialWrong: "إجاباتي الغلط ❌",
      specialMistakeLog: "سجل الأخطاء 📕",
      specialBookmarked: "المحفوظة ⭐",
      specialWarning: "فيها ملاحظة دالمز ⚠️ (6)",
      specialRepeated: "أسئلة متكررة 🔁 (30)",
      shuffleLabel: "ترتيب عشوائي",
      sprintLabel: "تحدي 25 سؤال",
      resetProgress: "تصفير التقدم",
      langMenuTitle: "التحكم في اللغة",
      scopeLabel: "عايز تغيّر لغة إيه؟",
      scopeExp: "التفسير بس",
      scopeQ: "الأسئلة بس",
      scopeBoth: "الاتنين مع بعض",
      qLangStatus: "لغة الأسئلة والخيارات:",
      expLangStatus: "لغة التفسير والشرح:",
      uiLangStatus: "لغة واجهة الموقع:",
      resetLang: "استعادة الافتراضي (أسئلة EN + تفسير AR)",
      revealAnswer: "إظهار الإجابة والتفسير",
      clearAnswer: "إعادة المحاولة",
      part1Badge: "تركيز الامتحان",
      part2Badge: "باقي المنهج",
      warningBadge: "⚠️ ملاحظة دالمز",
      repeatPrefix: "🔁 متكرر ×2 (Quiz_1, Quiz_16)",
      emptyTitle: "لا توجد أسئلة مطابقة للفلاتر الحالية",
      emptyDesc: "جرّب تغيير البحث أو اختيار جزء أو كويز آخر.",
      prevCard: "السابق",
      nextCard: "التالي",
      showAllOpt: "عرض الكل",
      perPageSuffix: "/ صفحة",
      confirmReset: "هل أنت متأكد من مسح كل الإجابات والمحفوظات؟",
      showingCount: (n) => `عرض ${n} سؤال`,
      cardOf: (i, total) => `سؤال ${i} من ${total}`,
      targetPrompt: {
        explanation: "اختار لغة التفسير:",
        question: "اختار لغة الأسئلة والخيارات:",
        both: "اختار لغة الأسئلة والتفسير معاً:"
      },
      swapBtn: {
        explanation: "بدّل لغة التفسير دلوقتي",
        question: "بدّل لغة الأسئلة دلوقتي",
        both: "بدّل لغة الاتنين مع بعض دلوقتي"
      },
      syncBtnLabel: "مزامنة / رابط",
      resumeLast: "كمّل من آخر سؤال",
      syncModalTitle: "نقل التقدم للموبايل / رابط الاستكمال",
      syncModalSub:
        "كل مستخدم بياخد رابط فريد مضغوط فيه كل إجاباته، محفوظاته، وآخر سؤال وقف عنده. امسح الـ QR Code أو انسخ الرابط وافتحه من الموبايل لتكمل من نفس النقطة.",
      copySyncLink: "نسخ رابط الاستكمال",
      copiedToast: "✓ تم نسخ رابط الاستكمال الخاص بك!",
      fileOriginWarn:
        "🌐 أنت فاتح النسخة المحلية، لكن الرابط والـ QR تم ربطهم تلقائياً بموقعك الأونلاين عشان يفتحوا على الموبايل فوراً.",
      importBoxTitle: "📥 معاك رابط أو كود من جهاز تاني؟ الصقه هنا",
      importApplyBtn: "تطبيق",
      conflictTitle: "تم اكتشاف تقدم محفوظ على الجهاز ده",
      conflictDesc: "الرابط اللي فتحته فيه تقدم، والجهاز الحالي عليه حل محفوظ قبل كده. تحب تعمل إيه؟",
      localProgressLbl: "تقدم الجهاز الحالي",
      incomingProgressLbl: "تقدم الرابط الجديد",
      mergeBtn: "دمج التقدمين معاً (مُوصى به)",
      replaceBtn: "استبدال بتقدم الرابط فقط",
      cancelBtn: "إلغاء (خلي التقدم الحالي)",
      syncRestoredToast: "🚀 تم استعادة تقدمك ونقلك لآخر سؤال!",
      syncMergedToast: "✨ تم دمج التقدمين معاً بنجاح!",
      invalidSyncToast: "⚠️ الرابط أو الكود غير صالح",
      solvedSuffix: "محلول",
      mistakesEmptyTitle: "سجل الأخطاء فاضي 🎉",
      mistakesEmptyDesc: "مفيش أسئلة غلط مسجلة حالياً (أو مفيش نتائج مطابقة للفلاتر). أي سؤال تغلط فيه هيتسجل هنا تلقائياً للمراجعة.",
      mistakesTotalLbl: "إجمالي سجل الأخطاء:",
      mistakesStillWrongLbl: "لسه غلط:",
      mistakesFixedLbl: "اتصلّح بعد المراجعة:",
      mistakesRetestBtn: "🎯 إعادة اختبار أسئلة السجل",
      mistakesClearFixedBtn: "🧹 مسح اللي اتصلّح من السجل",
      mistakesWrongCount: (n) => `غلطت فيه ${n} مرة`,
      mistakesStatusWrong: "❌ لسه غلط",
      mistakesStatusFixed: "✅ اتصلّح لاحقاً",
      mistakesPickedLbl: "إجابتك الغلط:",
      mistakesPickedHistorical: "اخترت إجابة خاطئة سابقاً",
      mistakesRightLbl: "الإجابة الصحيحة:",
      mistakesJumpBtn: "عرض السؤال",
      mistakesRemoveBtn: "إزالة من السجل",
      mistakesRetestToast: "🎯 تم تجهيز أسئلة سجل الأخطاء لإعادة الاختبار!",
      offlineChecking: "أوفلاين",
      offlineReadyLabel: "جاهز أوفلاين",
      offlineActiveLabel: "وضع بدون نت",
      offlineLocalFileLabel: "ملف محلي",
      installAppShort: "تثبيت",
      installAppFull: "تثبيت التطبيق على الجهاز (PWA)",
      offlineModalTitle: "التشغيل بدون إنترنت (Offline & PWA)",
      offlineModalSub:
        "الخطوط والـ 413 سؤال والأكواد كلهم مخزنين محلياً بدون أي اعتماد على الإنترنت. بعد أول زيارة بيفتح الموقع من نفس الرابط حتى بدون نت.",
      netStateLbl: "حالة الاتصال",
      cacheStateLbl: "حالة الكاش (SW)",
      refreshCacheBtn: "تحديث ملفات الأوفلاين من الإنترنت",
      downloadOfflineBtn: "تنزيل نسخة أوفلاين (ملف HTML واحد)",
      offlineInstallTip:
        "💡 على الآيفون أو أندرويد: لو زر التثبيت ماظهرش، افتح قائمة المتصفح واختر \"إضافة إلى الشاشة الرئيسية / Add to Home Screen\" ليشتغل كتطبيق مستقل أوفلاين.",
      netOnlineVal: "🟢 متصل بالإنترنت",
      netOfflineVal: "🟠 بدون إنترنت (Offline)",
      cacheReadyVal: "✅ مخزّن بالكامل",
      cacheLocalVal: "💾 يعمل من الملف المحلي",
      cachePendingVal: "⏳ جاري التجهيز...",
      cacheUpdatedToast: "✅ تم تحديث ملفات الأوفلاين بنجاح!",
      offlineExportReadyToast: "💾 تم تجهيز وتنزيل نسخة الأوفلاين (ملف واحد)!",
      offlineExportWorking: "⏳ جاري تجميع ملف الأوفلاين..."
    },
    en: {
      appTitle: "AI216 Cosmos Observatory",
      courseSubtitle: "Machine Learning & Pattern Recognition · Delta University · DULMS Previews",
      heroHeading: "AI216 Complete ML Quiz Bank",
      heroDesc:
        "413 unique questions collected from 8 DULMS quiz previews, organized by exam focus (Dr. Dina Seif — Dec 23) with full explanations and interactive practice modes.",
      statUnique: "Unique Questions",
      statPart1: "Exam Focus",
      statPart2: "Remaining",
      statSolved: "Solved Right",
      notesSummary: "📡 Ordering details, locked quizzes & symbol legend (Click to expand)",
      noteWhyOrderTitle: "Why this ordering:",
      noteWhyOrderBody:
        "Dr. Dina Seif announced on Dec 23 that theoretical exam focus is on ML03, ML04, ML05, and ML08 plus lecture code. Part 1 contains those lectures (254 questions), and Part 2 contains the rest (ML Project, ML Intro, and Decision Trees — 159 questions).",
      noteMissingTitle: "Quizzes without preview (4 of 12):",
      noteMissingBody:
        "Quiz_2 (Oct 22) and Quiz_36 (Dec 19) had no attempts; Quiz_10 (Oct 27) and Quiz_31 (Dec 15) were attempted with answer preview disabled. Total preview questions before deduplication: 443 (30 duplicates between Quiz_1 and Quiz_16).",
      modeQuiz: "Interactive Quiz",
      modeStudy: "Review Mode (Answers Shown)",
      modeFlash: "Focus Orbit (One by One)",
      modeMistakes: "Mistakes Log",
      partAll: "All Questions",
      part1: "Part 1 — Exam Focus",
      part2: "Part 2 — Remaining",
      searchPlaceholder: "Search questions, choices, or explanations (AR / EN)...",
      allQuizzes: "All Quizzes (8)",
      allTags: "All Lectures",
      specialAll: "All Statuses",
      specialUnanswered: "Unanswered",
      specialWrong: "My Mistakes ❌",
      specialMistakeLog: "Mistakes Log 📕",
      specialBookmarked: "Bookmarked ⭐",
      specialWarning: "DULMS Ambiguity ⚠️ (6)",
      specialRepeated: "Repeated 🔁 (30)",
      shuffleLabel: "Shuffle Order",
      sprintLabel: "25-Q Sprint",
      resetProgress: "Reset Progress",
      langMenuTitle: "Language Control",
      scopeLabel: "What would you like to translate?",
      scopeExp: "Explanations Only",
      scopeQ: "Questions Only",
      scopeBoth: "Both Together",
      qLangStatus: "Questions & Options:",
      expLangStatus: "Explanations:",
      uiLangStatus: "Interface Language:",
      resetLang: "Reset Default (Questions EN + Exp AR)",
      revealAnswer: "Reveal Answer & Explanation",
      clearAnswer: "Retry Question",
      part1Badge: "Exam Focus",
      part2Badge: "Rest of Course",
      warningBadge: "⚠️ DULMS Note",
      repeatPrefix: "🔁 Repeated ×2 (Quiz_1, Quiz_16)",
      emptyTitle: "No questions match your current filters",
      emptyDesc: "Try clearing the search or choosing another part or quiz.",
      prevCard: "Previous",
      nextCard: "Next",
      showAllOpt: "Show All",
      perPageSuffix: "/ page",
      confirmReset: "Reset all saved answers and bookmarks?",
      showingCount: (n) => `Showing ${n} questions`,
      cardOf: (i, total) => `Question ${i} of ${total}`,
      targetPrompt: {
        explanation: "Choose explanation language:",
        question: "Choose questions & choices language:",
        both: "Choose language for both together:"
      },
      swapBtn: {
        explanation: "Flip Explanation Language Now",
        question: "Flip Question Language Now",
        both: "Flip Both Together Now"
      },
      syncBtnLabel: "Sync / Link",
      resumeLast: "Resume Last Question",
      syncModalTitle: "Continue on Mobile / Resume Link",
      syncModalSub:
        "Each user gets a unique compressed link containing their answers, bookmarks, and last question. Scan the QR code or copy the link below to resume anywhere.",
      copySyncLink: "Copy Resume Link",
      copiedToast: "✓ Unique resume link copied!",
      fileOriginWarn:
        "🌐 Opened locally via file:// — the QR and link automatically point to your live GitHub Pages URL so they open directly on mobile.",
      importBoxTitle: "📥 Have a link or code from another device? Paste here",
      importApplyBtn: "Apply",
      conflictTitle: "Existing Progress Found on This Device",
      conflictDesc: "The link you opened has saved progress, and this device also has existing progress. What would you like to do?",
      localProgressLbl: "Current Device",
      incomingProgressLbl: "Incoming Link",
      mergeBtn: "Merge Both Together (Recommended)",
      replaceBtn: "Replace With Link Progress",
      cancelBtn: "Cancel (Keep Current)",
      syncRestoredToast: "🚀 Progress restored! Resuming from your last question.",
      syncMergedToast: "✨ Progress merged successfully!",
      invalidSyncToast: "⚠️ Invalid sync link or token",
      solvedSuffix: "solved",
      mistakesEmptyTitle: "Your Mistakes Log is empty 🎉",
      mistakesEmptyDesc: "No recorded mistakes yet (or none match your active filters). Any question you miss will appear here automatically for review.",
      mistakesTotalLbl: "Total Logged:",
      mistakesStillWrongLbl: "Still Wrong:",
      mistakesFixedLbl: "Resolved Later:",
      mistakesRetestBtn: "🎯 Re-test Logged Mistakes",
      mistakesClearFixedBtn: "🧹 Clear Resolved",
      mistakesWrongCount: (n) => `Missed ${n}x`,
      mistakesStatusWrong: "❌ Still Wrong",
      mistakesStatusFixed: "✅ Fixed Later",
      mistakesPickedLbl: "Your Wrong Pick:",
      mistakesPickedHistorical: "Previously missed",
      mistakesRightLbl: "Correct Answer:",
      mistakesJumpBtn: "Open Question",
      mistakesRemoveBtn: "Remove from Log",
      mistakesRetestToast: "🎯 Mistakes Log questions ready to re-test!",
      offlineChecking: "Offline",
      offlineReadyLabel: "Offline Ready",
      offlineActiveLabel: "Offline Mode",
      offlineLocalFileLabel: "Local File",
      installAppShort: "Install",
      installAppFull: "Install App on Device (PWA)",
      offlineModalTitle: "Offline Mode & PWA Center",
      offlineModalSub:
        "All fonts, all 413 questions, and app scripts are stored locally with zero external dependencies. After one visit, the site opens from the same link without internet.",
      netStateLbl: "Connection",
      cacheStateLbl: "Offline Cache (SW)",
      refreshCacheBtn: "Refresh Offline Cache From Web",
      downloadOfflineBtn: "Download Standalone Offline HTML",
      offlineInstallTip:
        "💡 On iPhone or Android: if the Install button isn't shown, open browser menu and choose \"Add to Home Screen\" to use it as a standalone offline app.",
      netOnlineVal: "🟢 Online",
      netOfflineVal: "🟠 Offline",
      cacheReadyVal: "✅ Fully Cached",
      cacheLocalVal: "💾 Running From Local File",
      cachePendingVal: "⏳ Caching...",
      cacheUpdatedToast: "✅ Offline cache refreshed!",
      offlineExportReadyToast: "💾 Standalone offline HTML downloaded!",
      offlineExportWorking: "⏳ Building offline single-file..."
    }
  };

  const DEFAULT_STATE = {
    qLang: "en",
    expLang: "ar",
    uiLang: "ar",
    langScope: "explanation",
    mode: "quiz",
    part: "all",
    quiz: "all",
    tag: "all",
    special: "all",
    search: "",
    shuffle: false,
    sprint: false,
    perPage: "50",
    page: 1,
    flashIdx: 0,
    lastQid: null,
    answers: {},
    revealed: {},
    bookmarks: [],
    mistakeLog: {},
    shuffledOrder: []
  };

  function backfillMistakeLog(targetState) {
    if (!targetState.mistakeLog || typeof targetState.mistakeLog !== "object") {
      targetState.mistakeLog = {};
    }
    const qMap = new Map(QUESTIONS.map((q) => [q.id, q]));
    let changed = false;
    Object.entries(targetState.answers || {}).forEach(([qid, ansIdx]) => {
      const q = qMap.get(qid);
      if (!q) return;
      if (!q.correctIndices.includes(ansIdx) && !targetState.mistakeLog[qid]) {
        targetState.mistakeLog[qid] = { count: 1, picked: [ansIdx], lastAt: 0 };
        changed = true;
      }
    });
    return changed;
  }

  function recordMistake(q, idx) {
    if (!q || q.correctIndices.includes(idx)) return;
    if (!state.mistakeLog || typeof state.mistakeLog !== "object") {
      state.mistakeLog = {};
    }
    const prev = state.mistakeLog[q.id] || { count: 0, picked: [], lastAt: 0 };
    const picked = Array.isArray(prev.picked) ? [...prev.picked] : [];
    if (!picked.includes(idx)) picked.push(idx);
    state.mistakeLog[q.id] = {
      count: (prev.count || 0) + 1,
      picked,
      lastAt: Date.now()
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...DEFAULT_STATE };
      const parsed = JSON.parse(raw);
      return { ...DEFAULT_STATE, ...parsed };
    } catch {
      return { ...DEFAULT_STATE };
    }
  }

  let state = loadState();
  const backfilledOnBoot = backfillMistakeLog(state);

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota issues
    }
  }

  // Deterministic/seeded shuffle helper
  function buildShuffledOrder() {
    const ids = QUESTIONS.map((q) => q.id);
    for (let i = ids.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [ids[i], ids[j]] = [ids[j], ids[i]];
    }
    state.shuffledOrder = ids;
  }

  if (!Array.isArray(state.shuffledOrder) || state.shuffledOrder.length !== QUESTIONS.length) {
    buildShuffledOrder();
  }
  if (backfilledOnBoot) saveState();

  // DOM References
  const el = {
    langToggleBtn: document.getElementById("langToggleBtn"),
    langPopover: document.getElementById("langPopover"),
    langPopoverClose: document.getElementById("langPopoverClose"),
    badgeQ: document.getElementById("badgeQ"),
    badgeExp: document.getElementById("badgeExp"),
    scopeBtns: document.querySelectorAll(".scope-btn"),
    targetLangLabel: document.getElementById("targetLangLabel"),
    setArBtn: document.getElementById("setArBtn"),
    setEnBtn: document.getElementById("setEnBtn"),
    quickFlipScopeBtn: document.getElementById("quickFlipScopeBtn"),
    quickFlipLabel: document.getElementById("quickFlipLabel"),
    directToggleQ: document.getElementById("directToggleQ"),
    directToggleExp: document.getElementById("directToggleExp"),
    directToggleUI: document.getElementById("directToggleUI"),
    resetDefaultLangBtn: document.getElementById("resetDefaultLangBtn"),

    scoreSummaryText: document.getElementById("scoreSummaryText"),
    accuracySummaryText: document.getElementById("accuracySummaryText"),
    masteredCount: document.getElementById("masteredCount"),

    modeTabs: document.querySelectorAll(".mode-tab"),
    partPills: document.querySelectorAll(".part-pill"),
    searchInput: document.getElementById("searchInput"),
    quizFilter: document.getElementById("quizFilter"),
    tagFilter: document.getElementById("tagFilter"),
    specialFilter: document.getElementById("specialFilter"),
    shuffleToggle: document.getElementById("shuffleToggle"),
    examSprintToggle: document.getElementById("examSprintToggle"),
    perPageSelect: document.getElementById("perPageSelect"),
    resetProgressBtn: document.getElementById("resetProgressBtn"),
    filteredCountLabel: document.getElementById("filteredCountLabel"),

    mistakesStage: document.getElementById("mistakesStage"),
    mistakesLogCountChip: document.getElementById("mistakesLogCountChip"),
    flashcardStage: document.getElementById("flashcardStage"),
    questionsContainer: document.getElementById("questionsContainer"),
    paginationBar: document.getElementById("paginationBar"),
    scrollTopBtn: document.getElementById("scrollTopBtn"),

    syncOpenBtn: document.getElementById("syncOpenBtn"),
    resumeLastBtn: document.getElementById("resumeLastBtn"),
    syncModal: document.getElementById("syncModal"),
    syncModalClose: document.getElementById("syncModalClose"),
    syncSummaryBadge: document.getElementById("syncSummaryBadge"),
    qrContainer: document.getElementById("qrContainer"),
    copySyncLinkBtn: document.getElementById("copySyncLinkBtn"),
    syncLinkInput: document.getElementById("syncLinkInput"),
    fileOriginWarn: document.getElementById("fileOriginWarn"),
    importSyncInput: document.getElementById("importSyncInput"),
    importSyncBtn: document.getElementById("importSyncBtn"),

    conflictModal: document.getElementById("conflictModal"),
    localCompareVal: document.getElementById("localCompareVal"),
    incomingCompareVal: document.getElementById("incomingCompareVal"),
    conflictMergeBtn: document.getElementById("conflictMergeBtn"),
    conflictReplaceBtn: document.getElementById("conflictReplaceBtn"),
    conflictCancelBtn: document.getElementById("conflictCancelBtn"),
    toastBanner: document.getElementById("toastBanner"),

    offlineStatusBtn: document.getElementById("offlineStatusBtn"),
    offlineStatusText: document.getElementById("offlineStatusText"),
    installPromptBtn: document.getElementById("installPromptBtn"),
    offlineModal: document.getElementById("offlineModal"),
    offlineModalClose: document.getElementById("offlineModalClose"),
    netStateVal: document.getElementById("netStateVal"),
    cacheStateVal: document.getElementById("cacheStateVal"),
    modalInstallAppBtn: document.getElementById("modalInstallAppBtn"),
    refreshOfflineCacheBtn: document.getElementById("refreshOfflineCacheBtn"),
    downloadOfflineHtmlBtn: document.getElementById("downloadOfflineHtmlBtn"),
    syncDownloadOfflineBtn: document.getElementById("syncDownloadOfflineBtn")
  };

  // Populate Quiz & Tag dropdowns once
  function initDropdowns() {
    const quizCounts = {};
    const tagCounts = {};
    QUESTIONS.forEach((q) => {
      quizCounts[q.quiz] = (quizCounts[q.quiz] || 0) + 1;
      tagCounts[q.tag] = (tagCounts[q.tag] || 0) + 1;
    });

    const quizzes = Object.keys(quizCounts).sort((a, b) => {
      const na = parseInt(a.replace("Quiz_", ""), 10);
      const nb = parseInt(b.replace("Quiz_", ""), 10);
      return na - nb;
    });

    quizzes.forEach((qz) => {
      const opt = document.createElement("option");
      opt.value = qz;
      opt.textContent = `${qz} (${quizCounts[qz]})`;
      el.quizFilter.appendChild(opt);
    });

    Object.keys(tagCounts)
      .sort()
      .forEach((tg) => {
        const opt = document.createElement("option");
        opt.value = tg;
        opt.textContent = `[${tg}] (${tagCounts[tg]})`;
        el.tagFilter.appendChild(opt);
      });
  }

  function applyUILanguage() {
    const t = I18N[state.uiLang] || I18N.ar;
    document.documentElement.lang = state.uiLang;
    document.documentElement.dir = state.uiLang === "ar" ? "rtl" : "ltr";

    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const key = node.getAttribute("data-i18n");
      if (t[key]) node.textContent = t[key];
    });

    el.searchInput.placeholder = t.searchPlaceholder;
    if (el.quizFilter.options[0]) el.quizFilter.options[0].textContent = t.allQuizzes;
    if (el.tagFilter.options[0]) el.tagFilter.options[0].textContent = t.allTags;

    const specialMap = {
      all: t.specialAll,
      unanswered: t.specialUnanswered,
      wrong: t.specialWrong,
      mistake_log: t.specialMistakeLog,
      bookmarked: t.specialBookmarked,
      warning: t.specialWarning,
      repeated: t.specialRepeated
    };
    Array.from(el.specialFilter.options).forEach((opt) => {
      if (specialMap[opt.value]) opt.textContent = specialMap[opt.value];
    });

    Array.from(el.perPageSelect.options).forEach((opt) => {
      if (opt.value === "all") opt.textContent = t.showAllOpt;
      else opt.textContent = `${opt.value} ${t.perPageSuffix}`;
    });

    updateLanguagePopoverUI();
    if (typeof updateOfflineUI === "function") updateOfflineUI();
  }

  function updateLanguagePopoverUI() {
    const t = I18N[state.uiLang] || I18N.ar;
    el.badgeQ.textContent = `Q: ${state.qLang.toUpperCase()}`;
    el.badgeExp.textContent = `Exp: ${state.expLang.toUpperCase()}`;
    el.directToggleQ.textContent = state.qLang.toUpperCase();
    el.directToggleExp.textContent = state.expLang.toUpperCase();
    el.directToggleUI.textContent = state.uiLang.toUpperCase();

    el.scopeBtns.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.scope === state.langScope);
    });

    el.targetLangLabel.textContent = t.targetPrompt[state.langScope];
    el.quickFlipLabel.textContent = t.swapBtn[state.langScope];

    // Highlight active target language button based on selected scope
    let activeTarget = null;
    if (state.langScope === "explanation") activeTarget = state.expLang;
    else if (state.langScope === "question") activeTarget = state.qLang;
    else if (state.langScope === "both") {
      activeTarget = state.qLang === state.expLang ? state.qLang : null;
    }

    el.setArBtn.classList.toggle("active", activeTarget === "ar");
    el.setEnBtn.classList.toggle("active", activeTarget === "en");
  }

  function setScopedLanguage(targetLang) {
    if (state.langScope === "explanation") {
      state.expLang = targetLang;
    } else if (state.langScope === "question") {
      state.qLang = targetLang;
    } else {
      state.qLang = targetLang;
      state.expLang = targetLang;
      state.uiLang = targetLang;
    }
    saveState();
    applyUILanguage();
    render();
  }

  function flipScopedLanguage() {
    if (state.langScope === "explanation") {
      state.expLang = state.expLang === "ar" ? "en" : "ar";
    } else if (state.langScope === "question") {
      state.qLang = state.qLang === "en" ? "ar" : "en";
    } else {
      const next = state.qLang === "ar" && state.expLang === "ar" ? "en" : "ar";
      state.qLang = next;
      state.expLang = next;
      state.uiLang = next;
    }
    saveState();
    applyUILanguage();
    render();
  }

  function getFilteredQuestions() {
    const query = state.search.trim().toLowerCase();
    const bookmarkSet = new Set(state.bookmarks);

    let list = QUESTIONS;
    if (state.shuffle || state.sprint) {
      const byId = new Map(QUESTIONS.map((q) => [q.id, q]));
      list = state.shuffledOrder.map((id) => byId.get(id)).filter(Boolean);
    }

    list = list.filter((q) => {
      if (state.part !== "all" && q.part !== state.part) return false;
      if (state.quiz !== "all" && q.quiz !== state.quiz) return false;
      if (state.tag !== "all" && q.tag !== state.tag) return false;

      const userAns = state.answers[q.id];
      const isAnswered = userAns !== undefined;
      const isWrong = isAnswered && !q.correctIndices.includes(userAns);

      if (state.special === "unanswered" && isAnswered) return false;
      if (state.special === "wrong" && !isWrong) return false;
      if (state.special === "mistake_log" && !(state.mistakeLog && state.mistakeLog[q.id])) return false;
      if (state.special === "bookmarked" && !bookmarkSet.has(q.id)) return false;
      if (state.special === "warning" && !q.warning) return false;
      if (state.special === "repeated" && !q.repeat) return false;

      if (query) {
        const haystack = [
          q.quiz,
          q.tag,
          q.q_en,
          q.q_ar,
          ...q.options.flatMap((o) => [o.en, o.ar]),
          q.exp_ar.tests,
          q.exp_ar.whyCorrect,
          q.exp_ar.whyWrong,
          q.exp_en.tests,
          q.exp_en.whyCorrect,
          q.exp_en.whyWrong
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    });

    if (state.sprint) {
      list = list.slice(0, 25);
    }

    return list;
  }

  function updateStats() {
    let answered = 0;
    let correct = 0;
    QUESTIONS.forEach((q) => {
      const ans = state.answers[q.id];
      if (ans !== undefined) {
        answered++;
        if (q.correctIndices.includes(ans)) correct++;
      }
    });
    const pct = answered ? Math.round((correct / answered) * 100) : 0;
    el.scoreSummaryText.textContent = `${answered} / ${QUESTIONS.length}`;
    el.accuracySummaryText.textContent = `${pct}%`;
    el.masteredCount.textContent = String(correct);
    if (el.resumeLastBtn) {
      el.resumeLastBtn.classList.toggle("hidden", !state.lastQid);
    }
    if (el.mistakesLogCountChip) {
      el.mistakesLogCountChip.textContent = String(Object.keys(state.mistakeLog || {}).length);
    }
  }

  let toastTimer = null;
  function showToast(msg) {
    if (!el.toastBanner) return;
    el.toastBanner.textContent = msg;
    el.toastBanner.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.toastBanner.classList.add("hidden");
    }, 3200);
  }

  function jumpToQuestion(qid) {
    if (!qid) return;
    let filtered = getFilteredQuestions();
    let idx = filtered.findIndex((q) => q.id === qid);

    // If hidden by current filters, relax filters so user actually lands on the question
    if (idx === -1) {
      state.part = "all";
      state.quiz = "all";
      state.tag = "all";
      state.special = "all";
      state.search = "";
      state.sprint = false;
      filtered = getFilteredQuestions();
      idx = filtered.findIndex((q) => q.id === qid);
    }
    if (idx === -1) return;

    if (state.mode === "flashcard") {
      state.flashIdx = idx;
    } else {
      const perPageNum = state.perPage === "all" ? filtered.length : parseInt(state.perPage, 10) || 50;
      state.page = Math.floor(idx / perPageNum) + 1;
    }
    saveState();
    render();

    requestAnimationFrame(() => {
      const targetCard = document.querySelector(`[data-qid="${CSS.escape(qid)}"]`);
      if (targetCard) {
        targetCard.scrollIntoView({ behavior: "smooth", block: "center" });
        targetCard.classList.remove("resume-highlight");
        void targetCard.offsetWidth;
        targetCard.classList.add("resume-highlight");
      }
    });
  }

  const LIVE_PUBLIC_URL = "https://yousef-el-sherif.github.io/ML_QuizsFainal/";

  function buildSyncUrl() {
    if (!window.AI216_SYNC) return "";
    const token = window.AI216_SYNC.encodeState(state, QUESTIONS);
    const base =
      window.location.protocol === "file:"
        ? LIVE_PUBLIC_URL
        : window.location.href.split("#")[0];
    return `${base}#s=${token}`;
  }

  function openSyncModal() {
    if (!el.syncModal) return;
    const t = I18N[state.uiLang] || I18N.ar;
    const url = buildSyncUrl();
    el.syncLinkInput.value = url;

    const answered = Object.keys(state.answers).length;
    const bmCount = state.bookmarks.length;
    el.syncSummaryBadge.textContent = `${answered} / ${QUESTIONS.length} ${t.solvedSuffix} · ⭐ ${bmCount}`;
    el.fileOriginWarn.classList.toggle("hidden", window.location.protocol !== "file:");

    if (window.AI216_QR) {
      try {
        el.qrContainer.innerHTML = window.AI216_QR.renderSVG(url, 224);
      } catch {
        el.qrContainer.textContent = "QR unavailable";
      }
    }
    el.syncModal.classList.remove("hidden");
  }

  function closeSyncModal() {
    if (el.syncModal) el.syncModal.classList.add("hidden");
  }

  function extractToken(rawText) {
    const trimmed = (rawText || "").trim();
    if (!trimmed) return "";
    const hashMatch = trimmed.match(/#(?:s|sync)=([A-Za-z0-9_-]+)/);
    if (hashMatch) return hashMatch[1];
    const queryMatch = trimmed.match(/[?&](?:s|sync)=([A-Za-z0-9_-]+)/);
    if (queryMatch) return queryMatch[1];
    return trimmed;
  }

  function applyDecodedState(decoded, mode) {
    if (mode === "merge") {
      // Merge answers (incoming overrides same key, keeps non-overlapping from both)
      state.answers = { ...state.answers, ...decoded.answers };
      state.revealed = { ...state.revealed, ...decoded.revealed };
      state.bookmarks = Array.from(new Set([...(state.bookmarks || []), ...(decoded.bookmarks || [])]));
      const mergedMistakes = { ...(state.mistakeLog || {}) };
      Object.entries(decoded.mistakeLog || {}).forEach(([qid, entry]) => {
        if (!mergedMistakes[qid]) {
          mergedMistakes[qid] = entry;
        } else {
          const prev = mergedMistakes[qid];
          mergedMistakes[qid] = {
            count: Math.max(prev.count || 1, entry.count || 1),
            picked: Array.from(new Set([...(prev.picked || []), ...(entry.picked || [])])),
            lastAt: Math.max(prev.lastAt || 0, entry.lastAt || 0)
          };
        }
      });
      state.mistakeLog = mergedMistakes;
    } else {
      state.answers = decoded.answers;
      state.revealed = decoded.revealed;
      state.bookmarks = decoded.bookmarks;
      state.mistakeLog = decoded.mistakeLog || {};
    }
    backfillMistakeLog(state);

    state.qLang = decoded.qLang;
    state.expLang = decoded.expLang;
    state.uiLang = decoded.uiLang;
    state.mode = decoded.mode;
    state.part = decoded.part;
    state.quiz = decoded.quiz;
    state.tag = decoded.tag;
    state.special = decoded.special;
    state.shuffle = decoded.shuffle;
    state.sprint = decoded.sprint;
    state.page = decoded.page;
    state.flashIdx = decoded.flashIdx;
    state.lastQid = decoded.lastQid || state.lastQid;
    state.search = "";

    saveState();
    applyUILanguage();
    render();

    const t = I18N[state.uiLang] || I18N.ar;
    showToast(mode === "merge" ? t.syncMergedToast : t.syncRestoredToast);
    if (state.lastQid) {
      jumpToQuestion(state.lastQid);
    }
  }

  let pendingIncomingState = null;

  function processIncomingToken(rawToken) {
    if (!window.AI216_SYNC) return false;
    const token = extractToken(rawToken);
    if (!token) return false;
    let decoded;
    try {
      decoded = window.AI216_SYNC.decodeState(token, QUESTIONS);
    } catch {
      const t = I18N[state.uiLang] || I18N.ar;
      showToast(t.invalidSyncToast);
      return false;
    }

    const hasLocalProgress =
      Object.keys(state.answers || {}).length > 0 || (state.bookmarks || []).length > 0;

    if (!hasLocalProgress) {
      applyDecodedState(decoded, "replace");
      return true;
    }

    // Compare local vs incoming; if identical, just jump
    const localToken = window.AI216_SYNC.encodeState(state, QUESTIONS);
    if (localToken === token) {
      if (decoded.lastQid) jumpToQuestion(decoded.lastQid);
      return true;
    }

    pendingIncomingState = decoded;
    const t = I18N[state.uiLang] || I18N.ar;
    el.localCompareVal.textContent = `${Object.keys(state.answers).length} ${t.solvedSuffix} · ⭐ ${state.bookmarks.length}`;
    el.incomingCompareVal.textContent = `${Object.keys(decoded.answers).length} ${t.solvedSuffix} · ⭐ ${decoded.bookmarks.length}`;
    el.conflictModal.classList.remove("hidden");
    return true;
  }

  function checkUrlHashOnLoad() {
    const hash = window.location.hash || "";
    if (!hash.includes("s=") && !hash.includes("sync=")) return;
    processIncomingToken(hash);
    if (window.history && window.history.replaceState) {
      window.history.replaceState(null, "", window.location.href.split("#")[0]);
    }
  }

  function createQuestionCard(q, displayIndex) {
    const t = I18N[state.uiLang] || I18N.ar;
    const isBookmarked = state.bookmarks.includes(q.id);
    const userChoice = state.answers[q.id];
    const isAnswered = userChoice !== undefined;
    const isRevealed = Boolean(state.revealed[q.id]);
    const showSolution = state.mode === "study" || isAnswered || isRevealed;

    const card = document.createElement("article");
    card.className = `q-card${q.warning ? " is-warning" : ""}`;
    card.dataset.qid = q.id;

    // Header badges
    const header = document.createElement("div");
    header.className = "q-card-header";

    const metaLeft = document.createElement("div");
    metaLeft.className = "q-meta-left";

    const numBadge = document.createElement("span");
    numBadge.className = "q-num-badge";
    numBadge.textContent = `#${displayIndex}`;
    metaLeft.appendChild(numBadge);

    const quizBadge = document.createElement("span");
    quizBadge.className = "quiz-badge";
    quizBadge.textContent = `${q.quiz} · Q${q.num}`;
    quizBadge.title = q.quizDate;
    metaLeft.appendChild(quizBadge);

    const tagBadge = document.createElement("span");
    tagBadge.className = "tag-badge";
    tagBadge.textContent = q.tag;
    metaLeft.appendChild(tagBadge);

    const partBadge = document.createElement("span");
    partBadge.className = `part-badge ${q.part}`;
    partBadge.textContent = q.part === "part1" ? t.part1Badge : t.part2Badge;
    metaLeft.appendChild(partBadge);

    if (q.repeat) {
      const rep = document.createElement("span");
      rep.className = "repeat-badge";
      rep.textContent = t.repeatPrefix;
      metaLeft.appendChild(rep);
    }

    if (q.warning) {
      const warn = document.createElement("span");
      warn.className = "warning-badge";
      warn.textContent = t.warningBadge;
      metaLeft.appendChild(warn);
    }

    const metaRight = document.createElement("div");
    metaRight.className = "q-meta-right";

    if (isAnswered && state.mode !== "study") {
      const retryBtn = document.createElement("button");
      retryBtn.type = "button";
      retryBtn.className = "icon-btn";
      retryBtn.title = t.clearAnswer;
      retryBtn.textContent = "↺";
      retryBtn.addEventListener("click", () => {
        delete state.answers[q.id];
        delete state.revealed[q.id];
        saveState();
        render();
      });
      metaRight.appendChild(retryBtn);
    }

    const bmBtn = document.createElement("button");
    bmBtn.type = "button";
    bmBtn.className = `icon-btn${isBookmarked ? " bookmarked" : ""}`;
    bmBtn.title = isBookmarked ? "Remove bookmark" : "Bookmark question";
    bmBtn.textContent = isBookmarked ? "★" : "☆";
    bmBtn.addEventListener("click", () => {
      if (isBookmarked) {
        state.bookmarks = state.bookmarks.filter((id) => id !== q.id);
      } else {
        state.bookmarks.push(q.id);
      }
      state.lastQid = q.id;
      saveState();
      render();
    });
    metaRight.appendChild(bmBtn);

    header.appendChild(metaLeft);
    header.appendChild(metaRight);
    card.appendChild(header);

    // Question Stem (Respects qLang!)
    const stemBlock = document.createElement("div");
    stemBlock.className = "q-stem-block";
    stemBlock.dir = state.qLang === "ar" ? "rtl" : "ltr";

    const stemP = document.createElement("p");
    stemP.className = "q-stem-text";
    stemP.textContent = state.qLang === "ar" ? q.q_ar : q.q_en;
    stemBlock.appendChild(stemP);
    card.appendChild(stemBlock);

    // Options (Respects qLang!)
    const optsGrid = document.createElement("div");
    optsGrid.className = "options-grid";

    q.options.forEach((opt, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";
      btn.dir = state.qLang === "ar" ? "rtl" : "ltr";

      const isCorrectOpt = q.correctIndices.includes(idx);
      const isUserPick = userChoice === idx;

      if (showSolution) {
        if (isCorrectOpt) btn.classList.add("correct");
        else if (isUserPick) btn.classList.add("wrong");
      }

      if (state.mode === "study" || isAnswered) {
        btn.disabled = true;
      }

      const letterSpan = document.createElement("span");
      letterSpan.className = "option-letter";
      letterSpan.textContent = opt.letter;

      const textSpan = document.createElement("span");
      textSpan.className = "option-text";
      textSpan.textContent = state.qLang === "ar" ? opt.ar : opt.en;

      const statusSpan = document.createElement("span");
      statusSpan.className = "option-status-icon";
      if (showSolution) {
        if (isCorrectOpt) statusSpan.textContent = "✅";
        else if (isUserPick) statusSpan.textContent = "❌";
      }

      btn.appendChild(letterSpan);
      btn.appendChild(textSpan);
      btn.appendChild(statusSpan);

      btn.addEventListener("click", () => {
        state.answers[q.id] = idx;
        state.lastQid = q.id;
        recordMistake(q, idx);
        saveState();
        render();
      });

      optsGrid.appendChild(btn);
    });
    card.appendChild(optsGrid);

    // Reveal button in quiz/flashcard if unanswered and not revealed
    if (!showSolution) {
      const revealRow = document.createElement("div");
      revealRow.className = "reveal-row";
      const revealBtn = document.createElement("button");
      revealBtn.type = "button";
      revealBtn.className = "ghost-btn";
      revealBtn.textContent = `👁 ${t.revealAnswer}`;
      revealBtn.addEventListener("click", () => {
        state.revealed[q.id] = true;
        state.lastQid = q.id;
        saveState();
        render();
      });
      revealRow.appendChild(revealBtn);
      card.appendChild(revealRow);
    }

    // Explanation Box (Respects expLang independently!)
    if (showSolution) {
      const exp = state.expLang === "ar" ? q.exp_ar : q.exp_en;
      const expBox = document.createElement("div");
      expBox.className = "explanation-box";
      expBox.dir = state.expLang === "ar" ? "rtl" : "ltr";

      const labels =
        state.expLang === "ar"
          ? {
              tests: "بيختبر إيه:",
              correct: "ليه الإجابة صح:",
              wrong: "ليه الباقي غلط:"
            }
          : {
              tests: "What it tests:",
              correct: "Why the answer is right:",
              wrong: "Why the others are wrong:"
            };

      const rows = [
        { cls: "tests", lbl: labels.tests, txt: exp.tests },
        { cls: "why-correct", lbl: labels.correct, txt: exp.whyCorrect },
        { cls: "why-wrong", lbl: labels.wrong, txt: exp.whyWrong }
      ];

      rows.forEach((r) => {
        if (!r.txt) return;
        const div = document.createElement("div");
        div.className = `exp-row ${r.cls}`;
        const strong = document.createElement("strong");
        strong.textContent = `${r.lbl} `;
        const span = document.createElement("span");
        span.textContent = r.txt;
        div.appendChild(strong);
        div.appendChild(span);
        expBox.appendChild(div);
      });

      card.appendChild(expBox);
    }

    return card;
  }

  function renderPagination(totalItems, totalPages) {
    el.paginationBar.innerHTML = "";
    if (state.mode === "flashcard" || state.perPage === "all" || totalPages <= 1) {
      el.paginationBar.classList.add("hidden");
      return;
    }
    el.paginationBar.classList.remove("hidden");

    const addBtn = (label, targetPage, disabled = false, active = false) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = `page-btn${active ? " active" : ""}`;
      b.textContent = label;
      b.disabled = disabled;
      b.addEventListener("click", () => {
        state.page = targetPage;
        saveState();
        render();
        window.scrollTo({ top: 220, behavior: "smooth" });
      });
      el.paginationBar.appendChild(b);
    };

    addBtn("‹", Math.max(1, state.page - 1), state.page === 1);

    const start = Math.max(1, state.page - 2);
    const end = Math.min(totalPages, state.page + 2);
    if (start > 1) {
      addBtn("1", 1, false, state.page === 1);
      if (start > 2) {
        const dots = document.createElement("span");
        dots.textContent = "...";
        dots.style.color = "var(--text-muted)";
        el.paginationBar.appendChild(dots);
      }
    }
    for (let p = start; p <= end; p++) {
      addBtn(String(p), p, false, p === state.page);
    }
    if (end < totalPages) {
      if (end < totalPages - 1) {
        const dots = document.createElement("span");
        dots.textContent = "...";
        dots.style.color = "var(--text-muted)";
        el.paginationBar.appendChild(dots);
      }
      addBtn(String(totalPages), totalPages, false, state.page === totalPages);
    }

    addBtn("›", Math.min(totalPages, state.page + 1), state.page === totalPages);
  }

  function renderMistakesLog(filteredList) {
    const t = I18N[state.uiLang] || I18N.ar;
    el.questionsContainer.classList.add("hidden");
    el.flashcardStage.classList.add("hidden");
    el.paginationBar.classList.add("hidden");
    el.mistakesStage.classList.remove("hidden");
    el.mistakesStage.innerHTML = "";

    const log = state.mistakeLog || {};
    const allLoggedQuestions = QUESTIONS.filter((q) => Boolean(log[q.id]));
    const stillWrongTotal = allLoggedQuestions.filter((q) => {
      const a = state.answers[q.id];
      return a === undefined || !q.correctIndices.includes(a);
    }).length;
    const fixedTotal = allLoggedQuestions.length - stillWrongTotal;

    const headerPanel = document.createElement("div");
    headerPanel.className = "glass-panel mistakes-header-panel";

    const statsRow = document.createElement("div");
    statsRow.className = "mistakes-stats-row";

    const totalPill = document.createElement("span");
    totalPill.className = "m-stat-pill";
    totalPill.textContent = `${t.mistakesTotalLbl} ${allLoggedQuestions.length}`;

    const wrongPill = document.createElement("span");
    wrongPill.className = "m-stat-pill wrong";
    wrongPill.textContent = `${t.mistakesStillWrongLbl} ${stillWrongTotal}`;

    const fixedPill = document.createElement("span");
    fixedPill.className = "m-stat-pill fixed";
    fixedPill.textContent = `${t.mistakesFixedLbl} ${fixedTotal}`;

    statsRow.appendChild(totalPill);
    statsRow.appendChild(wrongPill);
    statsRow.appendChild(fixedPill);

    const toolbar = document.createElement("div");
    toolbar.className = "mistakes-toolbar";

    if (allLoggedQuestions.length > 0) {
      const retestBtn = document.createElement("button");
      retestBtn.type = "button";
      retestBtn.className = "nav-btn";
      retestBtn.textContent = t.mistakesRetestBtn;
      retestBtn.addEventListener("click", () => {
        allLoggedQuestions.forEach((q) => {
          delete state.answers[q.id];
          delete state.revealed[q.id];
        });
        state.mode = "quiz";
        state.special = "mistake_log";
        state.page = 1;
        saveState();
        render();
        showToast(t.mistakesRetestToast);
      });
      toolbar.appendChild(retestBtn);
    }

    if (fixedTotal > 0) {
      const clearFixedBtn = document.createElement("button");
      clearFixedBtn.type = "button";
      clearFixedBtn.className = "ghost-btn";
      clearFixedBtn.textContent = t.mistakesClearFixedBtn;
      clearFixedBtn.addEventListener("click", () => {
        allLoggedQuestions.forEach((q) => {
          const a = state.answers[q.id];
          if (a !== undefined && q.correctIndices.includes(a)) {
            delete state.mistakeLog[q.id];
          }
        });
        saveState();
        render();
      });
      toolbar.appendChild(clearFixedBtn);
    }

    headerPanel.appendChild(statsRow);
    headerPanel.appendChild(toolbar);
    el.mistakesStage.appendChild(headerPanel);

    const query = state.search.trim().toLowerCase();
    const entries = allLoggedQuestions
      .filter((q) => {
        if (state.part !== "all" && q.part !== state.part) return false;
        if (state.quiz !== "all" && q.quiz !== state.quiz) return false;
        if (state.tag !== "all" && q.tag !== state.tag) return false;
        if (query) {
          const hay = [
            q.quiz,
            q.tag,
            q.q_en,
            q.q_ar,
            ...q.options.flatMap((o) => [o.en, o.ar]),
            q.exp_ar.tests,
            q.exp_ar.whyCorrect,
            q.exp_en.tests,
            q.exp_en.whyCorrect
          ]
            .join(" ")
            .toLowerCase();
          if (!hay.includes(query)) return false;
        }
        return true;
      })
      .sort((a, b) => (log[b.id].lastAt || 0) - (log[a.id].lastAt || 0));

    el.filteredCountLabel.textContent = t.showingCount(entries.length);

    if (entries.length === 0) {
      const empty = document.createElement("div");
      empty.className = "glass-panel empty-state";
      empty.innerHTML = `<h3>${t.mistakesEmptyTitle}</h3><p>${t.mistakesEmptyDesc}</p>`;
      el.mistakesStage.appendChild(empty);
      return;
    }

    const frag = document.createDocumentFragment();
    entries.forEach((q, idx) => {
      const entry = log[q.id];
      const curAns = state.answers[q.id];
      const isFixed = curAns !== undefined && q.correctIndices.includes(curAns);

      const card = document.createElement("article");
      card.className = `q-card mistake-card${isFixed ? " is-fixed" : ""}`;

      const header = document.createElement("div");
      header.className = "q-card-header";

      const metaLeft = document.createElement("div");
      metaLeft.className = "q-meta-left";

      const numBadge = document.createElement("span");
      numBadge.className = "q-num-badge";
      numBadge.textContent = `#${idx + 1}`;
      metaLeft.appendChild(numBadge);

      const quizBadge = document.createElement("span");
      quizBadge.className = "quiz-badge";
      quizBadge.textContent = `${q.quiz} · Q${q.num}`;
      metaLeft.appendChild(quizBadge);

      const tagBadge = document.createElement("span");
      tagBadge.className = "tag-badge";
      tagBadge.textContent = q.tag;
      metaLeft.appendChild(tagBadge);

      const countBadge = document.createElement("span");
      countBadge.className = "mistake-count-badge";
      countBadge.textContent = t.mistakesWrongCount(entry.count || 1);
      metaLeft.appendChild(countBadge);

      const statusBadge = document.createElement("span");
      statusBadge.className = `mistake-status-badge ${isFixed ? "fixed" : "still-wrong"}`;
      statusBadge.textContent = isFixed ? t.mistakesStatusFixed : t.mistakesStatusWrong;
      metaLeft.appendChild(statusBadge);

      const metaRight = document.createElement("div");
      metaRight.className = "q-meta-right";

      const jumpBtn = document.createElement("button");
      jumpBtn.type = "button";
      jumpBtn.className = "ghost-btn";
      jumpBtn.textContent = `↗ ${t.mistakesJumpBtn}`;
      jumpBtn.addEventListener("click", () => {
        state.mode = "quiz";
        jumpToQuestion(q.id);
      });
      metaRight.appendChild(jumpBtn);

      const removeBtn = document.createElement("button");
      removeBtn.type = "button";
      removeBtn.className = "ghost-btn danger";
      removeBtn.title = t.mistakesRemoveBtn;
      removeBtn.textContent = "🗑";
      removeBtn.addEventListener("click", () => {
        delete state.mistakeLog[q.id];
        saveState();
        render();
      });
      metaRight.appendChild(removeBtn);

      header.appendChild(metaLeft);
      header.appendChild(metaRight);
      card.appendChild(header);

      // Question stem in qLang
      const stemBlock = document.createElement("div");
      stemBlock.className = "q-stem-block";
      stemBlock.dir = state.qLang === "ar" ? "rtl" : "ltr";
      const stemP = document.createElement("p");
      stemP.className = "q-stem-text";
      stemP.textContent = state.qLang === "ar" ? q.q_ar : q.q_en;
      stemBlock.appendChild(stemP);
      card.appendChild(stemBlock);

      // Picked wrong answer(s) vs Correct answer
      const cmp = document.createElement("div");
      cmp.className = "mistake-compare-grid";

      const pickedBox = document.createElement("div");
      pickedBox.className = "mistake-ans-box picked";
      pickedBox.dir = state.qLang === "ar" ? "rtl" : "ltr";
      const pickedStrong = document.createElement("strong");
      pickedStrong.textContent = t.mistakesPickedLbl;
      const pickedText = document.createElement("span");
      const pickedArr = Array.isArray(entry.picked) ? entry.picked : [];
      if (pickedArr.length > 0) {
        pickedText.textContent = pickedArr
          .map((i) => {
            const opt = q.options[i];
            return opt ? `${opt.letter}. ${state.qLang === "ar" ? opt.ar : opt.en}` : "";
          })
          .filter(Boolean)
          .join(" | ");
      } else {
        pickedText.textContent = t.mistakesPickedHistorical;
      }
      pickedBox.appendChild(pickedStrong);
      pickedBox.appendChild(pickedText);

      const rightBox = document.createElement("div");
      rightBox.className = "mistake-ans-box right";
      rightBox.dir = state.qLang === "ar" ? "rtl" : "ltr";
      const rightStrong = document.createElement("strong");
      rightStrong.textContent = t.mistakesRightLbl;
      const rightText = document.createElement("span");
      rightText.textContent = q.correctIndices
        .map((i) => {
          const opt = q.options[i];
          return opt ? `${opt.letter}. ${state.qLang === "ar" ? opt.ar : opt.en}` : "";
        })
        .filter(Boolean)
        .join(" | ");
      rightBox.appendChild(rightStrong);
      rightBox.appendChild(rightText);

      cmp.appendChild(pickedBox);
      cmp.appendChild(rightBox);
      card.appendChild(cmp);

      // Explanation in expLang
      const exp = state.expLang === "ar" ? q.exp_ar : q.exp_en;
      const expBox = document.createElement("div");
      expBox.className = "explanation-box";
      expBox.dir = state.expLang === "ar" ? "rtl" : "ltr";
      const labels =
        state.expLang === "ar"
          ? { tests: "بيختبر إيه:", correct: "ليه الإجابة صح:", wrong: "ليه الباقي غلط:" }
          : { tests: "What it tests:", correct: "Why the answer is right:", wrong: "Why the others are wrong:" };
      [
        { cls: "tests", lbl: labels.tests, txt: exp.tests },
        { cls: "why-correct", lbl: labels.correct, txt: exp.whyCorrect },
        { cls: "why-wrong", lbl: labels.wrong, txt: exp.whyWrong }
      ].forEach((r) => {
        if (!r.txt) return;
        const div = document.createElement("div");
        div.className = `exp-row ${r.cls}`;
        const strong = document.createElement("strong");
        strong.textContent = `${r.lbl} `;
        const span = document.createElement("span");
        span.textContent = r.txt;
        div.appendChild(strong);
        div.appendChild(span);
        expBox.appendChild(div);
      });
      card.appendChild(expBox);

      frag.appendChild(card);
    });

    el.mistakesStage.appendChild(frag);
  }

  function render() {
    const t = I18N[state.uiLang] || I18N.ar;
    updateStats();

    // Sync active tabs/controls
    el.modeTabs.forEach((tab) => {
      const isActive = tab.dataset.mode === state.mode;
      tab.classList.toggle("active", isActive);
      tab.setAttribute("aria-selected", String(isActive));
    });
    el.partPills.forEach((pill) => {
      pill.classList.toggle("active", pill.dataset.part === state.part);
    });
    el.quizFilter.value = state.quiz;
    el.tagFilter.value = state.tag;
    el.specialFilter.value = state.special;
    el.searchInput.value = state.search;
    el.shuffleToggle.checked = state.shuffle;
    el.examSprintToggle.checked = state.sprint;
    el.perPageSelect.value = state.perPage;

    const filtered = getFilteredQuestions();
    if (state.mode === "mistakes") {
      renderMistakesLog(filtered);
      return;
    }
    if (el.mistakesStage) el.mistakesStage.classList.add("hidden");

    el.filteredCountLabel.textContent = t.showingCount(filtered.length);

    if (filtered.length === 0) {
      el.flashcardStage.classList.add("hidden");
      el.paginationBar.classList.add("hidden");
      el.questionsContainer.classList.remove("hidden");
      el.questionsContainer.innerHTML = `
        <div class="glass-panel empty-state">
          <h3>🌌 ${t.emptyTitle}</h3>
          <p>${t.emptyDesc}</p>
        </div>
      `;
      return;
    }

    if (state.mode === "flashcard") {
      el.questionsContainer.classList.add("hidden");
      el.paginationBar.classList.add("hidden");
      el.flashcardStage.classList.remove("hidden");
      el.flashcardStage.innerHTML = "";

      if (state.flashIdx >= filtered.length) state.flashIdx = 0;
      if (state.flashIdx < 0) state.flashIdx = 0;

      const nav = document.createElement("div");
      nav.className = "glass-panel flashcard-nav";

      const counter = document.createElement("span");
      counter.className = "result-counter";
      counter.textContent = t.cardOf(state.flashIdx + 1, filtered.length);

      const btns = document.createElement("div");
      btns.className = "flashcard-nav-btns";

      const prevBtn = document.createElement("button");
      prevBtn.type = "button";
      prevBtn.className = "nav-btn";
      prevBtn.textContent = t.prevCard;
      prevBtn.disabled = state.flashIdx === 0;
      prevBtn.addEventListener("click", () => {
        state.flashIdx--;
        state.lastQid = filtered[state.flashIdx]?.id || state.lastQid;
        saveState();
        render();
      });

      const nextBtn = document.createElement("button");
      nextBtn.type = "button";
      nextBtn.className = "nav-btn";
      nextBtn.textContent = t.nextCard;
      nextBtn.disabled = state.flashIdx >= filtered.length - 1;
      nextBtn.addEventListener("click", () => {
        state.flashIdx++;
        state.lastQid = filtered[state.flashIdx]?.id || state.lastQid;
        saveState();
        render();
      });

      btns.appendChild(prevBtn);
      btns.appendChild(nextBtn);
      nav.appendChild(counter);
      nav.appendChild(btns);

      el.flashcardStage.appendChild(nav);
      el.flashcardStage.appendChild(createQuestionCard(filtered[state.flashIdx], state.flashIdx + 1));
      return;
    }

    // List view (Quiz or Study)
    el.flashcardStage.classList.add("hidden");
    el.questionsContainer.classList.remove("hidden");
    el.questionsContainer.innerHTML = "";

    const perPageNum = state.perPage === "all" ? filtered.length : parseInt(state.perPage, 10) || 50;
    const totalPages = Math.max(1, Math.ceil(filtered.length / perPageNum));
    if (state.page > totalPages) state.page = totalPages;
    if (state.page < 1) state.page = 1;

    const startIdx = (state.page - 1) * perPageNum;
    const pageItems = filtered.slice(startIdx, startIdx + perPageNum);

    const frag = document.createDocumentFragment();
    pageItems.forEach((q, idx) => {
      frag.appendChild(createQuestionCard(q, startIdx + idx + 1));
    });
    el.questionsContainer.appendChild(frag);
    renderPagination(filtered.length, totalPages);
  }

  // Event Listeners
  function bindEvents() {
    // Language Popover Toggle
    el.langToggleBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const open = el.langPopover.classList.toggle("open");
      el.langToggleBtn.setAttribute("aria-expanded", String(open));
    });

    el.langPopoverClose.addEventListener("click", () => {
      el.langPopover.classList.remove("open");
      el.langToggleBtn.setAttribute("aria-expanded", "false");
    });

    document.addEventListener("click", (e) => {
      if (!el.langPopover.contains(e.target) && !el.langToggleBtn.contains(e.target)) {
        el.langPopover.classList.remove("open");
        el.langToggleBtn.setAttribute("aria-expanded", "false");
      }
    });

    el.scopeBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        state.langScope = btn.dataset.scope;
        saveState();
        updateLanguagePopoverUI();
      });
    });

    el.setArBtn.addEventListener("click", () => setScopedLanguage("ar"));
    el.setEnBtn.addEventListener("click", () => setScopedLanguage("en"));
    el.quickFlipScopeBtn.addEventListener("click", flipScopedLanguage);

    el.directToggleQ.addEventListener("click", () => {
      state.qLang = state.qLang === "en" ? "ar" : "en";
      saveState();
      applyUILanguage();
      render();
    });

    el.directToggleExp.addEventListener("click", () => {
      state.expLang = state.expLang === "ar" ? "en" : "ar";
      saveState();
      applyUILanguage();
      render();
    });

    el.directToggleUI.addEventListener("click", () => {
      state.uiLang = state.uiLang === "ar" ? "en" : "ar";
      saveState();
      applyUILanguage();
      render();
    });

    el.resetDefaultLangBtn.addEventListener("click", () => {
      state.qLang = "en";
      state.expLang = "ar";
      state.uiLang = "ar";
      saveState();
      applyUILanguage();
      render();
    });

    // Mode Tabs
    el.modeTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        state.mode = tab.dataset.mode;
        saveState();
        render();
      });
    });

    // Part Filter Pills
    el.partPills.forEach((pill) => {
      pill.addEventListener("click", () => {
        state.part = pill.dataset.part;
        state.page = 1;
        state.flashIdx = 0;
        saveState();
        render();
      });
    });

    el.searchInput.addEventListener("input", () => {
      state.search = el.searchInput.value;
      state.page = 1;
      state.flashIdx = 0;
      saveState();
      render();
    });

    el.quizFilter.addEventListener("change", () => {
      state.quiz = el.quizFilter.value;
      state.page = 1;
      state.flashIdx = 0;
      saveState();
      render();
    });

    el.tagFilter.addEventListener("change", () => {
      state.tag = el.tagFilter.value;
      state.page = 1;
      state.flashIdx = 0;
      saveState();
      render();
    });

    el.specialFilter.addEventListener("change", () => {
      state.special = el.specialFilter.value;
      state.page = 1;
      state.flashIdx = 0;
      saveState();
      render();
    });

    el.shuffleToggle.addEventListener("change", () => {
      state.shuffle = el.shuffleToggle.checked;
      if (state.shuffle) buildShuffledOrder();
      state.page = 1;
      state.flashIdx = 0;
      saveState();
      render();
    });

    el.examSprintToggle.addEventListener("change", () => {
      state.sprint = el.examSprintToggle.checked;
      if (state.sprint) buildShuffledOrder();
      state.page = 1;
      state.flashIdx = 0;
      saveState();
      render();
    });

    el.perPageSelect.addEventListener("change", () => {
      state.perPage = el.perPageSelect.value;
      state.page = 1;
      saveState();
      render();
    });

    el.resetProgressBtn.addEventListener("click", () => {
      const t = I18N[state.uiLang] || I18N.ar;
      if (window.confirm(t.confirmReset)) {
        state.answers = {};
        state.revealed = {};
        state.bookmarks = [];
        state.mistakeLog = {};
        state.lastQid = null;
        saveState();
        render();
      }
    });

    // Resume last question button
    el.resumeLastBtn.addEventListener("click", () => {
      if (state.lastQid) jumpToQuestion(state.lastQid);
    });

    // Sync Modal Events
    el.syncOpenBtn.addEventListener("click", openSyncModal);
    el.syncModalClose.addEventListener("click", closeSyncModal);
    el.syncModal.addEventListener("click", (e) => {
      if (e.target === el.syncModal) closeSyncModal();
    });

    el.copySyncLinkBtn.addEventListener("click", async () => {
      const url = el.syncLinkInput.value || buildSyncUrl();
      const t = I18N[state.uiLang] || I18N.ar;
      try {
        await navigator.clipboard.writeText(url);
        showToast(t.copiedToast);
      } catch {
        el.syncLinkInput.select();
        document.execCommand("copy");
        showToast(t.copiedToast);
      }
    });

    el.importSyncBtn.addEventListener("click", () => {
      const ok = processIncomingToken(el.importSyncInput.value);
      if (ok) {
        el.importSyncInput.value = "";
        closeSyncModal();
      }
    });

    // Conflict Modal Events (Merge / Replace / Cancel)
    el.conflictMergeBtn.addEventListener("click", () => {
      if (pendingIncomingState) {
        applyDecodedState(pendingIncomingState, "merge");
        pendingIncomingState = null;
      }
      el.conflictModal.classList.add("hidden");
    });

    el.conflictReplaceBtn.addEventListener("click", () => {
      if (pendingIncomingState) {
        applyDecodedState(pendingIncomingState, "replace");
        pendingIncomingState = null;
      }
      el.conflictModal.classList.add("hidden");
    });

    el.conflictCancelBtn.addEventListener("click", () => {
      pendingIncomingState = null;
      el.conflictModal.classList.add("hidden");
    });

    window.addEventListener("hashchange", checkUrlHashOnLoad);

    // Offline modal & PWA events
    el.offlineStatusBtn.addEventListener("click", openOfflineModal);
    el.offlineModalClose.addEventListener("click", closeOfflineModal);
    el.offlineModal.addEventListener("click", (e) => {
      if (e.target === el.offlineModal) closeOfflineModal();
    });
    el.installPromptBtn.addEventListener("click", triggerInstallPrompt);
    el.modalInstallAppBtn.addEventListener("click", triggerInstallPrompt);
    el.refreshOfflineCacheBtn.addEventListener("click", refreshOfflineCache);
    el.downloadOfflineHtmlBtn.addEventListener("click", downloadStandaloneOfflineHtml);
    el.syncDownloadOfflineBtn.addEventListener("click", downloadStandaloneOfflineHtml);

    // Scroll to top button
    window.addEventListener("scroll", () => {
      el.scrollTopBtn.classList.toggle("visible", window.scrollY > 400);
    });
    el.scrollTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // Keyboard shortcuts for Flashcard focus mode
    document.addEventListener("keydown", (e) => {
      if (state.mode !== "flashcard") return;
      if (document.activeElement && ["INPUT", "SELECT", "TEXTAREA"].includes(document.activeElement.tagName)) {
        return;
      }
      const filtered = getFilteredQuestions();
      if (!filtered.length) return;
      const currentQ = filtered[state.flashIdx];

      if (e.key === "ArrowRight") {
        if (state.uiLang === "ar") {
          if (state.flashIdx > 0) {
            state.flashIdx--;
            state.lastQid = filtered[state.flashIdx]?.id || state.lastQid;
            saveState();
            render();
          }
        } else {
          if (state.flashIdx < filtered.length - 1) {
            state.flashIdx++;
            state.lastQid = filtered[state.flashIdx]?.id || state.lastQid;
            saveState();
            render();
          }
        }
      } else if (e.key === "ArrowLeft") {
        if (state.uiLang === "ar") {
          if (state.flashIdx < filtered.length - 1) {
            state.flashIdx++;
            state.lastQid = filtered[state.flashIdx]?.id || state.lastQid;
            saveState();
            render();
          }
        } else {
          if (state.flashIdx > 0) {
            state.flashIdx--;
            state.lastQid = filtered[state.flashIdx]?.id || state.lastQid;
            saveState();
            render();
          }
        }
      } else if (["1", "2", "3", "4"].includes(e.key)) {
        const idx = parseInt(e.key, 10) - 1;
        if (currentQ && idx < currentQ.options.length && state.answers[currentQ.id] === undefined) {
          state.answers[currentQ.id] = idx;
          state.lastQid = currentQ.id;
          recordMistake(currentQ, idx);
          saveState();
          render();
        }
      }
    });
  }

  // Animated Space Starfield
  function initStarfield() {
    const canvas = document.getElementById("starfield");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const colors = ["#ffffff", "#bae6fd", "#ddd6fe", "#fde68a"];
    const stars = Array.from({ length: 150 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.6 + 0.3,
      alpha: Math.random() * 0.7 + 0.2,
      dAlpha: (Math.random() * 0.015 + 0.004) * (Math.random() < 0.5 ? 1 : -1),
      vy: Math.random() * 0.14 + 0.03,
      color: colors[Math.floor(Math.random() * colors.length)]
    }));

    window.addEventListener("resize", () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    });

    function frame() {
      ctx.clearRect(0, 0, w, h);
      for (const s of stars) {
        s.alpha += s.dAlpha;
        if (s.alpha > 0.95 || s.alpha < 0.15) s.dAlpha *= -1;
        s.y -= s.vy;
        if (s.y < -4) {
          s.y = h + 4;
          s.x = Math.random() * w;
        }
        ctx.globalAlpha = s.alpha;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  // Offline PWA, Cache & Standalone Single-File Export
  let deferredInstallPrompt = null;
  let swRegistration = null;
  let swReadyCached = false;

  function updateOfflineUI() {
    const t = I18N[state.uiLang] || I18N.ar;
    const isFile = window.location.protocol === "file:";
    const isOnline = navigator.onLine;

    if (el.offlineStatusBtn && el.offlineStatusText) {
      el.offlineStatusBtn.classList.toggle("is-offline", !isOnline);
      if (!isOnline) {
        el.offlineStatusText.textContent = t.offlineActiveLabel;
      } else if (isFile) {
        el.offlineStatusText.textContent = t.offlineLocalFileLabel;
      } else if (swReadyCached) {
        el.offlineStatusText.textContent = t.offlineReadyLabel;
      } else {
        el.offlineStatusText.textContent = t.offlineChecking;
      }
    }

    if (el.netStateVal) {
      el.netStateVal.textContent = isOnline ? t.netOnlineVal : t.netOfflineVal;
    }
    if (el.cacheStateVal) {
      if (isFile) el.cacheStateVal.textContent = t.cacheLocalVal;
      else if (swReadyCached) el.cacheStateVal.textContent = t.cacheReadyVal;
      else el.cacheStateVal.textContent = t.cachePendingVal;
    }
    if (el.refreshOfflineCacheBtn) {
      el.refreshOfflineCacheBtn.classList.toggle("hidden", isFile || !isOnline || !("serviceWorker" in navigator));
    }
  }

  function openOfflineModal() {
    updateOfflineUI();
    if (el.offlineModal) el.offlineModal.classList.remove("hidden");
  }

  function closeOfflineModal() {
    if (el.offlineModal) el.offlineModal.classList.add("hidden");
  }

  async function triggerInstallPrompt() {
    if (!deferredInstallPrompt) return;
    deferredInstallPrompt.prompt();
    const res = await deferredInstallPrompt.userChoice.catch(() => null);
    if (res && res.outcome === "accepted") {
      deferredInstallPrompt = null;
      el.installPromptBtn.classList.add("hidden");
      el.modalInstallAppBtn.classList.add("hidden");
    }
  }

  async function refreshOfflineCache() {
    const t = I18N[state.uiLang] || I18N.ar;
    if (!swRegistration) return;
    try {
      await swRegistration.update();
      const target = swRegistration.active || swRegistration.waiting || swRegistration.installing;
      if (target) target.postMessage({ type: "REFRESH_CACHE" });
      showToast(t.cacheUpdatedToast);
    } catch {
      // Ignore offline update check failures
    }
  }

  function uint8ToBase64(bytes) {
    let bin = "";
    const chunk = 0x8000;
    for (let i = 0; i < bytes.length; i += chunk) {
      bin += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
    }
    return btoa(bin);
  }

  async function downloadStandaloneOfflineHtml() {
    const t = I18N[state.uiLang] || I18N.ar;
    if (window.location.protocol === "file:") {
      // Direct download of the pre-bundled standalone file when running from file://
      const a = document.createElement("a");
      a.href = "AI216-Cosmos-Offline.html";
      a.download = "AI216-Cosmos-Offline.html";
      document.body.appendChild(a);
      a.click();
      a.remove();
      showToast(t.offlineExportReadyToast);
      return;
    }

    showToast(t.offlineExportWorking);
    try {
      const [htmlRaw, fontsRaw, stylesRaw, dataRaw, qrRaw, syncRaw, appRaw] = await Promise.all([
        fetch("./index.html").then((r) => r.text()),
        fetch("./fonts.css").then((r) => r.text()),
        fetch("./styles.css").then((r) => r.text()),
        fetch("./data.js").then((r) => r.text()),
        fetch("./qr.js").then((r) => r.text()),
        fetch("./sync.js").then((r) => r.text()),
        fetch("./app.js").then((r) => r.text())
      ]);

      // Inline woff2 font files as base64 data URIs
      const fontUrls = Array.from(new Set([...fontsRaw.matchAll(/url\((fonts\/[^)]+\.woff2)\)/g)].map((m) => m[1])));
      let inlinedFontsCss = fontsRaw;
      await Promise.all(
        fontUrls.map(async (relPath) => {
          const buf = await fetch("./" + relPath).then((r) => r.arrayBuffer());
          const b64 = uint8ToBase64(new Uint8Array(buf));
          inlinedFontsCss = inlinedFontsCss.split(relPath).join(`data:font/woff2;base64,${b64}`);
        })
      );

      // Strip external manifest/SW tags not needed in standalone single-file mode and inline styles & scripts
      let standalone = htmlRaw
        .replace(/<link rel="manifest"[^>]*>\s*/i, "")
        .replace(/<link rel="stylesheet" href="fonts\.css"\s*\/?>/i, `<style>\n${inlinedFontsCss}\n</style>`)
        .replace(/<link rel="stylesheet" href="styles\.css"\s*\/?>/i, `<style>\n${stylesRaw}\n</style>`);

      const escScript = (code) => code.replace(/<\/script/gi, "<\\/script");
      standalone = standalone
        .replace(/<script src="data\.js"><\/script>/i, `<script>\n${escScript(dataRaw)}\n</script>`)
        .replace(/<script src="qr\.js"><\/script>/i, `<script>\n${escScript(qrRaw)}\n</script>`)
        .replace(/<script src="sync\.js"><\/script>/i, `<script>\n${escScript(syncRaw)}\n</script>`)
        .replace(/<script src="app\.js"><\/script>/i, `<script>\n${escScript(appRaw)}\n</script>`);

      const blob = new Blob([standalone], { type: "text/html;charset=utf-8" });
      const blobUrl = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = blobUrl;
      a.download = "AI216-Cosmos-Offline.html";
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(blobUrl), 4000);
      showToast(t.offlineExportReadyToast);
    } catch {
      const a = document.createElement("a");
      a.href = "AI216-Cosmos-Offline.html";
      a.download = "AI216-Cosmos-Offline.html";
      document.body.appendChild(a);
      a.click();
      a.remove();
    }
  }

  function initOfflinePWA() {
    window.addEventListener("online", updateOfflineUI);
    window.addEventListener("offline", updateOfflineUI);

    window.addEventListener("beforeinstallprompt", (e) => {
      e.preventDefault();
      deferredInstallPrompt = e;
      if (el.installPromptBtn) el.installPromptBtn.classList.remove("hidden");
      if (el.modalInstallAppBtn) el.modalInstallAppBtn.classList.remove("hidden");
    });

    window.addEventListener("appinstalled", () => {
      deferredInstallPrompt = null;
      if (el.installPromptBtn) el.installPromptBtn.classList.add("hidden");
      if (el.modalInstallAppBtn) el.modalInstallAppBtn.classList.add("hidden");
    });

    if ("serviceWorker" in navigator && window.location.protocol !== "file:") {
      navigator.serviceWorker
        .register("./sw.js")
        .then((reg) => {
          swRegistration = reg;
          if (reg.active) {
            swReadyCached = true;
            updateOfflineUI();
          }
          reg.addEventListener("updatefound", () => {
            const newWorker = reg.installing;
            if (!newWorker) return;
            newWorker.addEventListener("statechange", () => {
              if (newWorker.state === "activated") {
                swReadyCached = true;
                updateOfflineUI();
              }
            });
          });
        })
        .catch(() => {});

      navigator.serviceWorker.ready
        .then(() => {
          swReadyCached = true;
          updateOfflineUI();
        })
        .catch(() => {});

      navigator.serviceWorker.addEventListener("message", (event) => {
        if (event.data && event.data.type === "CACHE_REFRESHED") {
          swReadyCached = true;
          updateOfflineUI();
        }
      });
    }
    updateOfflineUI();
  }

  // Boot
  initStarfield();
  initDropdowns();
  bindEvents();
  applyUILanguage();
  render();
  checkUrlHashOnLoad();
  initOfflinePWA();
})();
