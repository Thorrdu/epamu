// Moteur d'examen EPAMU 112 : fonctions pures, sans accès au DOM.
// Utilisable dans le navigateur (window.EpamuEngine) et dans Node (tests).
(function (root, factory) {
    const engine = factory();
    if (typeof module !== 'undefined' && module.exports) {
        module.exports = engine;
    } else {
        root.EpamuEngine = engine;
    }
})(typeof self !== 'undefined' ? self : this, function () {
    'use strict';

    const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F', 'G'];
    const SPECIFIC_COUNT = 3;
    const DONT_KNOW_INDEX = 6;
    const STANDARD_OPTIONS = Object.freeze([
        "Aucune proposition n'est correcte",
        'Toutes les propositions sont correctes',
        'Il est impossible de répondre : la question est absurde',
        'Je ne sais pas'
    ]);
    const SCORING = Object.freeze({ correct: 1, wrong: -0.5, neutral: 0 });
    const EXAM_SIZE = 20;
    const LEVELS = Object.freeze([
        { min: 0.8, id: 'excellent', label: 'Excellent', message: 'Tu maîtrises le sujet. Continue à entretenir tes acquis.' },
        { min: 0.6, id: 'good', label: 'Bien', message: 'Bon niveau. Revois tes erreurs pour consolider.' },
        { min: 0.4, id: 'average', label: 'Passable', message: 'Des bases, mais plusieurs chapitres sont à revoir.' },
        { min: -Infinity, id: 'poor', label: 'Insuffisant', message: 'Reprends la matière thème par thème avec le mode entraînement.' }
    ]);

    function shuffle(items, random = Math.random) {
        const copy = [...items];
        for (let i = copy.length - 1; i > 0; i--) {
            const j = Math.floor(random() * (i + 1));
            [copy[i], copy[j]] = [copy[j], copy[i]];
        }
        return copy;
    }

    function stripLetterPrefix(text) {
        return String(text).replace(/^[A-G]\.\s+/, '');
    }

    // Construit la question telle qu'affichée : A/B/C mélangées, D à G fixes.
    function presentQuestion(question, random = Math.random) {
        const order = question.fixedOrder
            ? [0, 1, 2]
            : shuffle([0, 1, 2], random);
        const specific = order.map((originalIndex) => ({
            originalIndex,
            text: stripLetterPrefix(question.answers[originalIndex])
        }));
        const standard = STANDARD_OPTIONS.map((text, i) => ({
            originalIndex: SPECIFIC_COUNT + i,
            text
        }));
        const options = [...specific, ...standard].map((option, index) => ({
            ...option,
            letter: LETTERS[index]
        }));
        const correctIndex = options.findIndex(
            (option) => option.originalIndex === question.correctAnswer
        );
        return Object.freeze({
            id: question.id,
            category: question.category,
            question: question.question,
            explanation: question.explanation,
            source: question.source || null,
            options: Object.freeze(options),
            correctIndex
        });
    }

    function pickQuestions(bank, { count = EXAM_SIZE, category = null, ids = null } = {}, random = Math.random) {
        const pool = bank.filter((q) =>
            (category === null || q.category === category) &&
            (ids === null || ids.includes(q.id))
        );
        return shuffle(pool, random).slice(0, Math.min(count, pool.length));
    }

    function gradeAnswer(presented, answerIndex) {
        if (answerIndex === null || answerIndex === undefined) return 'unanswered';
        if (answerIndex === DONT_KNOW_INDEX) return 'dontKnow';
        return answerIndex === presented.correctIndex ? 'correct' : 'wrong';
    }

    function pointsFor(outcome) {
        if (outcome === 'correct') return SCORING.correct;
        if (outcome === 'wrong') return SCORING.wrong;
        return SCORING.neutral;
    }

    function scoreExam(presentedQuestions, answers) {
        const details = presentedQuestions.map((presented, i) => {
            const answerIndex = answers[i] ?? null;
            const outcome = gradeAnswer(presented, answerIndex);
            return { presented, answerIndex, outcome, points: pointsFor(outcome) };
        });
        const count = (outcome) => details.filter((d) => d.outcome === outcome).length;
        const score = details.reduce((sum, d) => sum + d.points, 0);
        const max = presentedQuestions.length;
        return Object.freeze({
            details,
            score,
            max,
            correct: count('correct'),
            wrong: count('wrong'),
            dontKnow: count('dontKnow'),
            unanswered: count('unanswered'),
            ratio: max > 0 ? Math.max(score, 0) / max : 0
        });
    }

    function levelFor(ratio) {
        return LEVELS.find((level) => ratio >= level.min);
    }

    function bankStats(bank) {
        const byCategory = {};
        const byAnswer = {};
        bank.forEach((q) => {
            byCategory[q.category] = (byCategory[q.category] || 0) + 1;
            const letter = LETTERS[q.correctAnswer];
            byAnswer[letter] = (byAnswer[letter] || 0) + 1;
        });
        return { total: bank.length, byCategory, byAnswer };
    }

    return Object.freeze({
        LETTERS,
        STANDARD_OPTIONS,
        SCORING,
        EXAM_SIZE,
        DONT_KNOW_INDEX,
        shuffle,
        presentQuestion,
        pickQuestions,
        gradeAnswer,
        scoreExam,
        levelFor,
        bankStats
    });
});
