/**
 * ==============================================================================
 * AARAV'S TYPING SPEED TESTER — CORE APPLICATION ENGINE
 * Pure Vanilla JavaScript (ES6+) • Zero External Dependencies • SaaS Commercial Grade
 * ==============================================================================
 */

(function () {
  'use strict';

  /* ============================================================================
     1. Passage Database — Categorized by Difficulty
     ============================================================================ */
  const PASSAGE_DATABASE = {
    easy: [
      {
        title: "The Art of Focus",
        category: "Focus & Rhythm",
        text: "Calm water reflects the sky with quiet grace. Small steps taken every single day build great habits over time. When you type with a steady rhythm, speed comes naturally. Keep your mind relaxed and let your fingers flow smoothly across the keyboard."
      },
      {
        title: "Morning Sunlight",
        category: "Daily Inspiration",
        text: "The morning sun rises softly over the hills. Fresh air brings a new start to every quiet day. Simple thoughts and clear goals help us learn new skills. Take your time to enjoy the journey as you practice."
      },
      {
        title: "The Joy of Learning",
        category: "Skill Building",
        text: "Every master was once a beginner who refused to quit. When we learn to type without looking at our hands, our thoughts become words on the screen like magic. Trust your fingers and find your flow."
      },
      {
        title: "Clean Code Philosophy",
        category: "Craftsmanship",
        text: "Good software is like poetry written for machines to run and humans to read. Simple designs win over complex ones. Focus on building things that bring clarity, beauty, and true value to the world."
      },
      {
        title: "River of Thoughts",
        category: "Mindfulness",
        text: "A gentle stream flows around smooth stones without rushing. In the same way, typing with calm confidence allows your fingers to move without hesitation. Breathe deeply and enjoy this peaceful moment."
      }
    ],
    medium: [
      {
        title: "The Architecture of Touch Typing",
        category: "Ergonomics & Design",
        text: "Touch typing is an elegant dance between muscle memory and spatial awareness. By anchoring your index fingers on the home row bumps of F and J, your hands establish an intuitive coordinate system. Consistency in stroke cadence matters significantly more than momentary bursts of speed."
      },
      {
        title: "The Evolution of Digital Computing",
        category: "Technology History",
        text: "From mechanical typewriters with swinging metal arms to modern optical switches, human text input has continuously evolved. The legendary QWERTY layout was engineered to prevent mechanical jams, yet it remains the ubiquitous standard of global communication across billion-user digital ecosystems."
      },
      {
        title: "Crafting Commercial Software",
        category: "Product Engineering",
        text: "Exceptional digital products balance aesthetic restraint with raw performance. A seamless user interface does not merely look beautiful; it responds instantaneously to user intention. Every millisecond of latency eliminated empowers the creator to think, write, and innovate at the speed of thought."
      },
      {
        title: "The Power of Habit Loops",
        category: "Cognitive Science",
        text: "Neuroplasticity allows the human brain to transform deliberate, awkward physical movements into fluid subconscious reflexes. As you practice daily, your motor cortex refines neural pathways, allowing words to materialize on screen effortlessly while your conscious mind contemplates ideas."
      },
      {
        title: "Exploration of the Cosmos",
        category: "Astrophysics",
        text: "Voyager 1 continues its solitary journey through interstellar space, carrying the Golden Record as a beacon of human civilization. Across billions of kilometers of silent vacuum, tiny radio signals still bridge the void, reminding us of our insatiable curiosity to comprehend the universe."
      }
    ],
    hard: [
      {
        title: "Algorithmic Precision & Optimization",
        category: "Computer Science",
        text: "In asymptotic analysis, optimizing algorithmic runtime complexity from O(n^2) to O(n log n) yields profound throughput gains. Distributed systems rely on consensus protocols—such as Raft or Paxos—to ensure state replication integrity across fault-tolerant node clusters (nodes: 1..256)."
      },
      {
        title: "Cognitive Ergonomics & Syntactic Cadence",
        category: "Analytical Prose",
        text: "“True eloquence,” remarked the philosopher, “consists in saying all that should be, not all that could be said.” Mastering intricate punctuation—semicolons, em-dashes, and paired quotes—distinguishes proficient typists from casual operators; 98.5% precision requires unwavering vigilance!"
      },
      {
        title: "Quantum Mechanics & Superposition",
        category: "Theoretical Physics",
        text: "Subatomic particles exhibit wave-particle duality governed by Schrödinger's wave equation: Ψ(r, t). Until a measurement collapses the quantum state vector, wavefunctions exist as coherent superpositions of eigenstates, defying macroscopic deterministic intuition across Planck-scale phenomena."
      },
      {
        title: "The Modern SaaS Architecture",
        category: "Software Engineering",
        text: "Scalable cloud infrastructures leverage zero-trust authentication (JWT/OAuth 2.0), containerized microservices via Kubernetes, and distributed event buses (e.g., Apache Kafka). Micro-benchmarks reveal that memory allocation overhead ($heap_alloc < 2.4ms) directly dictates p99 latency thresholds."
      },
      {
        title: "Epistemology & Rational Philosophy",
        category: "Philosophy",
        text: "Descartes famously postulated: \"Cogito, ergo sum\"; yet empiricists like Hume argued that human knowledge originates fundamentally from sensory impressions, not purely a priori deduction. Can artificial neural networks cultivate genuine semantic comprehension, or merely sophisticated statistical mimicry?"
      }
    ]
  };

  /* ============================================================================
     2. Character to Keycap Code Mapping
     ============================================================================ */
  const CHAR_TO_KEY_MAP = {
    ' ': 'Space',
    '\n': 'Enter',
    '`': 'Backquote', '~': 'Backquote',
    '1': 'Digit1', '!': 'Digit1',
    '2': 'Digit2', '@': 'Digit2',
    '3': 'Digit3', '#': 'Digit3',
    '4': 'Digit4', '$': 'Digit4',
    '5': 'Digit5', '%': 'Digit5',
    '6': 'Digit6', '^': 'Digit6',
    '7': 'Digit7', '&': 'Digit7',
    '8': 'Digit8', '*': 'Digit8',
    '9': 'Digit9', '(': 'Digit9',
    '0': 'Digit0', ')': 'Digit0',
    '-': 'Minus', '_': 'Minus',
    '=': 'Equal', '+': 'Equal',
    '[': 'BracketLeft', '{': 'BracketLeft',
    ']': 'BracketRight', '}': 'BracketRight',
    '\\': 'Backslash', '|': 'Backslash',
    ';': 'Semicolon', ':': 'Semicolon',
    "'": 'Quote', '"': 'Quote',
    ',': 'Comma', '<': 'Comma',
    '.': 'Period', '>': 'Period',
    '/': 'Slash', '?': 'Slash',
    '—': 'Minus' // em-dash mapped to minus key for accessible typing
  };

  // Add lowercase and uppercase alphabet mappings
  for (let i = 65; i <= 90; i++) {
    const charUpper = String.fromCharCode(i);
    const charLower = charUpper.toLowerCase();
    const code = 'Key' + charUpper;
    CHAR_TO_KEY_MAP[charUpper] = code;
    CHAR_TO_KEY_MAP[charLower] = code;
  }

  /* ============================================================================
     3. Web Audio API Mechanical Keyboard Synthesizer
     ============================================================================ */
  let audioCtx = null;
  let isSoundEnabled = false;

  function initAudioContext() {
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (AudioContextClass) {
        audioCtx = new AudioContextClass();
      }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
  }

  function playKeyClickSound(type = 'normal') {
    if (!isSoundEnabled || !audioCtx) return;

    try {
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      const filter = audioCtx.createBiquadFilter();

      filter.type = 'bandpass';

      if (type === 'space') {
        osc.frequency.setValueAtTime(140, now);
        osc.frequency.exponentialRampToValueAtTime(60, now + 0.045);
        filter.frequency.setValueAtTime(320, now);
        filter.Q.setValueAtTime(2.5, now);
        gain.gain.setValueAtTime(0.12, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
      } else if (type === 'error') {
        osc.frequency.setValueAtTime(180, now);
        osc.frequency.linearRampToValueAtTime(110, now + 0.06);
        filter.frequency.setValueAtTime(220, now);
        filter.Q.setValueAtTime(1.5, now);
        gain.gain.setValueAtTime(0.18, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
      } else {
        // Crisp standard mechanical switch click
        osc.frequency.setValueAtTime(380, now);
        osc.frequency.exponentialRampToValueAtTime(120, now + 0.035);
        filter.frequency.setValueAtTime(750, now);
        filter.Q.setValueAtTime(3.0, now);
        gain.gain.setValueAtTime(0.14, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.035);
      }

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(audioCtx.destination);

      osc.start(now);
      osc.stop(now + 0.07);
    } catch (e) {
      // Audio fallback graceful handle
    }
  }

  function playFinishChime() {
    if (!isSoundEnabled || !audioCtx) return;

    try {
      const now = audioCtx.currentTime;
      const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6 champagne chord

      notes.forEach((freq, idx) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        const noteStart = now + idx * 0.08;

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, noteStart);

        gain.gain.setValueAtTime(0.12, noteStart);
        gain.gain.exponentialRampToValueAtTime(0.001, noteStart + 0.45);

        osc.connect(gain);
        gain.connect(audioCtx.destination);

        osc.start(noteStart);
        osc.stop(noteStart + 0.5);
      });
    } catch (e) {
      // Audio fallback
    }
  }

  /* ============================================================================
     4. Application State Store
     ============================================================================ */
  const state = {
    difficulty: 'easy',
    duration: 30, // seconds
    passageIndex: 0,
    currentPassageText: "",
    currentPassageObj: null,

    // Typing Progress
    charIndex: 0,
    charStatus: [], // 'pending', 'correct', 'wrong'
    correctChars: 0,
    wrongChars: 0,
    totalStrokes: 0,
    typedChars: [],
    mistakeEvents: [],

    // Timer State
    status: 'idle', // 'idle' | 'running' | 'finished'
    timeLeft: 30,
    timerInterval: null,
    startTime: null,
    elapsedSeconds: 0,

    // Theme & Audio
    theme: 'dark',

    // Account & Backend Integration State
    currentUser: null,
    backendConfigured: false,

    // AI Features State
    lastCompletedTest: null,
    pendingGeneratedPassage: null,
    isGeneratingPassage: false,
    isAnalyzingCoach: false
  };

  /* ============================================================================
     5. DOM Elements Cache
     ============================================================================ */
  const DOM = {
    // Header & Navigation
    themeToggleBtn: document.getElementById('themeToggleBtn'),
    themeMoonIcon: document.getElementById('themeMoonIcon'),
    themeSunIcon: document.getElementById('themeSunIcon'),
    soundToggleBtn: document.getElementById('soundToggleBtn'),
    soundOnIcon: document.getElementById('soundOnIcon'),
    soundOffIcon: document.getElementById('soundOffIcon'),
    heroStartBtn: document.getElementById('heroStartBtn'),
    navLinks: document.querySelectorAll('.nav-link'),
    mobileNavLinks: document.querySelectorAll('.mobile-nav-pill'),

    // Account Header Controls
    authLoggedOutGroup: document.getElementById('authLoggedOutGroup'),
    authLoggedInGroup: document.getElementById('authLoggedInGroup'),
    openLoginBtn: document.getElementById('openLoginBtn'),
    openSignupBtn: document.getElementById('openSignupBtn'),
    logoutBtn: document.getElementById('logoutBtn'),
    userAvatarInitial: document.getElementById('userAvatarInitial'),
    headerUsername: document.getElementById('headerUsername'),

    // Auth Modal
    authModal: document.getElementById('authModal'),
    authModalBackdrop: document.getElementById('authModalBackdrop'),
    closeAuthModalBtn: document.getElementById('closeAuthModalBtn'),
    authBackendStatus: document.getElementById('authBackendStatus'),
    authModalTitle: document.getElementById('authModalTitle'),
    authModalSubtitle: document.getElementById('authModalSubtitle'),
    tabLoginBtn: document.getElementById('tabLoginBtn'),
    tabSignupBtn: document.getElementById('tabSignupBtn'),
    authFeedbackBanner: document.getElementById('authFeedbackBanner'),
    loginForm: document.getElementById('loginForm'),
    signupForm: document.getElementById('signupForm'),
    loginEmail: document.getElementById('loginEmail'),
    loginPassword: document.getElementById('loginPassword'),
    loginEmailError: document.getElementById('loginEmailError'),
    loginPasswordError: document.getElementById('loginPasswordError'),
    loginSubmitBtn: document.getElementById('loginSubmitBtn'),
    signupUsername: document.getElementById('signupUsername'),
    signupEmail: document.getElementById('signupEmail'),
    signupPassword: document.getElementById('signupPassword'),
    signupUsernameError: document.getElementById('signupUsernameError'),
    signupEmailError: document.getElementById('signupEmailError'),
    signupPasswordError: document.getElementById('signupPasswordError'),
    signupSubmitBtn: document.getElementById('signupSubmitBtn'),
    passwordToggleBtns: document.querySelectorAll('.password-toggle-btn'),

    // My History Dashboard
    historyStatusBadge: document.getElementById('historyStatusBadge'),
    refreshHistoryBtn: document.getElementById('refreshHistoryBtn'),
    historyBestWpm: document.getElementById('historyBestWpm'),
    historyAvgWpm: document.getElementById('historyAvgWpm'),
    historyTotalTests: document.getElementById('historyTotalTests'),
    historyAvgAcc: document.getElementById('historyAvgAcc'),
    historyUserSubtitle: document.getElementById('historyUserSubtitle'),
    historyEmptyState: document.getElementById('historyEmptyState'),
    historyEmptyTitle: document.getElementById('historyEmptyTitle'),
    historyEmptyDesc: document.getElementById('historyEmptyDesc'),
    historyLoginCta: document.getElementById('historyLoginCta'),
    historySignupCta: document.getElementById('historySignupCta'),
    historyTableWrap: document.getElementById('historyTableWrap'),
    historyTableBody: document.getElementById('historyTableBody'),

    // Public Leaderboard
    leaderboardStatusBadge: document.getElementById('leaderboardStatusBadge'),
    refreshLeaderboardBtn: document.getElementById('refreshLeaderboardBtn'),
    leaderboardEmptyState: document.getElementById('leaderboardEmptyState'),
    leaderboardEmptyTitle: document.getElementById('leaderboardEmptyTitle'),
    leaderboardEmptyDesc: document.getElementById('leaderboardEmptyDesc'),
    leaderboardTableWrap: document.getElementById('leaderboardTableWrap'),
    leaderboardTableBody: document.getElementById('leaderboardTableBody'),

    // Test Controls
    difficultyButtons: document.querySelectorAll('#difficultyControl .segment-btn'),
    durationButtons: document.querySelectorAll('#durationControl .segment-btn'),
    newPassageBtn: document.getElementById('newPassageBtn'),
    restartBtn: document.getElementById('restartBtn'),

    // AI Passage Generator
    aiPassageForm: document.getElementById('aiPassageForm'),
    aiTopicInput: document.getElementById('aiTopicInput'),
    aiGenerateBtn: document.getElementById('aiGenerateBtn'),
    aiGenerateSpinner: document.getElementById('aiGenerateSpinner'),
    aiGenerateIcon: document.getElementById('aiGenerateIcon'),
    aiGenerateBtnText: document.getElementById('aiGenerateBtnText'),
    aiGeneratorStatus: document.getElementById('aiGeneratorStatus'),
    aiGeneratedPreview: document.getElementById('aiGeneratedPreview'),
    aiPreviewTitle: document.getElementById('aiPreviewTitle'),
    aiPreviewWordCount: document.getElementById('aiPreviewWordCount'),
    aiPreviewText: document.getElementById('aiPreviewText'),
    aiUsePassageBtn: document.getElementById('aiUsePassageBtn'),
    aiDismissPreviewBtn: document.getElementById('aiDismissPreviewBtn'),

    // Live HUD
    liveTimer: document.getElementById('liveTimer'),
    timerStatBox: document.querySelector('.timer-stat-box'),
    timerProgressBar: document.getElementById('timerProgressBar'),
    liveWpm: document.getElementById('liveWpm'),
    liveAccuracy: document.getElementById('liveAccuracy'),
    liveCorrect: document.getElementById('liveCorrect'),
    liveWrong: document.getElementById('liveWrong'),

    // Typing Stage & Hidden Input
    typingStage: document.getElementById('typingStage'),
    focusBanner: document.getElementById('focusBanner'),
    hiddenInput: document.getElementById('hiddenInput'),
    passageContainer: document.getElementById('passageContainer'),
    passageWrapper: document.getElementById('passageWrapper'),
    passageCategoryHint: document.getElementById('passageCategoryHint'),
    passageProgressText: document.getElementById('passageProgressText'),
    passageProgressFill: document.getElementById('passageProgressFill'),

    // Virtual Keyboard
    virtualKeyboard: document.getElementById('virtualKeyboard'),
    keyboardKeys: document.querySelectorAll('#virtualKeyboard .key'),

    // Results Modal
    resultsModal: document.getElementById('resultsModal'),
    resultsTierBadge: document.getElementById('resultsTierBadge'),
    tierIcon: document.getElementById('tierIcon'),
    tierTitle: document.getElementById('tierTitle'),
    finalWpm: document.getElementById('finalWpm'),
    wpmCategoryTag: document.getElementById('wpmCategoryTag'),
    finalAccuracy: document.getElementById('finalAccuracy'),
    accQualityTag: document.getElementById('accQualityTag'),
    finalCorrect: document.getElementById('finalCorrect'),
    finalWrong: document.getElementById('finalWrong'),
    finalTotalChars: document.getElementById('finalTotalChars'),
    finalDuration: document.getElementById('finalDuration'),
    finalDifficultyTag: document.getElementById('finalDifficultyTag'),
    assessmentText: document.getElementById('assessmentText'),
    modalTryAgainBtn: document.getElementById('modalTryAgainBtn'),
    modalNewPassageBtn: document.getElementById('modalNewPassageBtn'),
    modalReturnHomeBtn: document.getElementById('modalReturnHomeBtn'),
    resultsSyncNotice: document.getElementById('resultsSyncNotice'),
    resultsSyncText: document.getElementById('resultsSyncText'),
    confettiCanvas: document.getElementById('confettiCanvas'),

    // AI Typing Coach
    aiCoachPanel: document.getElementById('aiCoachPanel'),
    aiCoachBtn: document.getElementById('aiCoachBtn'),
    aiCoachSpinner: document.getElementById('aiCoachSpinner'),
    aiCoachBtnIcon: document.getElementById('aiCoachBtnIcon'),
    aiCoachBtnText: document.getElementById('aiCoachBtnText'),
    aiCoachLoading: document.getElementById('aiCoachLoading'),
    aiCoachError: document.getElementById('aiCoachError'),
    aiCoachResult: document.getElementById('aiCoachResult'),
    aiWeakKeysGrid: document.getElementById('aiWeakKeysGrid'),
    aiCoachTipText: document.getElementById('aiCoachTipText')
  };

  // Map virtual keys by data-code for O(1) lightning lookup
  const keyElementMap = new Map();
  DOM.keyboardKeys.forEach(keyEl => {
    const code = keyEl.getAttribute('data-code');
    if (code) {
      if (!keyElementMap.has(code)) {
        keyElementMap.set(code, []);
      }
      keyElementMap.get(code).push(keyEl);
    }
  });

  /* ============================================================================
     6. Passage Loading & Text Rendering
     ============================================================================ */
  function loadPassage(difficulty = state.difficulty, forceNext = false) {
    const pool = PASSAGE_DATABASE[difficulty] || PASSAGE_DATABASE.easy;

    if (forceNext) {
      state.passageIndex = (state.passageIndex + 1) % pool.length;
    } else {
      // Pick a random passage or start with first
      state.passageIndex = Math.floor(Math.random() * pool.length);
    }

    const passageObj = pool[state.passageIndex];
    applyPassageObject(passageObj, difficulty);
  }

  function applyPassageObject(passageObj, difficulty = state.difficulty) {
    state.currentPassageObj = passageObj;
    state.currentPassageText = passageObj.text;

    // Reset progress tracking
    state.charIndex = 0;
    state.correctChars = 0;
    state.wrongChars = 0;
    state.totalStrokes = 0;
    state.typedChars = [];
    state.mistakeEvents = [];
    state.charStatus = new Array(passageObj.text.length).fill('pending');

    // Update Category Hint safely
    DOM.passageCategoryHint.innerHTML = '';
    if (passageObj.isCustomAI) {
      const label = document.createTextNode('AI Topic: ');
      const strong = document.createElement('strong');
      strong.textContent = passageObj.topic || 'Custom';
      const titleText = document.createTextNode(` | ${passageObj.title || 'AI Passage'}`);
      DOM.passageCategoryHint.append(label, strong, titleText);
    } else {
      const capDiff = difficulty.charAt(0).toUpperCase() + difficulty.slice(1);
      const label = document.createTextNode('Difficulty: ');
      const strong = document.createElement('strong');
      strong.textContent = capDiff;
      const titleText = document.createTextNode(` | Topic: ${passageObj.title}`);
      DOM.passageCategoryHint.append(label, strong, titleText);
    }

    // Render characters into container
    renderPassageHTML();

    // Reset progress indicators
    updatePassageProgress();
    updateNextKeyHighlight();
    resetLiveHUD();
  }

  function renderPassageHTML() {
    const text = state.currentPassageText;
    const fragment = document.createDocumentFragment();

    for (let i = 0; i < text.length; i++) {
      const span = document.createElement('span');
      span.className = 'char char-pending';
      span.dataset.index = i;

      if (i === 0) {
        span.classList.add('char-current');
      }

      span.textContent = text[i];
      fragment.appendChild(span);
    }

    DOM.passageContainer.innerHTML = '';
    DOM.passageContainer.appendChild(fragment);

    // Reset wrapper scroll to top
    DOM.passageWrapper.scrollTop = 0;
  }

  function updatePassageProgress() {
    const total = state.currentPassageText.length;
    const current = state.charIndex;
    const pct = total > 0 ? Math.min(100, Math.round((current / total) * 100)) : 0;

    DOM.passageProgressText.textContent = `${pct}% Complete`;
    DOM.passageProgressFill.style.width = `${pct}%`;
  }

  /* ============================================================================
     7. Live HUD & Calculation Metrics
     ============================================================================ */
  function calculateWPM() {
    if (!state.startTime || state.status === 'idle') return 0;
    const elapsedSec = (Date.now() - state.startTime) / 1000;
    if (elapsedSec < 0.3) return 0;
    const minutes = elapsedSec / 60;
    // Standard WPM: (correct characters / 5) / minutes
    const wpm = (state.correctChars / 5) / minutes;
    return Math.max(0, Math.round(wpm));
  }

  function calculateAccuracy() {
    const totalTyped = state.correctChars + state.wrongChars;
    if (totalTyped <= 0) return 100;
    const acc = (state.correctChars / totalTyped) * 100;
    return Math.max(0, Math.min(100, Math.round(acc)));
  }

  function updateLiveHUD() {
    const wpm = calculateWPM();
    const acc = calculateAccuracy();

    DOM.liveWpm.textContent = wpm;
    DOM.liveAccuracy.textContent = acc;
    DOM.liveCorrect.textContent = state.correctChars;
    DOM.liveWrong.textContent = state.wrongChars;
    DOM.liveTimer.textContent = state.timeLeft;

    // Progress bar calculation
    const progressPct = (state.timeLeft / state.duration) * 100;
    DOM.timerProgressBar.style.width = `${Math.max(0, Math.min(100, progressPct))}%`;

    // Warning pulse under 5 seconds
    if (state.timeLeft <= 5 && state.status === 'running') {
      DOM.timerStatBox.classList.add('timer-warning');
    } else {
      DOM.timerStatBox.classList.remove('timer-warning');
    }
  }

  function resetLiveHUD() {
    state.timeLeft = state.duration;
    DOM.liveTimer.textContent = state.duration;
    DOM.timerProgressBar.style.width = '100%';
    DOM.timerStatBox.classList.remove('timer-warning');
    DOM.liveWpm.textContent = '0';
    DOM.liveAccuracy.textContent = '100';
    DOM.liveCorrect.textContent = '0';
    DOM.liveWrong.textContent = '0';
  }

  /* ============================================================================
     8. Timer Engine
     ============================================================================ */
  function startTestTimer() {
    if (state.status === 'running') return;

    state.status = 'running';
    state.startTime = Date.now();
    state.elapsedSeconds = 0;
    state.timeLeft = state.duration;

    // Hide focus banner smoothly
    DOM.focusBanner.style.opacity = '0';
    DOM.focusBanner.style.transform = 'translateY(-10px)';
    setTimeout(() => {
      DOM.focusBanner.classList.add('hidden');
    }, 250);

    clearInterval(state.timerInterval);
    state.timerInterval = setInterval(() => {
      state.timeLeft--;
      state.elapsedSeconds++;

      updateLiveHUD();

      if (state.timeLeft <= 0) {
        clearInterval(state.timerInterval);
        finishTest();
      }
    }, 1000);
  }

  function stopTestTimer() {
    if (state.timerInterval) {
      clearInterval(state.timerInterval);
      state.timerInterval = null;
    }
  }

  function resetTest(keepPassage = false) {
    stopTestTimer();
    lastKeydownHandled = null;
    state.status = 'idle';
    state.timeLeft = state.duration;
    state.elapsedSeconds = 0;
    state.startTime = null;
    state.lastCompletedTest = null;
    resetAICoachUI();

    // Show focus banner again
    DOM.focusBanner.classList.remove('hidden');
    DOM.focusBanner.style.opacity = '1';
    DOM.focusBanner.style.transform = 'translateY(0)';

    // Reset hidden input
    DOM.hiddenInput.value = '';

    if (keepPassage && state.currentPassageObj) {
      state.charIndex = 0;
      state.correctChars = 0;
      state.wrongChars = 0;
      state.totalStrokes = 0;
      state.typedChars = [];
      state.mistakeEvents = [];
      state.charStatus = new Array(state.currentPassageText.length).fill('pending');
      renderPassageHTML();
      updatePassageProgress();
      updateNextKeyHighlight();
      resetLiveHUD();
    } else {
      loadPassage(state.difficulty, false);
    }

    focusInput();
  }

  /* ============================================================================
     9. Real-Time Virtual Keyboard Mirroring & Predictive Next Key
     ============================================================================ */
  function updateNextKeyHighlight() {
    // Clear existing next key highlights
    DOM.keyboardKeys.forEach(k => k.classList.remove('key-next'));

    if (state.status === 'finished') return;

    const nextChar = state.currentPassageText[state.charIndex];
    if (nextChar === undefined) return;

    const targetCode = CHAR_TO_KEY_MAP[nextChar];
    if (targetCode && keyElementMap.has(targetCode)) {
      const keys = keyElementMap.get(targetCode);
      keys.forEach(k => k.classList.add('key-next'));

      // If next char is uppercase or special shift symbol, subtly hint shift
      const isUpperCase = (nextChar >= 'A' && nextChar <= 'Z');
      const isShiftSymbol = '~!@#$%^&*()_+{}|:"<>?'.includes(nextChar);
      if (isUpperCase || isShiftSymbol) {
        const shiftKeys = keyElementMap.get('ShiftLeft') || [];
        shiftKeys.forEach(k => k.classList.add('key-next'));
      }
    }
  }

  function isTypingInputBlocked(event) {
    const authOpen = DOM.authModal && !DOM.authModal.classList.contains('hidden');
    if (authOpen) return true;

    const target = event && event.target;
    if (!target || target === DOM.hiddenInput) return false;

    const tag = target.tagName;
    return (
      tag === 'INPUT' ||
      tag === 'TEXTAREA' ||
      tag === 'SELECT' ||
      Boolean(target.isContentEditable)
    );
  }

  function handlePhysicalKeyDown(event) {
    // Allow Escape to close Auth modal or Results modal cleanly
    if (event.key === 'Escape') {
      if (DOM.authModal && !DOM.authModal.classList.contains('hidden')) {
        closeAuthModal();
        return;
      }
      if (!DOM.resultsModal.classList.contains('hidden')) {
        closeResultsModal();
        return;
      }
    }

    // Never intercept keystrokes inside auth/form inputs or when auth modal is open
    if (isTypingInputBlocked(event)) {
      return;
    }

    initAudioContext();

    const code = event.code;

    // Animate matching keycap on virtual keyboard
    if (keyElementMap.has(code)) {
      const keys = keyElementMap.get(code);
      keys.forEach(k => k.classList.add('key-pressed'));
    }

    // Global shortcut: Shift + Enter restarts test immediately
    if (event.key === 'Enter' && event.shiftKey) {
      event.preventDefault();
      resetTest(true);
      return;
    }

    // Shortcut: Alt + N for New Passage
    if (event.altKey && (event.key === 'n' || event.key === 'N')) {
      event.preventDefault();
      loadPassage(state.difficulty, true);
      return;
    }

    // If test is finished, ignore typing keystrokes
    if (state.status === 'finished') {
      return;
    }

    // Handle Backspace
    if (event.key === 'Backspace') {
      event.preventDefault();
      markKeydownHandled('backspace', '');
      if (DOM.hiddenInput) DOM.hiddenInput.value = '';
      handleBackspace();
      playKeyClickSound('normal');
      return;
    }

    // Handle single typed printable character
    if (event.key && event.key.length === 1 && !event.ctrlKey && !event.altKey && !event.metaKey) {
      event.preventDefault();
      markKeydownHandled('char', event.key);
      if (DOM.hiddenInput) DOM.hiddenInput.value = '';
      handleTypedCharacter(event.key, code);
    }
  }

  function handlePhysicalKeyUp(event) {
    if (isTypingInputBlocked(event)) {
      return;
    }

    const code = event.code;
    if (keyElementMap.has(code)) {
      const keys = keyElementMap.get(code);
      keys.forEach(k => {
        k.classList.remove('key-pressed');
        k.classList.remove('key-pressed-correct');
        k.classList.remove('key-pressed-wrong');
      });
    }
  }

  /* ============================================================================
     10. Typing Logic & Character Comparison Engine
     ============================================================================ */
  function handleTypedCharacter(typedChar, code) {
    if (state.status === 'finished') return;

    // Start timer automatically on first character typed!
    if (state.status === 'idle') {
      startTestTimer();
    }

    const passageLength = state.currentPassageText.length;
    if (state.charIndex >= passageLength) {
      finishTest();
      return;
    }

    const expectedChar = state.currentPassageText[state.charIndex];
    const isCorrect = (typedChar === expectedChar);

    state.totalStrokes++;
    state.typedChars[state.charIndex] = typedChar;

    // Keystroke sound feedback
    if (isCorrect) {
      state.correctChars++;
      state.charStatus[state.charIndex] = 'correct';
      playKeyClickSound(typedChar === ' ' ? 'space' : 'normal');
      flashKeyFeedback(code || CHAR_TO_KEY_MAP[typedChar], true);
    } else {
      state.wrongChars++;
      state.charStatus[state.charIndex] = 'wrong';
      state.mistakeEvents.push({
        position: state.charIndex,
        expected: expectedChar,
        typed: typedChar
      });
      playKeyClickSound('error');
      flashKeyFeedback(code || CHAR_TO_KEY_MAP[typedChar], false);
    }

    // Update DOM characters
    updateCharacterSpan(state.charIndex, isCorrect ? 'correct' : 'wrong');

    // Move to next character
    state.charIndex++;

    if (state.charIndex < passageLength) {
      updateCharacterSpan(state.charIndex, 'current');
      scrollPassageIfNeeded(state.charIndex);
    } else {
      // Completed full passage!
      updatePassageProgress();
      finishTest();
      return;
    }

    updatePassageProgress();
    updateNextKeyHighlight();
    updateLiveHUD();
  }

  function handleBackspace() {
    if (state.charIndex <= 0) return;

    const previousIndex = state.charIndex - 1;
    const prevStatus = state.charStatus[previousIndex];

    // Revert counts
    if (prevStatus === 'correct') {
      state.correctChars = Math.max(0, state.correctChars - 1);
    } else if (prevStatus === 'wrong') {
      state.wrongChars = Math.max(0, state.wrongChars - 1);
    }

    state.charStatus[previousIndex] = 'pending';
    state.typedChars[previousIndex] = '';

    // Remove current caret from current index
    const currentSpan = DOM.passageContainer.children[state.charIndex];
    if (currentSpan) {
      currentSpan.className = 'char char-pending';
    }

    // Set previous index back to current
    state.charIndex = previousIndex;
    const prevSpan = DOM.passageContainer.children[previousIndex];
    if (prevSpan) {
      prevSpan.className = 'char char-current';
    }

    scrollPassageIfNeeded(state.charIndex);
    updatePassageProgress();
    updateNextKeyHighlight();
    updateLiveHUD();
  }

  function updateCharacterSpan(index, status) {
    const span = DOM.passageContainer.children[index];
    if (!span) return;

    span.className = 'char';

    if (status === 'correct') {
      span.classList.add('char-correct');
    } else if (status === 'wrong') {
      span.classList.add('char-wrong');
      if (span.textContent === ' ') {
        span.classList.add('char-space-wrong');
      }
    } else if (status === 'current') {
      span.classList.add('char-current');
    } else {
      span.classList.add('char-pending');
    }
  }

  function flashKeyFeedback(code, isCorrect) {
    if (!code || !keyElementMap.has(code)) return;
    const keys = keyElementMap.get(code);

    keys.forEach(k => {
      k.classList.remove('key-pressed-correct', 'key-pressed-wrong');
      k.classList.add(isCorrect ? 'key-pressed-correct' : 'key-pressed-wrong');

      setTimeout(() => {
        k.classList.remove('key-pressed-correct', 'key-pressed-wrong');
      }, 160);
    });
  }

  function scrollPassageIfNeeded(index) {
    const span = DOM.passageContainer.children[index];
    if (!span) return;

    const containerTop = DOM.passageWrapper.offsetTop;
    const spanTop = span.offsetTop;
    const offset = spanTop - containerTop;

    // Keep active typing line vertically centered in wrapper
    if (offset > 70) {
      DOM.passageWrapper.scrollTo({
        top: offset - 50,
        behavior: 'smooth'
      });
    } else {
      DOM.passageWrapper.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    }
  }

  /* ============================================================================
     11. Mobile / Touch Keyboard Support (Deduplicated against Keydown)
     ============================================================================ */
  let lastKeydownHandled = null;

  function markKeydownHandled(type, char) {
    lastKeydownHandled = {
      type,
      char,
      time: performance.now()
    };
  }

  function isDuplicateFromKeydown(type, char) {
    if (!lastKeydownHandled) return false;
    const elapsed = performance.now() - lastKeydownHandled.time;
    if (elapsed > 250) {
      lastKeydownHandled = null;
      return false;
    }
    if (lastKeydownHandled.type === type && (type === 'backspace' || lastKeydownHandled.char === char)) {
      lastKeydownHandled = null;
      return true;
    }
    return false;
  }

  DOM.hiddenInput.addEventListener('input', (event) => {
    if (isTypingInputBlocked(event) || state.status === 'finished') {
      DOM.hiddenInput.value = '';
      return;
    }

    // When typing on mobile software keyboard
    if (event.inputType === 'deleteContentBackward') {
      DOM.hiddenInput.value = '';
      if (isDuplicateFromKeydown('backspace', '')) {
        return;
      }
      handleBackspace();
      playKeyClickSound('normal');
      return;
    }

    const val = DOM.hiddenInput.value;
    DOM.hiddenInput.value = '';
    if (val.length > 0) {
      const char = val[val.length - 1];
      if (isDuplicateFromKeydown('char', char)) {
        return;
      }
      const code = CHAR_TO_KEY_MAP[char];

      // Flash virtual keyboard key visually for mobile typing
      if (code && keyElementMap.has(code)) {
        const keys = keyElementMap.get(code);
        keys.forEach(k => {
          k.classList.add('key-pressed');
          setTimeout(() => k.classList.remove('key-pressed'), 140);
        });
      }

      handleTypedCharacter(char, code);
    }
  });

  // Focus management
  function focusInput() {
    DOM.hiddenInput.focus({ preventScroll: true });
    DOM.typingStage.classList.add('focused');
  }

  DOM.typingStage.addEventListener('click', () => {
    focusInput();
  });

  DOM.hiddenInput.addEventListener('focus', () => {
    DOM.typingStage.classList.add('focused');
  });

  DOM.hiddenInput.addEventListener('blur', () => {
    DOM.typingStage.classList.remove('focused');
  });

  /* ============================================================================
     12. Results Dashboard & Confetti Celebration
     ============================================================================ */
  function finishTest() {
    stopTestTimer();
    state.status = 'finished';

    // Remove current caret from passage
    const curSpan = DOM.passageContainer.children[state.charIndex];
    if (curSpan) {
      curSpan.classList.remove('char-current');
    }

    // Clear next key highlights
    DOM.keyboardKeys.forEach(k => k.classList.remove('key-next'));

    // Final computations
    const finalWPM = calculateWPM();
    const finalAcc = calculateAccuracy();
    const totalTyped = state.correctChars + state.wrongChars;
    let durationUsed = state.duration;
    if (state.elapsedSeconds > 0) {
      durationUsed = state.elapsedSeconds;
    } else if (state.startTime) {
      const elapsedSec = (Date.now() - state.startTime) / 1000;
      durationUsed = Math.max(0.1, Number(elapsedSec.toFixed(1)));
    }

    // Populate modal stats
    DOM.finalWpm.textContent = finalWPM;
    DOM.finalAccuracy.textContent = finalAcc;
    DOM.finalCorrect.textContent = state.correctChars;
    DOM.finalWrong.textContent = state.wrongChars;
    DOM.finalTotalChars.textContent = totalTyped;
    DOM.finalDuration.textContent = durationUsed;

    const diffCap = state.difficulty.charAt(0).toUpperCase() + state.difficulty.slice(1);
    DOM.finalDifficultyTag.textContent = `${diffCap} Mode`;

    // Tier Evaluation
    const evaluation = evaluatePerformance(finalWPM, finalAcc);
    DOM.tierIcon.innerHTML = TIER_SVG_ICONS[evaluation.iconKey] || TIER_SVG_ICONS.spark;
    DOM.tierTitle.textContent = evaluation.title;
    DOM.wpmCategoryTag.textContent = evaluation.tierTag;
    DOM.accQualityTag.textContent = evaluation.accTag;
    DOM.assessmentText.textContent = evaluation.assessment;

    // Snapshot completed test telemetry for AI Typing Coach
    state.lastCompletedTest = {
      originalPassage: state.currentPassageText,
      typedText: state.typedChars.slice(0, state.charIndex).join(''),
      wpm: finalWPM,
      accuracy: finalAcc,
      duration: durationUsed,
      difficulty: state.difficulty,
      errorAnalysis: buildErrorAnalysis()
    };
    resetAICoachUI();

    // Show Results Modal
    DOM.resultsModal.classList.remove('hidden');
    document.body.classList.add('modal-open');

    // Ensure dialog scroll starts at the top
    const modalDialog = DOM.resultsModal.querySelector('.modal-dialog');
    if (modalDialog) {
      modalDialog.scrollTop = 0;
    }

    // Victory sound and confetti for commendable runs (respecting reduced motion)
    playFinishChime();
    const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReducedMotion && finalWPM >= 40 && finalAcc >= 85) {
      triggerConfetti();
    }

    // Attempt Supabase score persistence if configured & authenticated
    syncCompletedTest({
      wpm: finalWPM,
      accuracy: finalAcc,
      correctChars: state.correctChars,
      wrongChars: state.wrongChars,
      totalChars: totalTyped,
      duration: durationUsed,
      difficulty: state.difficulty,
      passageTitle: state.currentPassageObj ? state.currentPassageObj.title : 'Standard Passage',
      createdAt: new Date().toISOString()
    });
  }

  const TIER_SVG_ICONS = {
    trophy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"></path><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"></path><path d="M4 22h16"></path><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"></path><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"></path><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"></path></svg>',
    bolt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"></path></svg>',
    target: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="6"></circle><circle cx="12" cy="12" r="2"></circle></svg>',
    trend: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"></polyline><polyline points="16 7 22 7 22 13"></polyline></svg>',
    spark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"></path></svg>'
  };

  function evaluatePerformance(wpm, acc) {
    let title = "Aspiring Typist";
    let iconKey = "spark";
    let tierTag = "Developing Cadence";
    let accTag = acc >= 95 ? "High Precision" : (acc >= 85 ? "Good Control" : "Needs Review");
    let assessment = "";

    if (wpm >= 90) {
      title = "Grandmaster Typist";
      iconKey = "trophy";
      tierTag = "Top 1% Elite";
      assessment = `Extraordinary velocity and biomechanical rhythm. At ${wpm} WPM and ${acc}% accuracy, your motor cortex demonstrates Olympic-grade touch typing execution.`;
    } else if (wpm >= 70) {
      title = "Master Typist";
      iconKey = "bolt";
      tierTag = "Top 5% Speed";
      assessment = `Outstanding performance! Maintaining ${wpm} WPM across complex syntactic phrasing places you in the upper echelon of professional digital creators.`;
    } else if (wpm >= 50) {
      title = "Swift Artisan";
      iconKey = "target";
      tierTag = "Above Average";
      assessment = `Impressive typing speed. Your cadence is smooth and controlled. Refining home row discipline on punctuation keys will effortlessly propel you beyond 70 WPM.`;
    } else if (wpm >= 30) {
      title = "Steady Achiever";
      iconKey = "trend";
      tierTag = "Solid Foundation";
      assessment = `Good consistent rhythm. Focus on minimizing backspaces by keeping your eyes one word ahead in the passage. Speed follows accuracy naturally.`;
    } else {
      title = "Aspiring Typist";
      iconKey = "spark";
      tierTag = "Developing Speed";
      assessment = `A solid start to your touch typing journey. Anchor your index fingers to the F and J bumps and practice daily with 30-second intervals to build muscle memory.`;
    }

    return { title, iconKey, tierTag, accTag, assessment };
  }

  function closeResultsModal() {
    DOM.resultsModal.classList.add('hidden');
    document.body.classList.remove('modal-open');
    stopConfetti();
  }

  /* Confetti Animation Generator */
  let confettiAnimationId = null;
  function triggerConfetti() {
    const canvas = DOM.confettiCanvas;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = canvas.parentElement.offsetWidth;
    canvas.height = canvas.parentElement.offsetHeight;

    const particles = [];
    const colors = ['#00E5FF', '#3B82F6', '#8B5CF6', '#A855F7', '#F8FAFC', '#10B981'];

    for (let i = 0; i < 70; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: -10 - Math.random() * 50,
        size: Math.random() * 7 + 4,
        color: colors[Math.floor(Math.random() * colors.length)],
        velX: (Math.random() - 0.5) * 3,
        velY: Math.random() * 3 + 2,
        rot: Math.random() * 360,
        rotSpeed: (Math.random() - 0.5) * 8
      });
    }

    function render() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      let activeParticles = 0;
      particles.forEach(p => {
        p.x += p.velX;
        p.y += p.velY;
        p.rot += p.rotSpeed;

        if (p.y < canvas.height + 20) {
          activeParticles++;
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate((p.rot * Math.PI) / 180);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.7);
          ctx.restore();
        }
      });

      if (activeParticles > 0) {
        confettiAnimationId = requestAnimationFrame(render);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    }

    cancelAnimationFrame(confettiAnimationId);
    render();
  }

  function stopConfetti() {
    if (confettiAnimationId) {
      cancelAnimationFrame(confettiAnimationId);
      confettiAnimationId = null;
    }
    const canvas = DOM.confettiCanvas;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  /* ============================================================================
     13. Controls Event Handlers
     ============================================================================ */

  // Difficulty Selector
  DOM.difficultyButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const selectedDiff = btn.getAttribute('data-difficulty');
      if (selectedDiff === state.difficulty) return;

      DOM.difficultyButtons.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-checked', 'false');
      });

      btn.classList.add('active');
      btn.setAttribute('aria-checked', 'true');

      state.difficulty = selectedDiff;
      resetTest(false);
    });
  });

  // Duration Selector
  DOM.durationButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const durationVal = parseInt(btn.getAttribute('data-duration'), 10);
      if (durationVal === state.duration) return;

      DOM.durationButtons.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-checked', 'false');
      });

      btn.classList.add('active');
      btn.setAttribute('aria-checked', 'true');

      state.duration = durationVal;
      resetTest(true);
    });
  });

  // New Passage Button
  DOM.newPassageBtn.addEventListener('click', () => {
    loadPassage(state.difficulty, true);
    resetTest(true);
  });

  // Restart Button
  DOM.restartBtn.addEventListener('click', () => {
    resetTest(true);
  });

  // Hero "Start Typing" CTA Button
  DOM.heroStartBtn.addEventListener('click', () => {
    const testSection = document.getElementById('test-section');
    if (testSection) {
      testSection.scrollIntoView({ behavior: 'smooth' });
      setTimeout(focusInput, 400);
    }
  });

  // Modal Buttons
  DOM.modalTryAgainBtn.addEventListener('click', () => {
    closeResultsModal();
    resetTest(true);
  });

  DOM.modalNewPassageBtn.addEventListener('click', () => {
    closeResultsModal();
    loadPassage(state.difficulty, true);
    resetTest(true);
  });

  DOM.modalReturnHomeBtn.addEventListener('click', () => {
    closeResultsModal();
    resetTest(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ============================================================================
     14. Theme & Sound FX Toggles
     ============================================================================ */

  // Theme Toggle
  function setTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('aarav_typing_theme', theme);

    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.setAttribute('content', theme === 'light' ? '#F1F5FB' : '#04060E');
    }

    if (theme === 'light') {
      DOM.themeMoonIcon.classList.add('hidden');
      DOM.themeSunIcon.classList.remove('hidden');
    } else {
      DOM.themeMoonIcon.classList.remove('hidden');
      DOM.themeSunIcon.classList.add('hidden');
    }
  }

  DOM.themeToggleBtn.addEventListener('click', () => {
    const nextTheme = state.theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
  });

  // Sound FX Toggle
  function setSoundEnabled(enabled) {
    isSoundEnabled = enabled;
    localStorage.setItem('aarav_typing_sound', enabled ? 'true' : 'false');

    if (enabled) {
      DOM.soundOffIcon.classList.add('hidden');
      DOM.soundOnIcon.classList.remove('hidden');
      DOM.soundToggleBtn.classList.add('active');
      initAudioContext();
      playKeyClickSound('normal');
    } else {
      DOM.soundOffIcon.classList.remove('hidden');
      DOM.soundOnIcon.classList.add('hidden');
      DOM.soundToggleBtn.classList.remove('active');
    }
  }

  DOM.soundToggleBtn.addEventListener('click', () => {
    setSoundEnabled(!isSoundEnabled);
  });

  // Nav link active highlighting (desktop & mobile strip)
  window.addEventListener('scroll', () => {
    const scrollPos = window.scrollY + 140;
    const sections = ['hero', 'test-section', 'history-section', 'leaderboard-section', 'about-section'];

    sections.forEach(secId => {
      const sec = document.getElementById(secId);
      if (!sec) return;

      const top = sec.offsetTop;
      const height = sec.offsetHeight;

      if (scrollPos >= top && scrollPos < top + height) {
        DOM.navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${secId}`);
        });
        DOM.mobileNavLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${secId}`);
        });
      }
    });
  }, { passive: true });

  /* ============================================================================
     15. Account System, My History & Public Leaderboard (Supabase Ready)
     ============================================================================ */
  const Backend = window.AaravBackend;

  function setStatusPill(pillEl, variant, text) {
    if (!pillEl) return;
    pillEl.classList.remove('status-pill-muted', 'status-pill-live', 'status-pill-cyan');
    pillEl.classList.add(variant);
    const labelSpan = pillEl.querySelector('span:last-child');
    if (labelSpan) {
      labelSpan.textContent = text;
    }
  }

  function clearAuthFeedback() {
    if (!DOM.authFeedbackBanner) return;
    DOM.authFeedbackBanner.textContent = '';
    DOM.authFeedbackBanner.className = 'auth-feedback hidden';
  }

  function showAuthFeedback(message, type = 'info') {
    if (!DOM.authFeedbackBanner) return;
    DOM.authFeedbackBanner.textContent = message;
    DOM.authFeedbackBanner.className = `auth-feedback feedback-${type}`;
  }

  function clearFieldErrors() {
    const pairs = [
      [DOM.loginEmail, DOM.loginEmailError],
      [DOM.loginPassword, DOM.loginPasswordError],
      [DOM.signupUsername, DOM.signupUsernameError],
      [DOM.signupEmail, DOM.signupEmailError],
      [DOM.signupPassword, DOM.signupPasswordError]
    ];
    pairs.forEach(([inputEl, errEl]) => {
      if (inputEl) inputEl.classList.remove('input-invalid');
      if (errEl) errEl.textContent = '';
    });
  }

  function setFieldError(inputEl, errEl, message) {
    if (inputEl) inputEl.classList.add('input-invalid');
    if (errEl) errEl.textContent = message;
  }

  function switchAuthTab(mode) {
    const isSignup = mode === 'signup';
    clearAuthFeedback();
    clearFieldErrors();

    DOM.tabLoginBtn.classList.toggle('active', !isSignup);
    DOM.tabLoginBtn.setAttribute('aria-selected', String(!isSignup));
    DOM.tabSignupBtn.classList.toggle('active', isSignup);
    DOM.tabSignupBtn.setAttribute('aria-selected', String(isSignup));

    DOM.loginForm.classList.toggle('hidden', isSignup);
    DOM.signupForm.classList.toggle('hidden', !isSignup);

    DOM.authModalTitle.textContent = isSignup ? 'Create Your Account' : 'Welcome Back';
    DOM.authModalSubtitle.textContent = isSignup
      ? 'Register with a username, email, and password to track your WPM history.'
      : 'Log in to sync your typing telemetry, history, and leaderboard rank.';

    const focusTarget = isSignup ? DOM.signupUsername : DOM.loginEmail;
    setTimeout(() => {
      if (focusTarget) focusTarget.focus();
    }, 40);
  }

  function openAuthModal(mode = 'login') {
    if (!DOM.authModal) return;
    if (DOM.hiddenInput) {
      DOM.hiddenInput.blur();
    }
    DOM.authModal.classList.remove('hidden');
    document.body.classList.add('modal-open');
    updateBackendStatusUI();
    switchAuthTab(mode);
  }

  function closeAuthModal() {
    if (!DOM.authModal) return;
    DOM.authModal.classList.add('hidden');
    if (DOM.resultsModal.classList.contains('hidden')) {
      document.body.classList.remove('modal-open');
    }
    // Always scrub password fields on close
    if (DOM.loginPassword) DOM.loginPassword.value = '';
    if (DOM.signupPassword) DOM.signupPassword.value = '';
    clearAuthFeedback();
    clearFieldErrors();
  }

  function updateBackendStatusUI() {
    const configured = Boolean(Backend && Backend.isConfigured());
    state.backendConfigured = configured;

    if (configured) {
      setStatusPill(DOM.authBackendStatus, 'status-pill-live', 'Secured via Supabase Auth');
    } else {
      setStatusPill(DOM.authBackendStatus, 'status-pill-muted', 'Supabase Auth Ready • Backend Pending');
    }
  }

  function updateAuthHeaderUI(user) {
    state.currentUser = user || null;
    const isSignedIn = Boolean(user && user.username);

    if (DOM.authLoggedOutGroup) {
      DOM.authLoggedOutGroup.classList.toggle('hidden', isSignedIn);
    }
    if (DOM.authLoggedInGroup) {
      DOM.authLoggedInGroup.classList.toggle('hidden', !isSignedIn);
    }

    if (isSignedIn) {
      const displayName = user.username;
      if (DOM.headerUsername) DOM.headerUsername.textContent = displayName;
      if (DOM.userAvatarInitial) DOM.userAvatarInitial.textContent = displayName.charAt(0).toUpperCase();
    }
  }

  function formatTestDate(isoString) {
    if (!isoString) return '—';
    const d = new Date(isoString);
    if (Number.isNaN(d.getTime())) return '—';
    return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
  }

  function renderHistoryDashboard(result) {
    const summary = (result && result.summary) || {
      bestWpm: null,
      averageWpm: null,
      totalTests: 0,
      averageAccuracy: null
    };
    const tests = (result && Array.isArray(result.tests)) ? result.tests : [];

    DOM.historyBestWpm.textContent = summary.bestWpm !== null ? summary.bestWpm : '—';
    DOM.historyAvgWpm.textContent = summary.averageWpm !== null ? summary.averageWpm : '—';
    DOM.historyTotalTests.textContent = summary.totalTests != null ? summary.totalTests : 0;
    DOM.historyAvgAcc.textContent = summary.averageAccuracy !== null ? summary.averageAccuracy : '—';

    if (!result || !result.configured) {
      setStatusPill(DOM.historyStatusBadge, 'status-pill-muted', 'Backend Pending');
      DOM.historyUserSubtitle.textContent = 'Connect Supabase and sign in to store your personal benchmarks';
      DOM.historyEmptyTitle.textContent = 'History Sync Ready for Supabase';
      DOM.historyEmptyDesc.textContent = 'No backend database is connected yet. Once Supabase is configured and you log in, your past tests, best WPM, and average WPM will appear here automatically.';
      DOM.historyEmptyState.classList.remove('hidden');
      DOM.historyTableWrap.classList.add('hidden');
      return;
    }

    if (!result.authenticated) {
      setStatusPill(DOM.historyStatusBadge, 'status-pill-muted', 'Signed Out');
      DOM.historyUserSubtitle.textContent = 'Log in or create an account to track your personal typing history';
      DOM.historyEmptyTitle.textContent = 'Sign In to View Your History';
      DOM.historyEmptyDesc.textContent = 'Log in or sign up to record your runs, monitor your average WPM, and unlock personal progress tracking.';
      DOM.historyEmptyState.classList.remove('hidden');
      DOM.historyTableWrap.classList.add('hidden');
      return;
    }

    const activeName = state.currentUser ? state.currentUser.username : 'Typist';
    setStatusPill(DOM.historyStatusBadge, 'status-pill-live', `Synced • ${activeName}`);
    DOM.historyUserSubtitle.textContent = `Showing personal benchmark telemetry for ${activeName}`;

    if (tests.length === 0) {
      DOM.historyEmptyTitle.textContent = 'No Completed Tests Yet';
      DOM.historyEmptyDesc.textContent = 'Complete a typing test above while signed in and your score will be recorded here.';
      DOM.historyEmptyState.classList.remove('hidden');
      DOM.historyTableWrap.classList.add('hidden');
      return;
    }

    DOM.historyEmptyState.classList.add('hidden');
    DOM.historyTableWrap.classList.remove('hidden');

    const tbody = DOM.historyTableBody;
    tbody.innerHTML = '';
    const frag = document.createDocumentFragment();

    tests.forEach((row) => {
      const tr = document.createElement('tr');

      const dateTd = document.createElement('td');
      dateTd.textContent = formatTestDate(row.created_at);

      const wpmTd = document.createElement('td');
      wpmTd.className = 'wpm-cell';
      wpmTd.textContent = `${Number(row.wpm) || 0} WPM`;

      const accTd = document.createElement('td');
      accTd.className = 'acc-cell';
      accTd.textContent = `${Number(row.accuracy) || 0}%`;

      const diffTd = document.createElement('td');
      const chip = document.createElement('span');
      chip.className = 'difficulty-chip';
      chip.textContent = String(row.difficulty || 'easy');
      diffTd.appendChild(chip);

      const durTd = document.createElement('td');
      durTd.textContent = `${Number(row.duration) || 30}s`;

      const titleTd = document.createElement('td');
      titleTd.textContent = String(row.passage_title || 'Standard Passage');

      const actionTd = document.createElement('td');
      actionTd.className = 'col-actions';
      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'btn-delete-row';
      delBtn.setAttribute('aria-label', `Delete test from ${formatTestDate(row.created_at)}`);
      delBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path><path d="M10 11v6"></path><path d="M14 11v6"></path><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"></path></svg><span>Delete</span>';
      delBtn.addEventListener('click', () => handleDeleteHistoryTest(row.id, delBtn));
      actionTd.appendChild(delBtn);

      tr.append(dateTd, wpmTd, accTd, diffTd, durTd, titleTd, actionTd);
      frag.appendChild(tr);
    });

    tbody.appendChild(frag);
  }

  async function handleDeleteHistoryTest(testId, buttonEl) {
    if (!Backend) return;
    if (buttonEl) {
      buttonEl.disabled = true;
      const label = buttonEl.querySelector('span');
      if (label) label.textContent = 'Deleting...';
    }

    const res = await Backend.deleteTestResult(testId);
    if (!res.deleted) {
      if (buttonEl) {
        buttonEl.disabled = false;
        const label = buttonEl.querySelector('span');
        if (label) label.textContent = 'Delete';
      }
      if (DOM.historyUserSubtitle && res.error && res.error.message) {
        DOM.historyUserSubtitle.textContent = res.error.message;
      }
      return;
    }

    await refreshAccountViews();
  }

  function renderLeaderboard(result) {
    const configured = Boolean(result && result.configured);
    const entries = (result && Array.isArray(result.entries)) ? result.entries.slice(0, 10) : [];

    if (!configured) {
      setStatusPill(DOM.leaderboardStatusBadge, 'status-pill-muted', 'Backend Pending');
      DOM.leaderboardEmptyTitle.textContent = 'Leaderboard Ready for Supabase';
      DOM.leaderboardEmptyDesc.textContent = 'No external database is connected yet. Once Supabase is configured, the top 10 players by best WPM will appear here using public usernames only.';
      DOM.leaderboardEmptyState.classList.remove('hidden');
      DOM.leaderboardTableWrap.classList.add('hidden');
      return;
    }

    setStatusPill(DOM.leaderboardStatusBadge, 'status-pill-cyan', 'Live Top 10');

    if (entries.length === 0) {
      DOM.leaderboardEmptyTitle.textContent = 'No Leaderboard Scores Yet';
      DOM.leaderboardEmptyDesc.textContent = 'Be the first verified player to finish a benchmark and claim the #1 spot!';
      DOM.leaderboardEmptyState.classList.remove('hidden');
      DOM.leaderboardTableWrap.classList.add('hidden');
      return;
    }

    DOM.leaderboardEmptyState.classList.add('hidden');
    DOM.leaderboardTableWrap.classList.remove('hidden');

    const tbody = DOM.leaderboardTableBody;
    tbody.innerHTML = '';
    const frag = document.createDocumentFragment();

    entries.forEach((entry, idx) => {
      const rank = idx + 1;
      const username = String(entry.username || 'Anonymous');
      const tr = document.createElement('tr');

      const rankTd = document.createElement('td');
      const rankBadge = document.createElement('span');
      rankBadge.className = rank <= 3 ? `rank-badge rank-${rank}` : 'rank-badge';
      rankBadge.textContent = `#${rank}`;
      rankTd.appendChild(rankBadge);

      const userTd = document.createElement('td');
      const playerWrap = document.createElement('div');
      playerWrap.className = 'player-cell';
      const avatar = document.createElement('span');
      avatar.className = 'player-avatar';
      avatar.setAttribute('aria-hidden', 'true');
      avatar.textContent = username.charAt(0).toUpperCase();
      const nameSpan = document.createElement('span');
      nameSpan.textContent = username;
      playerWrap.append(avatar, nameSpan);
      userTd.appendChild(playerWrap);

      const wpmTd = document.createElement('td');
      wpmTd.className = 'wpm-cell';
      wpmTd.textContent = `${Number(entry.bestWpm) || 0} WPM`;

      const accTd = document.createElement('td');
      accTd.className = 'acc-cell';
      accTd.textContent = entry.avgAccuracy != null ? `${entry.avgAccuracy}%` : '—';

      const testsTd = document.createElement('td');
      testsTd.textContent = entry.totalTests != null ? String(entry.totalTests) : '—';

      tr.append(rankTd, userTd, wpmTd, accTd, testsTd);
      frag.appendChild(tr);
    });

    tbody.appendChild(frag);
  }

  async function refreshAccountViews() {
    if (!Backend) return;
    updateBackendStatusUI();
    const [sessionRes, historyRes, leaderboardRes] = await Promise.all([
      Backend.getSession(),
      Backend.fetchUserHistory(),
      Backend.fetchLeaderboard(10)
    ]);
    updateAuthHeaderUI(sessionRes.user);
    renderHistoryDashboard(historyRes);
    renderLeaderboard(leaderboardRes);
  }

  async function syncCompletedTest(payload) {
    if (!DOM.resultsSyncText) return;
    if (!Backend || !Backend.isConfigured()) {
      DOM.resultsSyncText.textContent = 'Supabase is not connected yet — score shown locally for this session only.';
      return;
    }

    if (!state.currentUser) {
      DOM.resultsSyncText.textContent = 'Sign in to save future test runs to My History and the Top 10 Leaderboard.';
      return;
    }

    DOM.resultsSyncText.textContent = 'Saving run to your Supabase history...';
    const saveRes = await Backend.saveTestResult(payload);

    if (saveRes.saved) {
      DOM.resultsSyncText.textContent = 'Saved to My History & evaluated for the Top 10 Leaderboard.';
      refreshAccountViews();
    } else {
      DOM.resultsSyncText.textContent = 'Could not save score to backend right now.';
    }
  }

  function validateEmailFormat(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function validateUsernameFormat(username) {
    return /^[A-Za-z0-9_.-]{3,24}$/.test(username);
  }

  function registerAccountEventListeners() {
    if (DOM.openLoginBtn) {
      DOM.openLoginBtn.addEventListener('click', () => openAuthModal('login'));
    }
    if (DOM.openSignupBtn) {
      DOM.openSignupBtn.addEventListener('click', () => openAuthModal('signup'));
    }
    if (DOM.historyLoginCta) {
      DOM.historyLoginCta.addEventListener('click', () => openAuthModal('login'));
    }
    if (DOM.historySignupCta) {
      DOM.historySignupCta.addEventListener('click', () => openAuthModal('signup'));
    }
    if (DOM.closeAuthModalBtn) {
      DOM.closeAuthModalBtn.addEventListener('click', closeAuthModal);
    }
    if (DOM.authModalBackdrop) {
      DOM.authModalBackdrop.addEventListener('click', closeAuthModal);
    }
    if (DOM.tabLoginBtn) {
      DOM.tabLoginBtn.addEventListener('click', () => switchAuthTab('login'));
    }
    if (DOM.tabSignupBtn) {
      DOM.tabSignupBtn.addEventListener('click', () => switchAuthTab('signup'));
    }

    if (DOM.passwordToggleBtns) {
      DOM.passwordToggleBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
          const targetId = btn.getAttribute('data-target');
          const input = targetId ? document.getElementById(targetId) : null;
          if (!input) return;
          const show = input.type === 'password';
          input.type = show ? 'text' : 'password';
          btn.setAttribute('aria-pressed', String(show));
          btn.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
        });
      });
    }

    if (DOM.loginForm) {
      DOM.loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        clearAuthFeedback();
        clearFieldErrors();

        const email = DOM.loginEmail.value.trim();
        const password = DOM.loginPassword.value;
        let hasError = false;

        if (!validateEmailFormat(email)) {
          setFieldError(DOM.loginEmail, DOM.loginEmailError, 'Please enter a valid email address.');
          hasError = true;
        }
        if (!password || password.length < 6) {
          setFieldError(DOM.loginPassword, DOM.loginPasswordError, 'Password must be at least 6 characters.');
          hasError = true;
        }
        if (hasError) return;

        DOM.loginSubmitBtn.disabled = true;
        const res = await Backend.signIn({ email, password });
        DOM.loginPassword.value = '';
        DOM.loginSubmitBtn.disabled = false;

        if (!res.configured) {
          showAuthFeedback(res.error.message, 'info');
          return;
        }

        if (res.error) {
          showAuthFeedback(res.error.message || 'Unable to log in. Check your credentials.', 'error');
          return;
        }

        showAuthFeedback('Logged in successfully.', 'success');
        await refreshAccountViews();
        setTimeout(closeAuthModal, 500);
      });
    }

    if (DOM.signupForm) {
      DOM.signupForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        clearAuthFeedback();
        clearFieldErrors();

        const username = DOM.signupUsername.value.trim();
        const email = DOM.signupEmail.value.trim();
        const password = DOM.signupPassword.value;
        let hasError = false;

        if (!validateUsernameFormat(username)) {
          setFieldError(
            DOM.signupUsername,
            DOM.signupUsernameError,
            'Use 3–24 characters: letters, numbers, underscores, dots, or hyphens.'
          );
          hasError = true;
        }
        if (!validateEmailFormat(email)) {
          setFieldError(DOM.signupEmail, DOM.signupEmailError, 'Please enter a valid email address.');
          hasError = true;
        }
        if (!password || password.length < 6) {
          setFieldError(DOM.signupPassword, DOM.signupPasswordError, 'Password must be at least 6 characters.');
          hasError = true;
        }
        if (hasError) return;

        DOM.signupSubmitBtn.disabled = true;
        const res = await Backend.signUp({ username, email, password });
        DOM.signupPassword.value = '';
        DOM.signupSubmitBtn.disabled = false;

        if (!res.configured) {
          showAuthFeedback(res.error.message, 'info');
          return;
        }

        if (res.error) {
          showAuthFeedback(res.error.message || 'Could not create account.', 'error');
          return;
        }

        if (res.needsEmailVerification) {
          showAuthFeedback('Account created! Check your email inbox to confirm your address before logging in.', 'success');
          return;
        }

        showAuthFeedback('Account created and signed in!', 'success');
        await refreshAccountViews();
        setTimeout(closeAuthModal, 600);
      });
    }

    if (DOM.logoutBtn) {
      DOM.logoutBtn.addEventListener('click', async () => {
        if (!Backend) return;
        await Backend.signOut();
        updateAuthHeaderUI(null);
        await refreshAccountViews();
      });
    }

    if (DOM.refreshHistoryBtn) {
      DOM.refreshHistoryBtn.addEventListener('click', refreshAccountViews);
    }

    if (DOM.refreshLeaderboardBtn) {
      DOM.refreshLeaderboardBtn.addEventListener('click', refreshAccountViews);
    }

    if (Backend) {
      Backend.onAuthStateChange((user) => {
        updateAuthHeaderUI(user);
        refreshAccountViews();
      });
    }
  }

  /* ============================================================================
     16. AI Typing Coach & AI Passage Generator
     ============================================================================ */
  function formatKeyForAnalysis(char) {
    if (char === ' ') return 'Space';
    if (char === '\n') return 'Enter';
    if (/^[a-zA-Z]$/.test(char)) return char.toUpperCase();
    return String(char);
  }

  function buildErrorAnalysis() {
    const expectedMap = new Map();

    state.mistakeEvents.forEach((evt) => {
      const keyLabel = formatKeyForAnalysis(evt.expected);
      const typedLabel = formatKeyForAnalysis(evt.typed);
      if (!expectedMap.has(keyLabel)) {
        expectedMap.set(keyLabel, {
          key: keyLabel,
          rawChar: evt.expected,
          count: 0,
          mistypedMap: new Map()
        });
      }
      const entry = expectedMap.get(keyLabel);
      entry.count += 1;
      entry.mistypedMap.set(typedLabel, (entry.mistypedMap.get(typedLabel) || 0) + 1);
    });

    const mistakesByExpectedKey = Array.from(expectedMap.values())
      .sort((a, b) => b.count - a.count)
      .map((entry) => ({
        key: entry.key,
        count: entry.count,
        mistypedAs: Array.from(entry.mistypedMap.entries())
          .sort((a, b) => b[1] - a[1])
          .slice(0, 3)
          .map(([char, count]) => ({ char, count }))
      }));

    return {
      totalMistakes: state.mistakeEvents.length,
      uncorrectedErrors: state.wrongChars,
      correctedErrors: Math.max(0, state.mistakeEvents.length - state.wrongChars),
      charactersAttempted: state.charIndex,
      passageLength: state.currentPassageText.length,
      mistakesByExpectedKey,
      mistakeSamples: state.mistakeEvents.slice(0, 15).map((evt) => ({
        position: evt.position,
        expected: formatKeyForAnalysis(evt.expected),
        typed: formatKeyForAnalysis(evt.typed)
      }))
    };
  }

  function resetAICoachUI() {
    state.isAnalyzingCoach = false;
    if (DOM.aiCoachLoading) DOM.aiCoachLoading.classList.add('hidden');
    if (DOM.aiCoachError) {
      DOM.aiCoachError.classList.add('hidden');
      DOM.aiCoachError.textContent = '';
    }
    if (DOM.aiCoachResult) DOM.aiCoachResult.classList.add('hidden');
    if (DOM.aiWeakKeysGrid) DOM.aiWeakKeysGrid.innerHTML = '';
    if (DOM.aiCoachTipText) DOM.aiCoachTipText.textContent = '';
    if (DOM.aiCoachSpinner) DOM.aiCoachSpinner.classList.add('hidden');
    if (DOM.aiCoachBtnIcon) DOM.aiCoachBtnIcon.classList.remove('hidden');
    if (DOM.aiCoachBtnText) DOM.aiCoachBtnText.textContent = 'Get AI Coach Feedback';
    if (DOM.aiCoachBtn) {
      DOM.aiCoachBtn.disabled = !state.lastCompletedTest;
    }
  }

  function setAICoachLoading(loading) {
    state.isAnalyzingCoach = loading;
    if (DOM.aiCoachBtn) DOM.aiCoachBtn.disabled = loading;
    if (DOM.aiCoachSpinner) DOM.aiCoachSpinner.classList.toggle('hidden', !loading);
    if (DOM.aiCoachBtnIcon) DOM.aiCoachBtnIcon.classList.toggle('hidden', loading);
    if (DOM.aiCoachBtnText) {
      DOM.aiCoachBtnText.textContent = loading ? 'Analyzing...' : 'Get AI Coach Feedback';
    }
    if (DOM.aiCoachLoading) DOM.aiCoachLoading.classList.toggle('hidden', !loading);
  }

  function showAICoachError(message) {
    if (DOM.aiCoachError) {
      DOM.aiCoachError.textContent = message;
      DOM.aiCoachError.classList.remove('hidden');
    }
    if (DOM.aiCoachBtnText) {
      DOM.aiCoachBtnText.textContent = 'Retry AI Coach';
    }
  }

  function renderAICoachFeedback(data) {
    if (!DOM.aiWeakKeysGrid || !DOM.aiCoachTipText || !DOM.aiCoachResult) return;

    DOM.aiWeakKeysGrid.innerHTML = '';
    data.weakestKeys.slice(0, 3).forEach((item) => {
      const card = document.createElement('div');
      card.className = 'weak-key-card';

      const keycap = document.createElement('span');
      keycap.className = 'weak-keycap';
      keycap.textContent = String(item.key || '?');

      const meta = document.createElement('div');
      meta.className = 'weak-key-meta';

      const errCount = Math.max(0, Number(item.errors) || 0);
      const errBadge = document.createElement('span');
      errBadge.className = errCount > 0 ? 'weak-key-errors' : 'weak-key-errors is-clean';
      errBadge.textContent = errCount === 1 ? '1 mistake' : `${errCount} mistakes`;

      const detail = document.createElement('span');
      detail.className = 'weak-key-detail';
      detail.textContent = String(item.detail || 'Focus on finger placement');

      meta.append(errBadge, detail);
      card.append(keycap, meta);
      DOM.aiWeakKeysGrid.appendChild(card);
    });

    DOM.aiCoachTipText.textContent = data.tip.trim();
    DOM.aiCoachResult.classList.remove('hidden');
    if (DOM.aiCoachBtnText) {
      DOM.aiCoachBtnText.textContent = 'Refresh AI Feedback';
    }
  }

  async function handleAICoachRequest() {
    if (state.isAnalyzingCoach || !state.lastCompletedTest) return;

    if (DOM.aiCoachError) {
      DOM.aiCoachError.classList.add('hidden');
      DOM.aiCoachError.textContent = '';
    }
    if (DOM.aiCoachResult) DOM.aiCoachResult.classList.add('hidden');

    const attempted = Number(
      state.lastCompletedTest.errorAnalysis &&
      state.lastCompletedTest.errorAnalysis.charactersAttempted
    ) || 0;

    if (attempted <= 0) {
      showAICoachError('Type at least a few characters in a test to get personalised AI Coach feedback.');
      return;
    }

    setAICoachLoading(true);
    try {
      const response = await fetch('/api/coach', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(state.lastCompletedTest)
      });

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        const msg = (data && data.error) || 'AI Coach is temporarily unavailable. Your typing results are safe above.';
        showAICoachError(msg);
        return;
      }

      const validKeys = data && Array.isArray(data.weakestKeys) && data.weakestKeys.length > 0;
      const validTip = data && typeof data.tip === 'string' && data.tip.trim().length > 0;
      if (!validKeys || !validTip) {
        showAICoachError('Received an unexpected response from AI Coach. Please try again.');
        return;
      }

      renderAICoachFeedback(data);
    } catch (err) {
      showAICoachError('Could not reach the AI Coach service. Please check your connection and try again.');
    } finally {
      setAICoachLoading(false);
    }
  }

  function showAIGeneratorStatus(message, type = 'info') {
    if (!DOM.aiGeneratorStatus) return;
    DOM.aiGeneratorStatus.textContent = message;
    DOM.aiGeneratorStatus.className = `ai-generator-status status-${type}`;
  }

  function clearAIGeneratorStatus() {
    if (!DOM.aiGeneratorStatus) return;
    DOM.aiGeneratorStatus.textContent = '';
    DOM.aiGeneratorStatus.className = 'ai-generator-status hidden';
  }

  function setAIGenerateLoading(loading) {
    state.isGeneratingPassage = loading;
    if (DOM.aiGenerateBtn) DOM.aiGenerateBtn.disabled = loading;
    if (DOM.aiTopicInput) DOM.aiTopicInput.disabled = loading;
    if (DOM.aiGenerateSpinner) DOM.aiGenerateSpinner.classList.toggle('hidden', !loading);
    if (DOM.aiGenerateIcon) DOM.aiGenerateIcon.classList.toggle('hidden', loading);
    if (DOM.aiGenerateBtnText) {
      DOM.aiGenerateBtnText.textContent = loading ? 'Generating...' : 'Generate';
    }
  }

  function renderGeneratedPassagePreview(passageObj) {
    if (!DOM.aiGeneratedPreview || !DOM.aiPreviewTitle || !DOM.aiPreviewWordCount || !DOM.aiPreviewText) {
      return;
    }
    DOM.aiPreviewTitle.textContent = passageObj.title;
    DOM.aiPreviewWordCount.textContent = `${passageObj.wordCount} words`;
    DOM.aiPreviewText.textContent = passageObj.text;
    DOM.aiGeneratedPreview.classList.remove('hidden');
  }

  function hideGeneratedPassagePreview() {
    state.pendingGeneratedPassage = null;
    if (DOM.aiGeneratedPreview) DOM.aiGeneratedPreview.classList.add('hidden');
  }

  function loadCustomPassageIntoTest(passageObj) {
    if (!passageObj || !passageObj.text) return;
    stopTestTimer();
    lastKeydownHandled = null;
    state.status = 'idle';
    state.timeLeft = state.duration;
    state.elapsedSeconds = 0;
    state.startTime = null;
    state.lastCompletedTest = null;
    resetAICoachUI();

    DOM.focusBanner.classList.remove('hidden');
    DOM.focusBanner.style.opacity = '1';
    DOM.focusBanner.style.transform = 'translateY(0)';
    DOM.hiddenInput.value = '';

    applyPassageObject(passageObj, state.difficulty);
    hideGeneratedPassagePreview();
    showAIGeneratorStatus(`Loaded "${passageObj.title}" into the typing test — start typing when ready!`, 'success');
    focusInput();
  }

  async function handleGeneratePassageSubmit(event) {
    event.preventDefault();
    if (state.isGeneratingPassage) return;

    const topic = DOM.aiTopicInput ? DOM.aiTopicInput.value.trim() : '';
    if (!topic) {
      showAIGeneratorStatus('Please enter a topic first (for example: Avengers, Space, Technology, or Cricket).', 'error');
      if (DOM.aiTopicInput) DOM.aiTopicInput.focus();
      return;
    }

    clearAIGeneratorStatus();
    hideGeneratedPassagePreview();
    setAIGenerateLoading(true);
    showAIGeneratorStatus(`Generating a custom passage about "${topic}"...`, 'info');

    try {
      const response = await fetch('/api/generate-passage', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic,
          difficulty: state.difficulty
        })
      });

      const data = await response.json().catch(() => null);
      if (!response.ok) {
        const msg = (data && data.error) || 'Could not generate a passage right now. You can keep using built-in passages.';
        showAIGeneratorStatus(msg, 'error');
        return;
      }

      if (!data || typeof data.text !== 'string' || data.text.trim().length < 20) {
        showAIGeneratorStatus('AI returned an invalid passage. Please try another topic or retry.', 'error');
        return;
      }

      const wordCount = Number(data.wordCount) || data.text.trim().split(/\s+/).length;
      const passageObj = {
        title: String(data.title || `${topic} Practice`).trim(),
        topic: String(data.topic || topic).trim(),
        category: 'AI Generated',
        text: data.text.trim(),
        wordCount,
        isCustomAI: true
      };

      state.pendingGeneratedPassage = passageObj;
      clearAIGeneratorStatus();
      renderGeneratedPassagePreview(passageObj);
    } catch (err) {
      showAIGeneratorStatus('Network error while generating passage. Your standard typing test remains ready below.', 'error');
    } finally {
      setAIGenerateLoading(false);
    }
  }

  function registerAIEventListeners() {
    if (DOM.aiPassageForm) {
      DOM.aiPassageForm.addEventListener('submit', handleGeneratePassageSubmit);
    }
    if (DOM.aiTopicInput) {
      DOM.aiTopicInput.addEventListener('input', () => {
        if (DOM.aiGeneratorStatus && DOM.aiGeneratorStatus.classList.contains('status-error')) {
          clearAIGeneratorStatus();
        }
      });
    }
    if (DOM.aiUsePassageBtn) {
      DOM.aiUsePassageBtn.addEventListener('click', () => {
        if (state.pendingGeneratedPassage) {
          loadCustomPassageIntoTest(state.pendingGeneratedPassage);
        }
      });
    }
    if (DOM.aiDismissPreviewBtn) {
      DOM.aiDismissPreviewBtn.addEventListener('click', () => {
        hideGeneratedPassagePreview();
        clearAIGeneratorStatus();
      });
    }
    if (DOM.aiCoachBtn) {
      DOM.aiCoachBtn.addEventListener('click', handleAICoachRequest);
    }
  }

  /* ============================================================================
     17. Hardware Keyboard Event Registration
     ============================================================================ */
  window.addEventListener('keydown', handlePhysicalKeyDown);
  window.addEventListener('keyup', handlePhysicalKeyUp);

  /* ============================================================================
     18. Initialization
     ============================================================================ */
  function initializeApp() {
    // Restore theme from localStorage if saved
    const savedTheme = localStorage.getItem('aarav_typing_theme') || 'dark';
    setTheme(savedTheme);

    // Restore sound preference (defaults to false per specifications)
    const savedSound = localStorage.getItem('aarav_typing_sound') === 'true';
    setSoundEnabled(savedSound);

    // Initial passage loading
    loadPassage('easy', false);

    // Wire AI Coach & AI Passage Generator
    registerAIEventListeners();

    // Wire Account, My History & Leaderboard UI
    registerAccountEventListeners();
    refreshAccountViews();

    // Auto-focus input on launch
    setTimeout(() => {
      focusInput();
    }, 300);
  }

  // Launch when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeApp);
  } else {
    initializeApp();
  }

})();
