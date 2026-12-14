// Interface EPAMU 112 : examen blanc, entraînement par thème, révision des erreurs.
(function () {
    'use strict';

    const Engine = window.EpamuEngine;
    const store = window.EpamuStorage.createStore(window.EpamuStorage.defaultBackend());
    const BANK = window.QUESTIONS_BANK;
    const BANK_VERSION = window.QUESTIONS_VERSION || '—';
    const ALL_CATEGORIES = '__all__';
    const PRACTICE_SIZE = 20;
    const MODE_LABELS = Object.freeze({
        exam: 'Examen blanc',
        practice: 'Entraînement',
        mistakes: 'Révision des erreurs'
    });

    const OUTCOME_LABELS = Object.freeze({
        correct: 'Correct',
        wrong: 'Erreur',
        dontKnow: 'Je ne sais pas',
        unanswered: 'Sans réponse'
    });

    const $ = (id) => document.getElementById(id);
    const el = {};
    [
        'homeScreen', 'quizScreen', 'resultsScreen', 'timer', 'timeDisplay', 'themeButton', 'aboutButton',
        'bankCount', 'startExamButton', 'categorySelect', 'startPracticeButton', 'startMistakesButton',
        'mistakesSummary', 'clearHistoryButton', 'historyEmpty', 'historyTable', 'historyBody',
        'quizMode', 'progressText', 'progressBar', 'progressFill', 'questionCategory', 'questionText',
        'answers', 'feedback', 'prevButton', 'flagButton', 'nextButton', 'questionNav', 'quitButton',
        'resultHead', 'resultLevel', 'scoreValue', 'scoreMax', 'resultMessage', 'statCorrect',
        'statWrong', 'statNeutral', 'statDuration', 'retryButton', 'reviewMistakesButton', 'homeButton',
        'onlyMistakes', 'resultList', 'confirmDialog', 'confirmTitle', 'confirmMessage', 'confirmOk',
        'aboutDialog', 'aboutCount', 'aboutVersion', 'scoreLabel'
    ].forEach((id) => { el[id] = $(id); });

    let session = null;
    let lastResult = null;
    let timerId = null;

    // ---------- Utilitaires ----------

    function make(tag, className, text) {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (text !== undefined) node.textContent = text;
        return node;
    }

    function formatDuration(ms) {
        const total = Math.max(0, Math.round(ms / 1000));
        const minutes = Math.floor(total / 60);
        const seconds = String(total % 60).padStart(2, '0');
        return `${minutes}:${seconds}`;
    }

    function formatScore(value) {
        const text = Number.isInteger(value) ? String(Math.abs(value)) : Math.abs(value).toFixed(1).replace('.', ',');
        return value < 0 ? `−${text}` : text;
    }

    function safeSourceLink(source) {
        if (!source || !/^https:\/\//.test(source)) return null;
        const link = make('a', null, 'Source');
        link.href = source;
        link.target = '_blank';
        link.rel = 'noopener';
        return link;
    }

    function showScreen(name) {
        ['homeScreen', 'quizScreen', 'resultsScreen'].forEach((screen) => {
            el[screen].classList.toggle('hidden', screen !== name);
        });
        window.scrollTo({ top: 0 });
    }

    function confirmAction({ title, message, ok }) {
        if (el.confirmDialog.open) return Promise.resolve(false);
        el.confirmTitle.textContent = title;
        el.confirmMessage.textContent = message;
        el.confirmOk.textContent = ok;
        el.confirmDialog.returnValue = '';
        el.confirmDialog.showModal();
        return new Promise((resolve) => {
            el.confirmDialog.addEventListener('close', () => {
                resolve(el.confirmDialog.returnValue === 'confirm');
            }, { once: true });
        });
    }

    // ---------- Accueil ----------

    function renderHome() {
        el.bankCount.textContent = BANK.length;
        el.aboutCount.textContent = BANK.length;
        el.aboutVersion.textContent = BANK_VERSION;
        renderCategories();
        renderMistakes();
        renderHistory();
        el.timer.classList.add('hidden');
        showScreen('homeScreen');
    }

    function renderCategories() {
        const { byCategory } = Engine.bankStats(BANK);
        const previous = el.categorySelect.value;
        el.categorySelect.replaceChildren();
        const all = make('option', null, `Tous les thèmes (${BANK.length})`);
        all.value = ALL_CATEGORIES;
        el.categorySelect.appendChild(all);
        Object.keys(byCategory)
            .sort((a, b) => a.localeCompare(b, 'fr'))
            .forEach((category) => {
                const option = make('option', null, `${category} (${byCategory[category]})`);
                option.value = category;
                el.categorySelect.appendChild(option);
            });
        if (previous) el.categorySelect.value = previous;
    }

    function knownMistakeIds() {
        const ids = new Set(BANK.map((q) => q.id));
        return store.getMistakeIds().filter((id) => ids.has(id));
    }

    function renderMistakes() {
        const count = knownMistakeIds().length;
        el.startMistakesButton.disabled = count === 0;
        el.mistakesSummary.textContent = count === 0
            ? 'Aucune erreur enregistrée. Les questions ratées reviendront ici.'
            : `${count} question${count > 1 ? 's' : ''} ratée${count > 1 ? 's' : ''} à retravailler.`;
    }

    function renderHistory() {
        const history = store.getHistory();
        el.historyBody.replaceChildren();
        el.historyEmpty.classList.toggle('hidden', history.length > 0);
        el.historyTable.classList.toggle('hidden', history.length === 0);
        el.clearHistoryButton.classList.toggle('hidden', history.length === 0 && knownMistakeIds().length === 0);
        const dateFormat = new Intl.DateTimeFormat('fr-BE', { dateStyle: 'short', timeStyle: 'short' });
        history.forEach((entry) => {
            const row = make('tr');
            row.append(
                make('td', null, dateFormat.format(new Date(entry.date))),
                make('td', 'score-cell', `${formatScore(entry.score)} / ${entry.max}`),
                make('td', null, String(entry.correct)),
                make('td', null, String(entry.wrong)),
                make('td', null, formatDuration(entry.durationMs))
            );
            el.historyBody.appendChild(row);
        });
    }

    // ---------- Session ----------

    function startSession(mode, questions) {
        if (questions.length === 0) return;
        session = {
            mode,
            questions: questions.map((q) => Engine.presentQuestion(q)),
            answers: new Array(questions.length).fill(null),
            revealed: new Array(questions.length).fill(false),
            flagged: new Array(questions.length).fill(false),
            index: 0,
            startedAt: Date.now()
        };
        el.quizMode.textContent = MODE_LABELS[mode];
        el.flagButton.classList.toggle('hidden', mode !== 'exam');
        el.timer.classList.toggle('hidden', mode !== 'exam');
        if (mode === 'exam') startTimer();
        else stopTimer();
        renderQuestion();
        showScreen('quizScreen');
        el.questionText.focus();
    }

    function startExam() {
        startSession('exam', Engine.pickQuestions(BANK, { count: Engine.EXAM_SIZE }));
    }

    function startPractice() {
        const value = el.categorySelect.value;
        const category = value === ALL_CATEGORIES ? null : value;
        startSession('practice', Engine.pickQuestions(BANK, { count: PRACTICE_SIZE, category }));
    }

    function startMistakes() {
        startSession('mistakes', Engine.pickQuestions(BANK, { count: PRACTICE_SIZE, ids: knownMistakeIds() }));
    }

    const isExam = () => session && session.mode === 'exam';

    function startTimer() {
        stopTimer();
        el.timeDisplay.textContent = '0:00';
        timerId = setInterval(() => {
            if (session) el.timeDisplay.textContent = formatDuration(Date.now() - session.startedAt);
        }, 1000);
    }

    function stopTimer() {
        if (timerId !== null) clearInterval(timerId);
        timerId = null;
    }

    // ---------- Rendu d'une question ----------

    function renderQuestion() {
        const { questions, index } = session;
        const presented = questions[index];
        el.progressText.textContent = `${index + 1} / ${questions.length}`;
        el.progressBar.setAttribute('aria-valuemax', String(questions.length));
        el.progressBar.setAttribute('aria-valuenow', String(index + 1));
        el.progressFill.style.width = `${((index + 1) / questions.length) * 100}%`;
        el.questionCategory.textContent = presented.category;
        el.questionText.textContent = presented.question;
        renderAnswers(presented);
        renderFeedback(presented);
        renderControls();
        renderNav();
    }

    function renderAnswers(presented) {
        const selected = session.answers[session.index];
        const revealed = session.revealed[session.index];
        el.answers.replaceChildren();
        presented.options.forEach((option, i) => {
            const button = make('button', 'answer');
            button.type = 'button';
            button.setAttribute('role', 'radio');
            button.setAttribute('aria-checked', String(selected === i));
            button.tabIndex = selected === i || (selected === null && i === 0) ? 0 : -1;
            button.dataset.index = String(i);
            if (i >= 3) button.classList.add('is-standard');
            if (i === 3) button.classList.add('is-first-standard');
            if (revealed) {
                button.disabled = true;
                if (i === presented.correctIndex) button.classList.add('is-correct');
                else if (i === selected) button.classList.add('is-wrong');
            }
            button.append(make('span', 'answer-letter', option.letter), make('span', 'answer-text', option.text));
            button.addEventListener('click', () => selectAnswer(i));
            el.answers.appendChild(button);
        });
    }

    function renderFeedback(presented) {
        const revealed = session.revealed[session.index];
        el.feedback.classList.toggle('hidden', !revealed);
        el.feedback.classList.remove('is-correct', 'is-wrong');
        if (!revealed) return;
        const outcome = Engine.gradeAnswer(presented, session.answers[session.index]);
        const correct = presented.options[presented.correctIndex];
        const titles = {
            correct: 'Bonne réponse.',
            wrong: `Erreur. La bonne réponse était ${correct.letter} : ${correct.text}`,
            dontKnow: `La bonne réponse était ${correct.letter} : ${correct.text}`
        };
        if (outcome === 'correct') el.feedback.classList.add('is-correct');
        if (outcome === 'wrong') el.feedback.classList.add('is-wrong');
        el.feedback.replaceChildren(
            make('p', 'feedback-title', titles[outcome]),
            make('p', null, presented.explanation)
        );
        const link = safeSourceLink(presented.source);
        if (link) {
            const p = make('p', 'source');
            p.appendChild(link);
            el.feedback.appendChild(p);
        }
    }

    function renderControls() {
        const { index, questions, answers, revealed, flagged } = session;
        const isLast = index === questions.length - 1;
        el.prevButton.disabled = index === 0;
        el.flagButton.setAttribute('aria-pressed', String(flagged[index]));
        if (isExam()) {
            el.nextButton.textContent = isLast ? "Terminer l'examen" : 'Suivante';
            el.nextButton.disabled = false;
            return;
        }
        if (!revealed[index]) {
            el.nextButton.textContent = 'Valider';
            el.nextButton.disabled = answers[index] === null;
        } else {
            el.nextButton.textContent = isLast ? 'Voir le bilan' : 'Suivante';
            el.nextButton.disabled = false;
        }
    }

    function renderNav() {
        el.questionNav.replaceChildren();
        session.questions.forEach((_, i) => {
            const item = make('button', 'nav-item', String(i + 1));
            item.type = 'button';
            const states = [];
            if (session.answers[i] !== null) states.push('répondue');
            if (session.flagged[i]) states.push('à revoir');
            item.setAttribute('aria-label', [`Question ${i + 1}`, ...states].join(', '));
            if (i === session.index) {
                item.classList.add('is-current');
                item.setAttribute('aria-current', 'step');
            }
            if (session.answers[i] !== null) item.classList.add('is-answered');
            if (session.flagged[i]) item.classList.add('is-flagged');
            item.addEventListener('click', () => goTo(i));
            el.questionNav.appendChild(item);
        });
    }

    // ---------- Actions ----------

    function replaceAt(array, index, value) {
        return array.map((item, i) => (i === index ? value : item));
    }

    function selectAnswer(answerIndex) {
        if (!session || session.revealed[session.index]) return;
        session = { ...session, answers: replaceAt(session.answers, session.index, answerIndex) };
        renderAnswers(session.questions[session.index]);
        renderControls();
        renderNav();
        const chosen = el.answers.querySelector(`[data-index="${answerIndex}"]`);
        if (chosen) chosen.focus();
    }

    function goTo(index) {
        if (!session || index < 0 || index >= session.questions.length) return;
        session = { ...session, index };
        renderQuestion();
        el.questionText.focus();
    }

    function toggleFlag() {
        if (!isExam()) return;
        session = { ...session, flagged: replaceAt(session.flagged, session.index, !session.flagged[session.index]) };
        renderControls();
        renderNav();
    }

    function reveal() {
        const { index, questions, answers } = session;
        session = { ...session, revealed: replaceAt(session.revealed, index, true) };
        store.recordOutcomes([{ id: questions[index].id, outcome: Engine.gradeAnswer(questions[index], answers[index]) }]);
        renderQuestion();
        el.nextButton.focus();
    }

    async function next() {
        if (!session) return;
        const { index, questions, revealed } = session;
        const isLast = index === questions.length - 1;
        if (!isExam() && !revealed[index]) {
            if (session.answers[index] !== null) reveal();
            return;
        }
        if (!isLast) {
            goTo(index + 1);
            return;
        }
        await finish();
    }

    async function finish() {
        if (isExam()) {
            const missing = session.answers.filter((a) => a === null).length;
            const flagged = session.flagged.filter(Boolean).length;
            if (missing > 0 || flagged > 0) {
                const parts = [];
                if (missing > 0) parts.push(`${missing} question${missing > 1 ? 's' : ''} sans réponse (0 point)`);
                if (flagged > 0) parts.push(`${flagged} marquée${flagged > 1 ? 's' : ''} « à revoir »`);
                const ok = await confirmAction({
                    title: "Terminer l'examen ?",
                    message: `Il reste ${parts.join(' et ')}.`,
                    ok: "Terminer l'examen"
                });
                if (!ok) return;
            }
        }
        completeSession();
    }

    function completeSession() {
        stopTimer();
        const durationMs = Date.now() - session.startedAt;
        const result = Engine.scoreExam(session.questions, session.answers);
        if (isExam()) {
            store.recordOutcomes(result.details.map((d) => ({ id: d.presented.id, outcome: d.outcome })));
            store.addHistoryEntry({
                date: new Date().toISOString(),
                score: result.score,
                max: result.max,
                correct: result.correct,
                wrong: result.wrong,
                durationMs
            });
        }
        lastResult = { result, durationMs, mode: session.mode };
        session = null;
        renderResults();
    }

    async function quit() {
        const ok = await confirmAction({
            title: 'Quitter la session ?',
            message: isExam()
                ? "L'examen en cours ne sera pas enregistré."
                : 'Les réponses déjà validées restent comptées dans ton suivi.',
            ok: 'Quitter'
        });
        if (!ok) return;
        stopTimer();
        session = null;
        renderHome();
    }

    // ---------- Résultats ----------

    function renderResults() {
        const { result, durationMs, mode } = lastResult;
        const level = Engine.levelFor(result.ratio);
        el.resultHead.className = `result-head ${level.id}`;
        el.resultLevel.textContent = level.label;
        el.scoreLabel.textContent = `Score, ${MODE_LABELS[mode].toLowerCase()} : `;
        el.scoreValue.textContent = formatScore(result.score);
        el.scoreMax.textContent = `/${result.max}`;
        el.resultMessage.textContent = level.message;
        el.statCorrect.textContent = result.correct;
        el.statWrong.textContent = result.wrong;
        el.statNeutral.textContent = result.dontKnow + result.unanswered;
        el.statDuration.textContent = formatDuration(durationMs);
        el.reviewMistakesButton.disabled = knownMistakeIds().length === 0;
        el.onlyMistakes.checked = false;
        renderResultList();
        el.timer.classList.add('hidden');
        showScreen('resultsScreen');
    }

    function answerLabel(presented, index) {
        if (index === null) return 'Sans réponse';
        const option = presented.options[index];
        return `${option.letter}. ${option.text}`;
    }

    function renderResultList() {
        const onlyMistakes = el.onlyMistakes.checked;
        const outcomeClass = { correct: 'correct', wrong: 'wrong', dontKnow: 'neutral', unanswered: 'neutral' };
        el.resultList.replaceChildren();
        lastResult.result.details.forEach((detail, i) => {
            if (onlyMistakes && detail.outcome === 'correct') return;
            const { presented, answerIndex, outcome } = detail;
            const item = make('li', `result-item ${outcomeClass[outcome]}`);
            const header = make('p', 'result-category');
            header.append(make('span', 'result-outcome', OUTCOME_LABELS[outcome]), document.createTextNode(presented.category));
            item.append(
                header,
                make('p', 'result-question', `${i + 1}. ${presented.question}`)
            );
            const yours = make('p', `result-line ${outcome === 'correct' ? 'is-correct' : outcome === 'wrong' ? 'is-wrong' : ''}`);
            yours.append(make('strong', null, 'Ta réponse : '), document.createTextNode(answerLabel(presented, answerIndex)));
            item.appendChild(yours);
            if (outcome !== 'correct') {
                const right = make('p', 'result-line is-correct');
                right.append(make('strong', null, 'Bonne réponse : '), document.createTextNode(answerLabel(presented, presented.correctIndex)));
                item.appendChild(right);
            }
            const explanation = make('p', 'result-explanation', presented.explanation);
            const link = safeSourceLink(presented.source);
            if (link) explanation.append(' ', link);
            item.appendChild(explanation);
            el.resultList.appendChild(item);
        });
        if (el.resultList.children.length === 0) {
            el.resultList.appendChild(make('li', 'muted', 'Aucune erreur sur cette session.'));
        }
    }

    // ---------- Thème, dialogues, clavier ----------

    function currentTheme() {
        const explicit = document.documentElement.dataset.theme;
        if (explicit) return explicit;
        return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }

    function updateThemeLabel() {
        el.themeButton.setAttribute('aria-label', currentTheme() === 'dark' ? 'Passer en thème clair' : 'Passer en thème sombre');
    }

    function toggleTheme() {
        const nextTheme = currentTheme() === 'dark' ? 'light' : 'dark';
        document.documentElement.dataset.theme = nextTheme;
        store.setTheme(nextTheme);
        updateThemeLabel();
    }

    function moveRadioFocus(delta) {
        const buttons = [...el.answers.querySelectorAll('.answer:not(:disabled)')];
        const current = buttons.indexOf(document.activeElement);
        if (current === -1) return false;
        const target = buttons[(current + delta + buttons.length) % buttons.length];
        selectAnswer(Number(target.dataset.index));
        return true;
    }

    function onKeydown(event) {
        if (!session || el.quizScreen.classList.contains('hidden')) return;
        if (document.querySelector('dialog[open]')) return;
        if (event.ctrlKey || event.metaKey || event.altKey) return;
        const tag = event.target.tagName;
        if (tag === 'SELECT' || tag === 'INPUT' || tag === 'TEXTAREA') return;
        // Raccourcis à une touche actifs uniquement quand le focus est dans le questionnaire (WCAG 2.1.4)
        if (!el.quizScreen.contains(event.target)) return;

        const key = event.key.toLowerCase();
        const letterIndex = Engine.LETTERS.map((l) => l.toLowerCase()).indexOf(key);
        const digitIndex = /^[1-7]$/.test(key) ? Number(key) - 1 : -1;
        const answerIndex = letterIndex !== -1 ? letterIndex : digitIndex;

        if (answerIndex !== -1) {
            event.preventDefault();
            selectAnswer(answerIndex);
        } else if (key === 'arrowdown' || key === 'arrowup') {
            if (moveRadioFocus(key === 'arrowdown' ? 1 : -1)) event.preventDefault();
        } else if (key === 'arrowright') {
            if (isExam() || session.revealed[session.index]) goTo(session.index + 1);
        } else if (key === 'arrowleft') {
            goTo(session.index - 1);
        } else if (key === 'enter' && event.target.classList.contains('answer')) {
            event.preventDefault();
            const focusedIndex = Number(event.target.dataset.index);
            if (session.answers[session.index] !== focusedIndex) selectAnswer(focusedIndex);
            else next();
        }
    }

    function bindEvents() {
        el.startExamButton.addEventListener('click', startExam);
        el.startPracticeButton.addEventListener('click', startPractice);
        el.startMistakesButton.addEventListener('click', startMistakes);
        el.prevButton.addEventListener('click', () => goTo(session.index - 1));
        el.nextButton.addEventListener('click', next);
        el.flagButton.addEventListener('click', toggleFlag);
        el.quitButton.addEventListener('click', quit);
        el.retryButton.addEventListener('click', startExam);
        el.reviewMistakesButton.addEventListener('click', startMistakes);
        el.homeButton.addEventListener('click', renderHome);
        el.onlyMistakes.addEventListener('change', renderResultList);
        el.themeButton.addEventListener('click', toggleTheme);
        el.aboutButton.addEventListener('click', () => el.aboutDialog.showModal());
        el.aboutDialog.querySelector('[data-close]').addEventListener('click', () => el.aboutDialog.close());
        el.aboutDialog.addEventListener('click', (event) => {
            if (event.target === el.aboutDialog) el.aboutDialog.close();
        });
        el.clearHistoryButton.addEventListener('click', async () => {
            const ok = await confirmAction({
                title: 'Effacer ta progression ?',
                message: "L'historique des examens et la liste de tes erreurs seront supprimés de cet appareil.",
                ok: 'Effacer'
            });
            if (!ok) return;
            store.clearAll();
            renderHome();
        });
        document.addEventListener('keydown', onKeydown);
        window.addEventListener('beforeunload', (event) => {
            if (isExam()) {
                event.preventDefault();
                event.returnValue = '';
            }
        });
    }

    function registerServiceWorker() {
        if (!('serviceWorker' in navigator) || !/^https?:$/.test(location.protocol)) return;
        navigator.serviceWorker.register('sw.js').catch((error) => {
            console.warn('[EPAMU] Mode hors ligne indisponible.', error);
        });
    }

    bindEvents();
    updateThemeLabel();
    renderHome();
    registerServiceWorker();
})();
