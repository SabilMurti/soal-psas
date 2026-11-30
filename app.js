(() => {
  'use strict';

  const CFG = window.PSAS_CONFIG || {};
  const NS = CFG.storageNamespace ? `_${CFG.storageNamespace}` : '';
  const STORAGE_KEY_SESSION = `psas_studio_active_session_v2${NS}`;
  const STORAGE_KEY_HISTORY = `psas_studio_history_v2${NS}`;
  const STORAGE_KEY_FONT = 'psas_studio_font_size_v2';

  const TYPE_LABELS = {
    pg: 'Pilihan Ganda',
    pgk: 'PG Kompleks (MCMA)',
    kategori: 'Matriks / Kategori'
  };

  const SUBSET_LABELS = {
    all: 'Semua',
    pg: 'Pilihan Ganda',
    pgk: 'PG Kompleks',
    kategori: 'Matriks / Kategori'
  };

  const state = {
    activeDatasetId: 'pai',
    lastDurationDatasetId: null,
    activeSubset: 'all',
    view: 'lobby',
    session: null,
    timerId: null,
    sidebarFilter: 'all',
    reviewFilter: 'all',
    focusMode: false,
    passageExpanded: false,
    fontSize: 15.5
  };

  const els = {};

  function cacheElements() {
    const ids = [
      'brandHomeBtn', 'openImportModalBtn', 'timerDisplay', 'timerText',
      'fontDecreaseBtn', 'fontIncreaseBtn', 'focusToggleBtn', 'mobileDrawerBtn',
      'lobbyView', 'workspaceView', 'resultsView',
      'lobbySubtitle', 'lobbyTitle', 'lobbySourceNote', 'lobbyCountMeta',
      'resumeCard', 'resumeTitle', 'resumeMeta', 'resumeSessionBtn', 'discardSessionBtn',
      'subsetFilterRow', 'shuffleQuestionsToggle', 'shuffleOptionsToggle', 'durationWrap', 'examDurationSelect',
      'startSessionBtn', 'openStudyReviewBtn', 'compositionList', 'instructionList', 'keyNoteBox',
      'historyBox', 'historyList', 'clearHistoryBtn',
      'workspaceLayout', 'progressCounter', 'modeBadge', 'progressBarFill',
      'questionCard', 'qNumPill', 'qTypeBadge', 'qGenreBadge', 'qTopicText', 'flagQuestionBtn', 'flagBtnLabel',
      'passageBox', 'passageLabel', 'togglePassageExpandBtn', 'passageContent', 'questionPrompt', 'answerArea',
      'validationPanel', 'validationStatusBadge', 'validationAnswerKey', 'validationExplanation',
      'prevQuestionBtn', 'nextQuestionBtn', 'checkSingleBtn', 'clearAnswerBtn', 'finishExamBtn',
      'sidebarColumn', 'closeDrawerBtn', 'drawerBackdrop', 'sidebarStats', 'numberGrid', 'exitToLobbyBtn',
      'resultTitle', 'resultMeta', 'retryWrongBtn', 'exportResultBtn', 'printResultBtn', 'restartFullBtn',
      'finalScoreValue', 'finalPredicateBadge', 'finalPointsDetail',
      'summaryMetrics', 'typeAccuracyBars', 'topicBreakdownList',
      'reviewFilterRow', 'reviewList',
      'confirmModal', 'confirmBody', 'confirmCancelBtn', 'confirmSubmitBtn',
      'importModal', 'closeImportModalBtn', 'importFileInput', 'importTextarea',
      'importErrorMsg', 'cancelImportBtn', 'parseImportBtn'
    ];
    ids.forEach((id) => {
      els[id] = document.getElementById(id);
    });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function isTrustedDataset(datasetId) {
    return Boolean(datasetId && datasetId !== 'custom');
  }

  function renderMediaHtml(image) {
    if (!image || !image.src || /^(?:https?:)?\/\/|^javascript:/i.test(image.src)) return '';
    const src = escapeHtml(image.src);
    const alt = escapeHtml(image.alt || 'Ilustrasi soal');
    const caption = image.caption ? `<figcaption>${escapeHtml(image.caption)}</figcaption>` : '';
    return `<figure class="question-figure"><img src="${src}" alt="${alt}" loading="lazy">${caption}</figure>`;
  }

  function renderMathIn(el) {
    if (!el || typeof window.renderMathInElement !== 'function') return;
    try {
      window.renderMathInElement(el, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '$', right: '$', display: false },
          { left: '\\(', right: '\\)', display: false },
          { left: '\\[', right: '\\]', display: true }
        ],
        throwOnError: false,
        strict: 'ignore'
      });
    } catch (_) {}
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function formatDuration(totalSeconds) {
    const safe = Math.max(0, Math.floor(totalSeconds));
    const hrs = Math.floor(safe / 3600);
    const mins = Math.floor((safe % 3600) / 60);
    const secs = safe % 60;
    const mm = String(mins).padStart(2, '0');
    const ss = String(secs).padStart(2, '0');
    return hrs > 0 ? `${hrs}:${mm}:${ss}` : `${mm}:${ss}`;
  }

  function getDatasets() {
    return window.PSAS_DATASETS || {};
  }

  function getActiveDataset() {
    const datasets = getDatasets();
    if (datasets[state.activeDatasetId]) return datasets[state.activeDatasetId];
    const fallback = Object.values(datasets)[0];
    if (fallback) state.activeDatasetId = fallback.id;
    return fallback;
  }

  function getFilteredPool() {
    const dataset = getActiveDataset();
    if (!dataset) return [];
    if (state.activeSubset === 'all') return dataset.questions;
    return dataset.questions.filter((q) => q.type === state.activeSubset);
  }

  function applyFontSize(size) {
    state.fontSize = Math.min(20, Math.max(13, size));
    document.documentElement.style.setProperty('--q-font-size', `${state.fontSize}px`);
    try {
      localStorage.setItem(STORAGE_KEY_FONT, String(state.fontSize));
    } catch (_) {}
  }

  function loadPreferences() {
    try {
      const savedSize = parseFloat(localStorage.getItem(STORAGE_KEY_FONT));
      if (!Number.isNaN(savedSize)) applyFontSize(savedSize);
    } catch (_) {}
  }

  function switchView(viewName) {
    state.view = viewName;
    els.lobbyView.classList.toggle('hidden', viewName !== 'lobby');
    els.workspaceView.classList.toggle('hidden', viewName !== 'workspace');
    els.resultsView.classList.toggle('hidden', viewName !== 'results');

    const inWorkspace = viewName === 'workspace';
    els.focusToggleBtn.classList.toggle('hidden', !inWorkspace);
    els.mobileDrawerBtn.classList.toggle('hidden', !inWorkspace);
    if (!inWorkspace) {
      els.timerDisplay.classList.add('hidden');
      closeDrawer();
    }
  }

  // =========================================================================
  // Validation & Scoring Engine
  // =========================================================================
  function isQuestionAnswered(q, ans) {
    if (q.type === 'pg') return typeof ans === 'string' && ans.length > 0;
    if (q.type === 'pgk') return Array.isArray(ans) && ans.length > 0;
    if (q.type === 'kategori') return ans && typeof ans === 'object' && Object.keys(ans).length > 0;
    return false;
  }

  function isQuestionComplete(q, ans) {
    if (q.type === 'kategori') {
      return ans && typeof ans === 'object' && q.rows.every((r) => Boolean(ans[r.id]));
    }
    return isQuestionAnswered(q, ans);
  }

  function evaluateQuestion(q, ans) {
    if (!isQuestionAnswered(q, ans)) {
      return { status: 'unanswered', score: 0, maxScore: 1 };
    }

    if (q.type === 'pg') {
      const correct = ans === q.answer;
      return { status: correct ? 'correct' : 'wrong', score: correct ? 1 : 0, maxScore: 1 };
    }

    if (q.type === 'pgk') {
      const selected = new Set(ans);
      const expected = new Set(q.answer);
      let hits = 0;
      let falsePos = 0;
      selected.forEach((k) => {
        if (expected.has(k)) hits += 1;
        else falsePos += 1;
      });
      const exact = hits === expected.size && falsePos === 0;
      const rawScore = Math.max(0, (hits - falsePos) / expected.size);
      const status = exact ? 'correct' : rawScore > 0 ? 'partial' : 'wrong';
      return { status, score: exact ? 1 : Number(rawScore.toFixed(2)), maxScore: 1 };
    }

    if (q.type === 'kategori') {
      let correctRows = 0;
      const totalRows = q.rows.length;
      q.rows.forEach((r) => {
        if (ans[r.id] === r.answer) correctRows += 1;
      });
      const ratio = totalRows > 0 ? correctRows / totalRows : 0;
      const status = correctRows === totalRows ? 'correct' : correctRows > 0 ? 'partial' : 'wrong';
      return { status, score: Number(ratio.toFixed(2)), maxScore: 1 };
    }

    return { status: 'unanswered', score: 0, maxScore: 1 };
  }

  function formatCorrectKeyText(q) {
    if (q.type === 'pg') return `Kunci: ${q.answer}`;
    if (q.type === 'pgk') return `Kunci: ${q.answer.join(', ')}`;
    if (q.type === 'kategori') {
      return `Kunci: ${q.rows.map((r, i) => `${i + 1}. ${r.answer}`).join(' · ')}`;
    }
    return '';
  }

  function formatUserAnswerText(q, ans) {
    if (!isQuestionAnswered(q, ans)) return 'Tidak dijawab';
    if (q.type === 'pg') {
      const opt = q.options.find((o) => o.key === ans);
      return opt ? `${ans}. ${opt.text}` : ans;
    }
    if (q.type === 'pgk') return ans.slice().sort().join(', ');
    if (q.type === 'kategori') {
      return q.rows.map((r, i) => `${i + 1}. ${ans[r.id] || '—'}`).join(' · ');
    }
    return '';
  }

  // =========================================================================
  // Session Lifecycle & Persistence
  // =========================================================================
  function saveActiveSession() {
    if (!state.session || state.session.submitted) return;
    try {
      localStorage.setItem(STORAGE_KEY_SESSION, JSON.stringify(state.session));
    } catch (_) {}
  }

  function loadSavedSession() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_SESSION);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.questions) || !parsed.questions.length) return null;
      return parsed;
    } catch (_) {
      return null;
    }
  }

  function clearSavedSession() {
    try {
      localStorage.removeItem(STORAGE_KEY_SESSION);
    } catch (_) {}
  }

  function getHistory() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_HISTORY);
      const list = raw ? JSON.parse(raw) : [];
      return Array.isArray(list) ? list : [];
    } catch (_) {
      return [];
    }
  }

  function pushHistory(entry) {
    try {
      const list = getHistory();
      list.unshift(entry);
      localStorage.setItem(STORAGE_KEY_HISTORY, JSON.stringify(list.slice(0, 8)));
    } catch (_) {}
  }

  function buildSessionQuestions(sourceQuestions, shuffleQ, shuffleOpts) {
    const base = shuffleQ ? shuffleArray(sourceQuestions) : sourceQuestions.slice();
    return base.map((q) => {
      const cloned = JSON.parse(JSON.stringify(q));
      if (shuffleOpts && (cloned.type === 'pg' || cloned.type === 'pgk')) {
        const letters = ['A', 'B', 'C', 'D', 'E', 'F'];
        const oldAnswerSet = new Set(cloned.type === 'pg' ? [cloned.answer] : cloned.answer);
        const shuffled = shuffleArray(cloned.options);
        const newCorrect = [];
        cloned.options = shuffled.map((opt, idx) => {
          const newKey = letters[idx] || opt.key;
          if (oldAnswerSet.has(opt.key)) newCorrect.push(newKey);
          return opt.html ? { key: newKey, text: opt.text, html: opt.html } : { key: newKey, text: opt.text };
        });
        cloned.answer = cloned.type === 'pg' ? newCorrect[0] : newCorrect.sort();
      }
      return cloned;
    });
  }

  function startNewSession({ customQuestions = null, modeOverride = null, labelSuffix = '' } = {}) {
    const dataset = getActiveDataset();
    const pool = customQuestions || getFilteredPool();
    if (!pool.length) return;

    const mode = modeOverride || document.querySelector('input[name="sessionMode"]:checked').value;
    const shuffleQ = customQuestions ? false : els.shuffleQuestionsToggle.checked;
    const shuffleOpts = customQuestions ? false : els.shuffleOptionsToggle.checked;
    const durationMin = mode === 'exam' ? parseInt(els.examDurationSelect.value, 10) || 0 : 0;

    const questions = buildSessionQuestions(pool, shuffleQ, shuffleOpts);
    const subsetSuffix = !customQuestions && state.activeSubset !== 'all' ? ` · ${SUBSET_LABELS[state.activeSubset]}` : '';

    state.session = {
      datasetId: dataset.id,
      datasetTitle: dataset.title + subsetSuffix + labelSuffix,
      mode,
      questions,
      currentIndex: 0,
      answers: {},
      checked: {},
      flagged: {},
      submitted: false,
      startedAt: Date.now(),
      elapsedSeconds: 0,
      durationSeconds: durationMin * 60,
      remainingSeconds: durationMin * 60
    };

    state.sidebarFilter = 'all';
    state.passageExpanded = false;
    saveActiveSession();
    enterWorkspace();
  }

  function openStudyReview() {
    const dataset = getActiveDataset();
    const pool = getFilteredPool();
    if (!pool.length) return;
    const subsetSuffix = state.activeSubset !== 'all' ? ` · ${SUBSET_LABELS[state.activeSubset]}` : '';

    state.session = {
      datasetId: dataset.id,
      datasetTitle: dataset.title + subsetSuffix,
      mode: 'study',
      isStudyMode: true,
      questions: buildSessionQuestions(pool, false, false),
      currentIndex: 0,
      answers: {},
      checked: {},
      flagged: {},
      submitted: true,
      startedAt: Date.now(),
      elapsedSeconds: 0,
      durationSeconds: 0,
      remainingSeconds: 0
    };
    state.reviewFilter = 'all';
    stopTimer();
    showResults();
  }

  function enterWorkspace() {
    switchView('workspace');
    stopTimer();
    startTimer();
    updateDatasetTabsUI();
    renderWorkspace();
  }

  function stopTimer() {
    if (state.timerId) {
      clearInterval(state.timerId);
      state.timerId = null;
    }
  }

  function startTimer() {
    const s = state.session;
    if (!s || s.submitted) {
      els.timerDisplay.classList.add('hidden');
      return;
    }

    const showCountdown = s.mode === 'exam' && s.durationSeconds > 0;
    els.timerDisplay.classList.remove('hidden');
    updateTimerDisplay();

    state.timerId = setInterval(() => {
      if (!state.session || state.session.submitted) {
        stopTimer();
        return;
      }
      state.session.elapsedSeconds += 1;
      if (showCountdown) {
        state.session.remainingSeconds = Math.max(0, state.session.remainingSeconds - 1);
      }
      updateTimerDisplay();
      if (state.session.elapsedSeconds % 5 === 0) saveActiveSession();

      if (showCountdown && state.session.remainingSeconds <= 0) {
        stopTimer();
        submitSession();
      }
    }, 1000);
  }

  function updateTimerDisplay() {
    const s = state.session;
    if (!s) return;
    els.timerDisplay.classList.remove('timer-warn', 'timer-danger');
    if (s.mode === 'exam' && s.durationSeconds > 0) {
      els.timerText.textContent = formatDuration(s.remainingSeconds);
      if (s.remainingSeconds <= 120) els.timerDisplay.classList.add('timer-danger');
      else if (s.remainingSeconds <= 300) els.timerDisplay.classList.add('timer-warn');
    } else {
      els.timerText.textContent = formatDuration(s.elapsedSeconds);
    }
  }

  // =========================================================================
  // Lobby Rendering
  // =========================================================================
  function updateDatasetTabsUI() {
    const datasets = getDatasets();
    document.querySelectorAll('.tab-btn[data-dataset]').forEach((btn) => {
      const dsId = btn.dataset.dataset;
      btn.classList.toggle('active', dsId === state.activeDatasetId);
      const countEl = btn.querySelector('.tab-count');
      if (countEl && datasets[dsId]) {
        countEl.textContent = String(datasets[dsId].questions.length);
      }
    });
  }

  function renderLobby() {
    const dataset = getActiveDataset();
    const pool = getFilteredPool();
    updateDatasetTabsUI();

    els.lobbySubtitle.textContent = dataset.subtitle;
    els.lobbyTitle.textContent = dataset.title;
    els.lobbySourceNote.textContent = dataset.sourceLabel;
    els.lobbyCountMeta.textContent = `${pool.length} Butir Soal`;

    document.querySelectorAll('#subsetFilterRow .filter-chip').forEach((chip) => {
      const sub = chip.dataset.subset;
      chip.classList.toggle('active', sub === state.activeSubset);
      if (sub !== 'all') {
        const subCount = dataset.questions.filter((q) => q.type === sub).length;
        chip.textContent = `${SUBSET_LABELS[sub]} (${subCount})`;
        chip.disabled = subCount === 0;
      } else {
        chip.textContent = `Semua (${dataset.questions.length})`;
      }
    });

    if (dataset.defaultMinutes && state.lastDurationDatasetId !== dataset.id) {
      const opt = Array.from(els.examDurationSelect.options).find(
        (o) => Number(o.value) === dataset.defaultMinutes
      );
      if (opt) els.examDurationSelect.value = String(dataset.defaultMinutes);
    }
    state.lastDurationDatasetId = dataset.id;

    const counts = { pg: 0, pgk: 0, kategori: 0 };
    pool.forEach((q) => {
      counts[q.type] = (counts[q.type] || 0) + 1;
    });
    const compItems = [
      { label: 'Pilihan Ganda', val: counts.pg },
      { label: 'PG Kompleks', val: counts.pgk },
      { label: 'Matriks / BS', val: counts.kategori }
    ];
    els.compositionList.innerHTML = compItems
      .map(
        (item) => `
      <div class="comp-box">
        <div class="comp-val">${item.val}</div>
        <div class="comp-lbl">${escapeHtml(item.label)}</div>
      </div>`
      )
      .join('');

    els.instructionList.innerHTML = (dataset.instructions || [])
      .map((line) => `<li>${escapeHtml(line)}</li>`)
      .join('');
    els.keyNoteBox.textContent = dataset.keyNote || '';

    const saved = loadSavedSession();
    if (saved && !saved.submitted) {
      const answeredCount = saved.questions.filter((q) =>
        isQuestionAnswered(q, saved.answers[q.id])
      ).length;
      els.resumeCard.classList.remove('hidden');
      els.resumeTitle.textContent = `Lanjutkan: ${saved.datasetTitle}`;
      els.resumeMeta.textContent = `${saved.mode === 'exam' ? 'Mode Ujian' : 'Mode Latihan'} · ${answeredCount} dari ${saved.questions.length} soal terjawab`;
    } else {
      els.resumeCard.classList.add('hidden');
    }

    const history = getHistory().filter((h) => h.datasetId === dataset.id);
    if (history.length > 0) {
      els.historyBox.classList.remove('hidden');
      els.historyList.innerHTML = history
        .slice(0, 4)
        .map((h) => {
          const badgeClass = h.score >= 80 ? 'badge-green' : h.score >= 60 ? 'badge-yellow' : 'badge-red';
          return `
            <div class="history-item">
              <span>${escapeHtml(h.dateLabel)} · ${escapeHtml(h.modeLabel)} (${h.totalQuestions} soal)</span>
              <span class="badge ${badgeClass}">${h.score}</span>
            </div>`;
        })
        .join('');
    } else {
      els.historyBox.classList.add('hidden');
    }

    syncModeDurationState();
  }

  function syncModeDurationState() {
    const mode = document.querySelector('input[name="sessionMode"]:checked').value;
    els.durationWrap.classList.toggle('disabled', mode !== 'exam');
  }

  // =========================================================================
  // Workspace Rendering
  // =========================================================================
  function renderWorkspace() {
    const s = state.session;
    if (!s) return;
    const q = s.questions[s.currentIndex];
    const total = s.questions.length;
    const userAns = s.answers[q.id];
    const isRevealed = s.submitted || (s.mode === 'practice' && Boolean(s.checked[q.id]));

    const answeredTotal = s.questions.filter((item) => isQuestionAnswered(item, s.answers[item.id])).length;
    els.progressCounter.textContent = `Soal ${s.currentIndex + 1} dari ${total} · Terjawab ${answeredTotal}/${total}`;
    els.progressBarFill.style.width = `${Math.round(((s.currentIndex + 1) / total) * 100)}%`;

    els.modeBadge.textContent = s.mode === 'exam' ? 'Mode Ujian' : 'Mode Latihan';
    els.modeBadge.className = `badge ${s.mode === 'exam' ? 'badge-yellow' : 'badge-green'}`;

    els.qNumPill.textContent = `No. ${s.currentIndex + 1}${q.number !== s.currentIndex + 1 ? ` (Asli #${q.number})` : ''}`;
    els.qTypeBadge.textContent = TYPE_LABELS[q.type] || q.type;
    if (q.genre) {
      els.qGenreBadge.textContent = q.genre;
      els.qGenreBadge.classList.remove('hidden');
    } else {
      els.qGenreBadge.classList.add('hidden');
    }
    els.qTopicText.textContent = q.topic || '';

    const isFlagged = Boolean(s.flagged[q.id]);
    els.flagQuestionBtn.classList.toggle('flagged', isFlagged);
    els.flagBtnLabel.textContent = isFlagged ? 'Ditandai Ragu' : 'Ragu-ragu';

    if (q.passage) {
      els.passageBox.classList.remove('hidden');
      els.passageBox.classList.toggle('expanded', state.passageExpanded);
      els.passageBox.classList.toggle('is-poem', q.genre === 'Puisi');
      els.passageLabel.textContent = q.genre === 'Puisi' ? 'Teks Puisi' : 'Teks Bacaan';
      els.togglePassageExpandBtn.textContent = state.passageExpanded ? 'Ringkas Tampilan' : 'Perluas Bacaan';
      els.passageContent.textContent = q.passage;
    } else {
      els.passageBox.classList.add('hidden');
    }

    const trusted = isTrustedDataset(s.datasetId);
    if (trusted && q.promptHtml) {
      els.questionPrompt.classList.add('is-rich');
      els.questionPrompt.innerHTML = q.promptHtml;
    } else {
      els.questionPrompt.classList.remove('is-rich');
      els.questionPrompt.textContent = q.prompt;
    }
    if (trusted) renderMathIn(els.questionPrompt);

    let mediaBox = els.questionCard.querySelector('#questionMedia');
    if (!mediaBox) {
      mediaBox = document.createElement('div');
      mediaBox.id = 'questionMedia';
      mediaBox.className = 'question-media hidden';
      els.questionPrompt.insertAdjacentElement('afterend', mediaBox);
    }
    if (trusted && q.image && q.image.src) {
      mediaBox.innerHTML = renderMediaHtml(q.image);
      mediaBox.classList.remove('hidden');
    } else {
      mediaBox.innerHTML = '';
      mediaBox.classList.add('hidden');
    }

    renderAnswerArea(q, userAns, isRevealed, trusted);
    if (trusted) renderMathIn(els.answerArea);

    if (isRevealed) {
      const res = evaluateQuestion(q, userAns);
      els.validationPanel.classList.remove('hidden', 'is-correct', 'is-partial', 'is-wrong');
      if (res.status === 'correct') {
        els.validationPanel.classList.add('is-correct');
        els.validationStatusBadge.className = 'badge badge-green';
        els.validationStatusBadge.textContent = 'Jawaban Benar';
      } else if (res.status === 'partial') {
        els.validationPanel.classList.add('is-partial');
        els.validationStatusBadge.className = 'badge badge-yellow';
        els.validationStatusBadge.textContent = `Sebagian Benar (${Math.round(res.score * 100)}%)`;
      } else {
        els.validationPanel.classList.add('is-wrong');
        els.validationStatusBadge.className = 'badge badge-red';
        els.validationStatusBadge.textContent = res.status === 'unanswered' ? 'Belum Dijawab' : 'Kurang Tepat';
      }
      els.validationAnswerKey.textContent = formatCorrectKeyText(q);
      if (trusted && q.explanationHtml) {
        els.validationExplanation.innerHTML = q.explanationHtml;
      } else {
        els.validationExplanation.textContent = q.explanation || '';
      }
      if (trusted) renderMathIn(els.validationExplanation);
    } else {
      els.validationPanel.classList.add('hidden');
    }

    els.prevQuestionBtn.disabled = s.currentIndex === 0;
    els.nextQuestionBtn.disabled = s.currentIndex === total - 1;

    const showCheckBtn = s.mode === 'practice' && !s.submitted && !s.checked[q.id];
    els.checkSingleBtn.classList.toggle('hidden', !showCheckBtn);
    els.checkSingleBtn.disabled = !isQuestionAnswered(q, userAns);

    const showClearBtn = !isRevealed && isQuestionAnswered(q, userAns);
    els.clearAnswerBtn.classList.toggle('hidden', !showClearBtn);

    els.finishExamBtn.textContent = s.submitted ? 'Lihat Laporan Skor' : 'Selesai & Validasi';

    renderSidebar();
  }

  function renderAnswerArea(q, userAns, isRevealed, trusted) {
    if (q.type === 'pg' || q.type === 'pgk') {
      const isMulti = q.type === 'pgk';
      const selectedSet = new Set(
        isMulti ? (Array.isArray(userAns) ? userAns : []) : userAns ? [userAns] : []
      );
      const expectedSet = new Set(isMulti ? q.answer : [q.answer]);

      let html = '';
      if (isMulti) {
        html += `<div class="mcma-hint">
          <span>Pilih lebih dari satu jawaban yang benar</span>
          <span class="mono-meta">Terpilih: ${selectedSet.size}</span>
        </div>`;
      }
      html += '<div class="options-list">';
      q.options.forEach((opt) => {
        const isSelected = selectedSet.has(opt.key);
        const isExpected = expectedSet.has(opt.key);
        let cls = 'option-item';
        let tag = '';

        if (isRevealed) {
          if (isSelected && isExpected) {
            cls += ' state-correct';
            tag = '<span class="option-status-tag">Benar</span>';
          } else if (isSelected && !isExpected) {
            cls += ' state-wrong';
            tag = '<span class="option-status-tag">Keliru</span>';
          } else if (!isSelected && isExpected) {
            cls += ' state-missed';
            tag = '<span class="option-status-tag">Kunci</span>';
          }
        } else if (isSelected) {
          cls += ' selected';
        }

        html += `
          <button type="button" class="${cls}" data-option-key="${escapeHtml(opt.key)}" ${isRevealed ? 'disabled' : ''}>
            <span class="option-key">${escapeHtml(opt.key)}</span>
            <span class="option-text">${trusted && opt.html ? opt.html : escapeHtml(opt.text)}</span>
            ${tag}
          </button>`;
      });
      html += '</div>';
      els.answerArea.innerHTML = html;

      if (!isRevealed) {
        els.answerArea.querySelectorAll('[data-option-key]').forEach((btn) => {
          btn.addEventListener('click', () => handleSelectOption(q, btn.dataset.optionKey));
        });
      }
      return;
    }

    if (q.type === 'kategori') {
      const ansObj = userAns && typeof userAns === 'object' ? userAns : {};
      let html = `<div class="matrix-wrap"><table class="matrix-table"><thead><tr><th>Pernyataan</th>`;
      q.columns.forEach((col) => {
        html += `<th>${escapeHtml(col)}</th>`;
      });
      html += `</tr></thead><tbody>`;

      q.rows.forEach((row) => {
        const chosen = ansObj[row.id] || '';
        const isRowCorrect = isRevealed && chosen === row.answer;
        const isRowWrong = isRevealed && chosen !== row.answer;
        const rowClass = isRowCorrect ? 'row-correct' : isRowWrong ? 'row-wrong' : '';

        html += `<tr class="${rowClass}"><td>${trusted && row.html ? row.html : escapeHtml(row.text)}`;
        if (isRowWrong) {
          html += `<span class="row-feedback">Seharusnya: <strong>${escapeHtml(row.answer)}</strong></span>`;
        }
        html += `</td>`;

        q.columns.forEach((col) => {
          const checkedAttr = chosen === col ? 'checked' : '';
          const disabledAttr = isRevealed ? 'disabled' : '';
          html += `<td class="cell-choice">
            <input class="matrix-radio" type="radio" name="matrix-${escapeHtml(q.id)}-${escapeHtml(row.id)}"
              data-row-id="${escapeHtml(row.id)}" value="${escapeHtml(col)}" ${checkedAttr} ${disabledAttr}
              aria-label="${escapeHtml(row.text)} - ${escapeHtml(col)}">
          </td>`;
        });
        html += `</tr>`;
      });

      html += `</tbody></table></div>`;
      els.answerArea.innerHTML = html;

      if (!isRevealed) {
        els.answerArea.querySelectorAll('.matrix-radio').forEach((radio) => {
          radio.addEventListener('change', () => {
            handleMatrixSelect(q, radio.dataset.rowId, radio.value);
          });
        });
      }
    }
  }

  function handleSelectOption(q, key) {
    const s = state.session;
    if (!s || s.submitted || (s.mode === 'practice' && s.checked[q.id])) return;

    if (q.type === 'pg') {
      s.answers[q.id] = key;
    } else if (q.type === 'pgk') {
      const current = new Set(Array.isArray(s.answers[q.id]) ? s.answers[q.id] : []);
      if (current.has(key)) current.delete(key);
      else current.add(key);
      s.answers[q.id] = Array.from(current).sort();
    }
    saveActiveSession();
    renderWorkspace();
  }

  function handleMatrixSelect(q, rowId, colValue) {
    const s = state.session;
    if (!s || s.submitted || (s.mode === 'practice' && s.checked[q.id])) return;
    const prev = s.answers[q.id] && typeof s.answers[q.id] === 'object' ? s.answers[q.id] : {};
    s.answers[q.id] = { ...prev, [rowId]: colValue };
    saveActiveSession();
    renderWorkspace();
  }

  function renderSidebar() {
    const s = state.session;
    if (!s) return;

    let answered = 0;
    let flagged = 0;
    let empty = 0;

    s.questions.forEach((q) => {
      const hasAns = isQuestionAnswered(q, s.answers[q.id]);
      if (hasAns) answered += 1;
      else empty += 1;
      if (s.flagged[q.id]) flagged += 1;
    });

    els.sidebarStats.innerHTML = `
      <div class="stat-mini"><strong>${answered}</strong><span>Terjawab</span></div>
      <div class="stat-mini"><strong>${flagged}</strong><span>Ragu</span></div>
      <div class="stat-mini"><strong>${empty}</strong><span>Kosong</span></div>
    `;

    document.querySelectorAll('#sidebarColumn .filter-chip').forEach((chip) => {
      chip.classList.toggle('active', chip.dataset.filter === state.sidebarFilter);
    });

    const buttonsHtml = s.questions
      .map((q, idx) => {
        const hasAns = isQuestionAnswered(q, s.answers[q.id]);
        const isFlagged = Boolean(s.flagged[q.id]);
        const isRevealed = s.submitted || (s.mode === 'practice' && Boolean(s.checked[q.id]));

        if (state.sidebarFilter === 'unanswered' && hasAns) return '';
        if (state.sidebarFilter === 'flagged' && !isFlagged) return '';

        let cls = 'num-btn';
        if (idx === s.currentIndex) cls += ' current';
        if (isRevealed) {
          const ev = evaluateQuestion(q, s.answers[q.id]);
          if (ev.status === 'correct') cls += ' res-correct';
          else if (ev.status === 'partial') cls += ' res-partial';
          else cls += ' res-wrong';
        } else if (isFlagged) {
          cls += ' flagged';
        } else if (hasAns) {
          cls += ' answered';
        }

        return `<button type="button" class="${cls}" data-jump-index="${idx}">${idx + 1}</button>`;
      })
      .join('');

    els.numberGrid.innerHTML = buttonsHtml || '<span class="mono-meta">Tidak ada soal pada filter ini.</span>';
    els.numberGrid.querySelectorAll('[data-jump-index]').forEach((btn) => {
      btn.addEventListener('click', () => {
        s.currentIndex = Number(btn.dataset.jumpIndex);
        saveActiveSession();
        renderWorkspace();
        closeDrawer();
      });
    });
  }

  // =========================================================================
  // Submission & Results
  // =========================================================================
  function requestFinishExam() {
    const s = state.session;
    if (!s) return;
    if (s.submitted) {
      showResults();
      return;
    }

    const unansweredCount = s.questions.filter((q) => !isQuestionComplete(q, s.answers[q.id])).length;
    const flaggedCount = s.questions.filter((q) => Boolean(s.flagged[q.id])).length;

    const parts = [];
    if (unansweredCount > 0) parts.push(`${unansweredCount} soal belum terjawab lengkap`);
    if (flaggedCount > 0) parts.push(`${flaggedCount} soal masih ditandai ragu-ragu`);

    els.confirmBody.textContent =
      parts.length > 0
        ? `Perhatian: masih ada ${parts.join(' dan ')}. Apakah kamu yakin ingin mengakhiri sesi dan melihat validasi seluruh jawaban?`
        : 'Seluruh soal sudah terjawab. Kumpulkan jawaban sekarang untuk melihat skor akhir dan pembahasan lengkap?';

    els.confirmModal.classList.remove('hidden');
  }

  function submitSession() {
    const s = state.session;
    if (!s) return;
    s.submitted = true;
    stopTimer();
    clearSavedSession();

    const stats = computeResults(s);
    const now = new Date();
    const dateLabel = now.toLocaleDateString('id-ID', {
      day: '2-digit',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit'
    });
    pushHistory({
      datasetId: s.datasetId,
      score: stats.score100,
      totalQuestions: s.questions.length,
      modeLabel: s.mode === 'exam' ? 'Ujian' : 'Latihan',
      dateLabel
    });

    showResults();
  }

  function computeResults(s) {
    let totalPoints = 0;
    let correctCount = 0;
    let partialCount = 0;
    let wrongCount = 0;
    let emptyCount = 0;

    const byType = {
      pg: { earned: 0, max: 0 },
      pgk: { earned: 0, max: 0 },
      kategori: { earned: 0, max: 0 }
    };

    const byTopic = {};

    const evaluated = s.questions.map((q, idx) => {
      const ev = evaluateQuestion(q, s.answers[q.id]);
      totalPoints += ev.score;
      if (ev.status === 'correct') correctCount += 1;
      else if (ev.status === 'partial') partialCount += 1;
      else if (ev.status === 'unanswered') emptyCount += 1;
      else wrongCount += 1;

      if (!byType[q.type]) byType[q.type] = { earned: 0, max: 0 };
      byType[q.type].earned += ev.score;
      byType[q.type].max += 1;

      const topicKey = q.topic || 'Umum';
      if (!byTopic[topicKey]) byTopic[topicKey] = { earned: 0, max: 0 };
      byTopic[topicKey].earned += ev.score;
      byTopic[topicKey].max += 1;

      return { q, idx, ev };
    });

    const maxPoints = s.questions.length;
    const score100 = maxPoints > 0 ? Math.round((totalPoints / maxPoints) * 100) : 0;

    return {
      totalPoints: Number(totalPoints.toFixed(2)),
      maxPoints,
      score100,
      correctCount,
      partialCount,
      wrongCount,
      emptyCount,
      byType,
      byTopic,
      evaluated
    };
  }

  function showResults() {
    const s = state.session;
    if (!s) return;
    switchView('results');

    const isStudy = Boolean(s.isStudyMode);
    const scoreBento = els.resultsView.querySelector('.score-bento');
    if (scoreBento) scoreBento.classList.toggle('hidden', isStudy);
    els.reviewFilterRow.classList.toggle('hidden', isStudy);

    const stats = computeResults(s);
    if (isStudy) {
      els.resultTitle.textContent = `${s.datasetTitle} — Kunci & Pembahasan`;
      els.resultMeta.textContent = `Mode Pembahasan Lengkap · ${s.questions.length} Soal · Lengkap dengan Rumus & Visual`;
      els.retryWrongBtn.classList.add('hidden');
      els.restartFullBtn.textContent = 'Kembali ke Pengaturan';
      renderReviewList(stats.evaluated);
      return;
    }

    els.restartFullBtn.textContent = 'Ulangi Paket';
    els.resultTitle.textContent = s.datasetTitle;
    els.resultMeta.textContent = `${s.mode === 'exam' ? 'Mode Ujian' : 'Mode Latihan'} · Durasi ${formatDuration(s.elapsedSeconds)} · ${s.questions.length} Soal`;

    els.finalScoreValue.textContent = String(stats.score100);
    els.finalPointsDetail.textContent = `Poin terakumulasi: ${stats.totalPoints} / ${stats.maxPoints}`;

    if (stats.score100 >= 85) {
      els.finalPredicateBadge.className = 'badge badge-green';
      els.finalPredicateBadge.textContent = 'Sangat Baik';
    } else if (stats.score100 >= 70) {
      els.finalPredicateBadge.className = 'badge badge-info';
      els.finalPredicateBadge.textContent = 'Cukup Baik';
    } else {
      els.finalPredicateBadge.className = 'badge badge-red';
      els.finalPredicateBadge.textContent = 'Perlu Penguatan';
    }

    els.summaryMetrics.innerHTML = `
      <div class="metric-box"><strong>${stats.correctCount}</strong><span>Benar Penuh</span></div>
      <div class="metric-box"><strong>${stats.partialCount}</strong><span>Sebagian</span></div>
      <div class="metric-box"><strong>${stats.wrongCount}</strong><span>Salah</span></div>
      <div class="metric-box"><strong>${stats.emptyCount}</strong><span>Kosong</span></div>
    `;

    els.typeAccuracyBars.innerHTML = Object.entries(stats.byType)
      .filter(([, val]) => val.max > 0)
      .map(([typeKey, val]) => {
        const pct = Math.round((val.earned / val.max) * 100);
        return `
          <div class="type-bar-row">
            <div class="type-bar-top">
              <span>${escapeHtml(TYPE_LABELS[typeKey] || typeKey)}</span>
              <span class="mono-meta">${Number(val.earned.toFixed(1))}/${val.max} (${pct}%)</span>
            </div>
            <div class="type-bar-track"><div class="type-bar-fill" style="width:${pct}%"></div></div>
          </div>`;
      })
      .join('');

    const sortedTopics = Object.entries(stats.byTopic).sort(
      (a, b) => a[1].earned / a[1].max - b[1].earned / b[1].max
    );
    els.topicBreakdownList.innerHTML = sortedTopics
      .map(([topic, val]) => {
        const pct = Math.round((val.earned / val.max) * 100);
        const cls = pct >= 80 ? 'badge-green' : pct >= 50 ? 'badge-yellow' : 'badge-red';
        return `
          <div class="topic-item">
            <span>${escapeHtml(topic)}</span>
            <span class="badge ${cls}">${pct}%</span>
          </div>`;
      })
      .join('');

    const wrongQuestions = stats.evaluated.filter((item) => item.ev.status !== 'correct');
    els.retryWrongBtn.classList.toggle('hidden', wrongQuestions.length === 0);

    renderReviewList(stats.evaluated);
  }

  function renderReviewChoices(q, trusted) {
    if ((q.type === 'pg' || q.type === 'pgk') && Array.isArray(q.options)) {
      const expectedSet = new Set(q.type === 'pgk' ? q.answer : [q.answer]);
      return `<div class="review-choices-list">${q.options
        .map((opt) => {
          const isKey = expectedSet.has(opt.key);
          const label = trusted && opt.html ? opt.html : escapeHtml(opt.text);
          return `<div class="review-choice-item${isKey ? ' is-key' : ''}">
            <span class="review-choice-key">${escapeHtml(opt.key)}</span>
            <span>${label}</span>
          </div>`;
        })
        .join('')}</div>`;
    }
    if (q.type === 'kategori' && Array.isArray(q.rows)) {
      return `<div class="review-choices-list">${q.rows
        .map((row, i) => {
          const label = trusted && row.html ? row.html : escapeHtml(row.text);
          const isBenar = row.answer === 'Benar';
          return `<div class="review-choice-item${isBenar ? ' is-key' : ''}">
            <span class="review-choice-key">${i + 1}. ${escapeHtml(row.answer)}</span>
            <span>${label}</span>
          </div>`;
        })
        .join('')}</div>`;
    }
    return '';
  }

  function renderReviewList(evaluatedList) {
    const s = state.session;
    const trusted = isTrustedDataset(s.datasetId);
    const isStudy = Boolean(s.isStudyMode);
    document.querySelectorAll('#reviewFilterRow .filter-chip').forEach((chip) => {
      chip.classList.toggle('active', chip.dataset.reviewFilter === state.reviewFilter);
    });

    const filtered = isStudy
      ? evaluatedList
      : evaluatedList.filter((item) => {
          if (state.reviewFilter === 'wrong') return item.ev.status !== 'correct';
          if (state.reviewFilter === 'correct') return item.ev.status === 'correct';
          return true;
        });

    if (filtered.length === 0) {
      els.reviewList.innerHTML = `<div class="card"><p class="card-muted">Tidak ada soal pada kategori filter ini.</p></div>`;
      return;
    }

    els.reviewList.innerHTML = filtered
      .map(({ q, idx, ev }) => {
        const statusBadge = isStudy
          ? '<span class="badge badge-info">Kunci Terverifikasi</span>'
          : ev.status === 'correct'
            ? '<span class="badge badge-green">Benar</span>'
            : ev.status === 'partial'
              ? `<span class="badge badge-yellow">Sebagian (${Math.round(ev.score * 100)}%)</span>`
              : ev.status === 'unanswered'
                ? '<span class="badge badge-neutral">Kosong</span>'
                : '<span class="badge badge-red">Salah</span>';

        const userText = formatUserAnswerText(q, s.answers[q.id]);
        const keyText = formatCorrectKeyText(q);
        const promptBlock =
          trusted && q.promptHtml
            ? `<div class="question-prompt is-rich">${q.promptHtml}</div>`
            : `<div class="question-prompt">${escapeHtml(q.prompt)}</div>`;
        const mediaBlock =
          trusted && q.image && q.image.src ? `<div class="question-media">${renderMediaHtml(q.image)}</div>` : '';
        const choicesBlock =
          isStudy || (trusted && ((q.options && q.options.some((o) => o.html)) || q.type === 'pgk' || q.type === 'kategori'))
            ? renderReviewChoices(q, trusted)
            : '';
        const compareBlock = isStudy
          ? `<div class="review-answer-compare"><div><strong>${escapeHtml(keyText)}</strong></div></div>`
          : `<div class="review-answer-compare">
              <div><strong>Jawaban kamu:</strong> ${escapeHtml(userText)}</div>
              <div><strong>${escapeHtml(keyText)}</strong></div>
            </div>`;
        const explanationBlock =
          trusted && q.explanationHtml
            ? `<div class="validation-explanation" style="margin-top:12px;">${q.explanationHtml}</div>`
            : q.explanation
              ? `<p class="validation-explanation" style="margin-top:12px;">${escapeHtml(q.explanation)}</p>`
              : '';

        return `
          <article class="card review-card">
            <div class="question-header">
              <div class="question-tags">
                <span class="q-num-pill">No. ${idx + 1}</span>
                <span class="badge badge-neutral">${escapeHtml(TYPE_LABELS[q.type] || q.type)}</span>
                <span class="topic-text">${escapeHtml(q.topic || '')}</span>
              </div>
              ${statusBadge}
            </div>
            ${q.passage ? `<div class="passage-box expanded"><div class="passage-label">Teks Bacaan</div><div class="passage-content">${escapeHtml(q.passage)}</div></div>` : ''}
            ${promptBlock}
            ${mediaBlock}
            ${choicesBlock}
            ${compareBlock}
            ${explanationBlock}
          </article>`;
      })
      .join('');
    if (trusted) renderMathIn(els.reviewList);
  }

  function exportSummary() {
    const s = state.session;
    if (!s) return;
    const stats = computeResults(s);
    const lines = [
      `HASIL VALIDASI PSAS — ${s.datasetTitle}`,
      `Skor Akhir: ${stats.score100} (${stats.totalPoints}/${stats.maxPoints})`,
      `Waktu: ${formatDuration(s.elapsedSeconds)}`,
      `Benar: ${stats.correctCount} | Sebagian: ${stats.partialCount} | Salah: ${stats.wrongCount} | Kosong: ${stats.emptyCount}`,
      '',
      '--- RINCIAN JAWABAN ---'
    ];
    stats.evaluated.forEach(({ q, idx, ev }) => {
      lines.push(
        `${idx + 1}. [${ev.status.toUpperCase()}] ${q.topic || ''}`,
        `   Jawaban: ${formatUserAnswerText(q, s.answers[q.id])}`,
        `   ${formatCorrectKeyText(q)}`,
        q.explanation ? `   Pembahasan: ${q.explanation}` : '',
        ''
      );
    });

    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const gradeTag = CFG.grade ? `kelas${CFG.grade}-` : '';
    a.href = url;
    a.download = `hasil-${gradeTag}${s.datasetId}-${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  // =========================================================================
  // Custom TXT Parser
  // =========================================================================
  function parseCustomTxt(raw) {
    const lines = raw.replace(/\r\n/g, '\n').split('\n');
    let headerTitle = 'Paket Soal Impor TXT';
    const questions = [];
    let current = null;
    let readingPrompt = false;

    const flushCurrent = () => {
      if (!current) return;
      if (current.type === 'pg' && current.options.length > 0 && current.answer) {
        questions.push(current);
      } else if (current.type === 'pgk' && current.options.length > 0 && current.answer.length > 0) {
        questions.push(current);
      } else if (current.type === 'kategori' && current.rows.length > 0) {
        questions.push(current);
      }
      current = null;
    };

    lines.forEach((rawLine) => {
      const line = rawLine.trim();
      if (!line) return;

      if (line.startsWith('HEADER:')) {
        headerTitle = line.replace('HEADER:', '').trim() || headerTitle;
        return;
      }
      if (line.startsWith('KEYWORDS:')) return;

      const qStart = line.match(/^(\d+)\.\s*\[(PG|PGK|BS)\]\s*(.*)$/i);
      if (qStart) {
        flushCurrent();
        const typeRaw = qStart[2].toUpperCase();
        const type = typeRaw === 'BS' ? 'kategori' : typeRaw.toLowerCase();
        current = {
          id: `custom-${questions.length + 1}`,
          number: Number(qStart[1]),
          type,
          topic: typeRaw,
          prompt: qStart[3] || '',
          options: [],
          columns: type === 'kategori' ? ['Benar', 'Salah'] : undefined,
          rows: type === 'kategori' ? [] : undefined,
          answer: type === 'pgk' ? [] : '',
          explanation: 'Kunci diambil langsung dari berkas TXT yang diimpor.'
        };
        readingPrompt = true;
        return;
      }

      if (!current) return;

      const optMatch = line.match(/^(\[[✓✔xX]\]\s*)?([A-E])\.\s*(.+)$/);
      if (optMatch && (current.type === 'pg' || current.type === 'pgk')) {
        readingPrompt = false;
        const isCorrect = Boolean(optMatch[1]);
        const key = optMatch[2];
        const text = optMatch[3].trim();
        current.options.push({ key, text });
        if (isCorrect) {
          if (current.type === 'pg') current.answer = key;
          else current.answer.push(key);
        }
        return;
      }

      const bsMatch = line.match(/^-\s*\[(BENAR|SALAH|TEPAT|TIDAK TEPAT|SESUAI|TIDAK SESUAI)\]\s*(.+)$/i);
      if (bsMatch && current.type === 'kategori') {
        readingPrompt = false;
        const verdictRaw = bsMatch[1].toUpperCase();
        const isTrue = ['BENAR', 'TEPAT', 'SESUAI'].includes(verdictRaw);
        current.rows.push({
          id: `r${current.rows.length + 1}`,
          text: bsMatch[2].trim(),
          answer: isTrue ? 'Benar' : 'Salah'
        });
        return;
      }

      if (readingPrompt) {
        current.prompt = current.prompt ? `${current.prompt}\n${line}` : line;
      }
    });

    flushCurrent();
    return { title: headerTitle, questions };
  }

  function openDrawer() {
    els.sidebarColumn.classList.add('drawer-open');
    els.drawerBackdrop.classList.remove('hidden');
  }

  function closeDrawer() {
    els.sidebarColumn.classList.remove('drawer-open');
    els.drawerBackdrop.classList.add('hidden');
  }

  function bindEvents() {
    document.querySelectorAll('.tab-btn[data-dataset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (state.view === 'workspace' && state.session && !state.session.submitted) {
          saveActiveSession();
        }
        stopTimer();
        state.activeDatasetId = btn.dataset.dataset;
        state.activeSubset = 'all';
        switchView('lobby');
        renderLobby();
      });
    });

    document.querySelectorAll('#subsetFilterRow .filter-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        if (chip.disabled) return;
        state.activeSubset = chip.dataset.subset;
        renderLobby();
      });
    });

    const goHome = () => {
      if (state.view === 'workspace' && state.session && !state.session.submitted) {
        saveActiveSession();
      }
      stopTimer();
      switchView('lobby');
      renderLobby();
    };
    els.brandHomeBtn.addEventListener('click', goHome);
    els.brandHomeBtn.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        goHome();
      }
    });

    els.fontDecreaseBtn.addEventListener('click', () => applyFontSize(state.fontSize - 1));
    els.fontIncreaseBtn.addEventListener('click', () => applyFontSize(state.fontSize + 1));

    els.focusToggleBtn.addEventListener('click', () => {
      state.focusMode = !state.focusMode;
      els.workspaceLayout.classList.toggle('focus-mode', state.focusMode);
    });

    els.togglePassageExpandBtn.addEventListener('click', () => {
      state.passageExpanded = !state.passageExpanded;
      els.passageBox.classList.toggle('expanded', state.passageExpanded);
      els.togglePassageExpandBtn.textContent = state.passageExpanded ? 'Ringkas Tampilan' : 'Perluas Bacaan';
    });

    els.mobileDrawerBtn.addEventListener('click', openDrawer);
    els.closeDrawerBtn.addEventListener('click', closeDrawer);
    els.drawerBackdrop.addEventListener('click', closeDrawer);

    document.querySelectorAll('input[name="sessionMode"]').forEach((radio) => {
      radio.addEventListener('change', syncModeDurationState);
    });

    els.startSessionBtn.addEventListener('click', () => startNewSession());
    if (els.openStudyReviewBtn) {
      els.openStudyReviewBtn.addEventListener('click', openStudyReview);
    }

    els.resumeSessionBtn.addEventListener('click', () => {
      const saved = loadSavedSession();
      if (!saved) return;
      state.activeDatasetId = saved.datasetId || state.activeDatasetId;
      state.session = saved;
      enterWorkspace();
    });

    els.discardSessionBtn.addEventListener('click', () => {
      clearSavedSession();
      renderLobby();
    });

    els.clearHistoryBtn.addEventListener('click', () => {
      try {
        localStorage.removeItem(STORAGE_KEY_HISTORY);
      } catch (_) {}
      renderLobby();
    });

    els.prevQuestionBtn.addEventListener('click', () => {
      if (!state.session || state.session.currentIndex <= 0) return;
      state.session.currentIndex -= 1;
      saveActiveSession();
      renderWorkspace();
    });

    els.nextQuestionBtn.addEventListener('click', () => {
      if (!state.session || state.session.currentIndex >= state.session.questions.length - 1) return;
      state.session.currentIndex += 1;
      saveActiveSession();
      renderWorkspace();
    });

    els.flagQuestionBtn.addEventListener('click', () => {
      if (!state.session) return;
      const q = state.session.questions[state.session.currentIndex];
      state.session.flagged[q.id] = !state.session.flagged[q.id];
      saveActiveSession();
      renderWorkspace();
    });

    els.checkSingleBtn.addEventListener('click', () => {
      if (!state.session) return;
      const q = state.session.questions[state.session.currentIndex];
      if (!isQuestionAnswered(q, state.session.answers[q.id])) return;
      state.session.checked[q.id] = true;
      saveActiveSession();
      renderWorkspace();
    });

    els.clearAnswerBtn.addEventListener('click', () => {
      if (!state.session) return;
      const q = state.session.questions[state.session.currentIndex];
      delete state.session.answers[q.id];
      saveActiveSession();
      renderWorkspace();
    });

    els.finishExamBtn.addEventListener('click', requestFinishExam);

    els.exitToLobbyBtn.addEventListener('click', () => {
      saveActiveSession();
      stopTimer();
      switchView('lobby');
      renderLobby();
    });

    document.querySelectorAll('#sidebarColumn .filter-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        state.sidebarFilter = chip.dataset.filter;
        renderSidebar();
      });
    });

    els.confirmCancelBtn.addEventListener('click', () => els.confirmModal.classList.add('hidden'));
    els.confirmModal.addEventListener('click', (e) => {
      if (e.target === els.confirmModal) els.confirmModal.classList.add('hidden');
    });
    els.confirmSubmitBtn.addEventListener('click', () => {
      els.confirmModal.classList.add('hidden');
      submitSession();
    });

    els.retryWrongBtn.addEventListener('click', () => {
      if (!state.session) return;
      const stats = computeResults(state.session);
      const wrongQs = stats.evaluated
        .filter((item) => item.ev.status !== 'correct')
        .map((item) => item.q);
      if (wrongQs.length === 0) return;
      startNewSession({
        customQuestions: wrongQs,
        modeOverride: 'practice',
        labelSuffix: ' (Remedial Soal Salah)'
      });
    });

    els.exportResultBtn.addEventListener('click', exportSummary);
    els.printResultBtn.addEventListener('click', () => window.print());
    els.restartFullBtn.addEventListener('click', () => {
      switchView('lobby');
      renderLobby();
    });

    document.querySelectorAll('#reviewFilterRow .filter-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        state.reviewFilter = chip.dataset.reviewFilter;
        if (state.session) {
          renderReviewList(computeResults(state.session).evaluated);
        }
      });
    });

    els.openImportModalBtn.addEventListener('click', () => {
      els.importErrorMsg.classList.add('hidden');
      els.importModal.classList.remove('hidden');
    });
    const closeImport = () => els.importModal.classList.add('hidden');
    els.closeImportModalBtn.addEventListener('click', closeImport);
    els.cancelImportBtn.addEventListener('click', closeImport);
    els.importModal.addEventListener('click', (e) => {
      if (e.target === els.importModal) closeImport();
    });

    els.importFileInput.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        els.importTextarea.value = String(reader.result || '');
      };
      reader.readAsText(file, 'utf-8');
    });

    els.parseImportBtn.addEventListener('click', () => {
      const raw = els.importTextarea.value.trim();
      if (!raw) {
        els.importErrorMsg.textContent = 'Tempelkan isi soal berformat TXT terlebih dahulu.';
        els.importErrorMsg.classList.remove('hidden');
        return;
      }
      const parsed = parseCustomTxt(raw);
      if (!parsed.questions.length) {
        els.importErrorMsg.textContent = 'Tidak ditemukan soal valid. Pastikan format nomor mengikuti contoh: "1. [PG] Pertanyaan..." dengan kunci [✓] atau [BENAR]/[SALAH].';
        els.importErrorMsg.classList.remove('hidden');
        return;
      }

      window.PSAS_DATASETS.custom = {
        id: 'custom',
        title: parsed.title,
        subtitle: 'Paket Impor TXT',
        sourceLabel: 'Sumber: Impor berkas TXT pengguna',
        keyNote: 'Kunci jawaban dideteksi otomatis dari penanda [✓] dan [BENAR]/[SALAH].',
        defaultMinutes: 45,
        instructions: [
          'Soal dan kunci diimpor langsung dari teks yang kamu masukkan.',
          'Semua tipe soal ([PG], [PGK], [BS]) divalidasi otomatis.'
        ],
        questions: parsed.questions
      };

      state.activeDatasetId = 'custom';
      state.activeSubset = 'all';
      closeImport();
      startNewSession({ modeOverride: 'practice' });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (!els.confirmModal.classList.contains('hidden')) {
          els.confirmModal.classList.add('hidden');
          return;
        }
        if (!els.importModal.classList.contains('hidden')) {
          closeImport();
          return;
        }
        if (els.sidebarColumn.classList.contains('drawer-open')) {
          closeDrawer();
          return;
        }
      }
      if (state.view !== 'workspace' || !state.session) return;
      if (!els.confirmModal.classList.contains('hidden') || !els.importModal.classList.contains('hidden')) return;
      const tag = document.activeElement && document.activeElement.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      const s = state.session;
      const q = s.questions[s.currentIndex];

      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        els.prevQuestionBtn.click();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        els.nextQuestionBtn.click();
      } else if (e.key === 'f' || e.key === 'F') {
        e.preventDefault();
        els.flagQuestionBtn.click();
      } else if (e.key === 'Enter' && s.mode === 'practice' && !s.submitted && !s.checked[q.id]) {
        if (isQuestionAnswered(q, s.answers[q.id])) {
          e.preventDefault();
          els.checkSingleBtn.click();
        }
      } else if ((q.type === 'pg' || q.type === 'pgk') && /^[a-eA-E]$/.test(e.key)) {
        const upper = e.key.toUpperCase();
        if (q.options.some((o) => o.key === upper)) {
          e.preventDefault();
          handleSelectOption(q, upper);
        }
      }
    });

    window.addEventListener('pagehide', saveActiveSession);
  }

  function init() {
    cacheElements();
    loadPreferences();
    const params = new URLSearchParams(window.location.search);
    const requested = params.get('mapel') || (window.location.hash ? window.location.hash.slice(1) : '');
    if (requested && getDatasets()[requested]) {
      state.activeDatasetId = requested;
    }
    bindEvents();
    switchView('lobby');
    renderLobby();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
