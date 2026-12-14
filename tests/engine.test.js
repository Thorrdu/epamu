const test = require('node:test');
const assert = require('node:assert/strict');
const engine = require('../js/engine.js');

function seededRandom(seed) {
    // mulberry32 : générateur déterministe bien distribué dès les premiers tirages
    let state = seed >>> 0;
    return () => {
        state = (state + 0x6D2B79F5) >>> 0;
        let t = state;
        t = Math.imul(t ^ (t >>> 15), t | 1);
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

const sample = {
    id: 1,
    category: 'Test',
    question: 'Q ?',
    answers: ['un', 'deux', 'trois'],
    correctAnswer: 1,
    explanation: 'Parce que.'
};

test('presentQuestion keeps the correct answer text whatever the shuffle', () => {
    for (let seed = 1; seed < 50; seed++) {
        const presented = engine.presentQuestion(sample, seededRandom(seed));
        assert.equal(presented.options[presented.correctIndex].text, 'deux');
        assert.equal(presented.options.length, 7);
    }
});

test('presentQuestion shuffles A/B/C so the correct letter varies', () => {
    const letters = new Set();
    for (let seed = 1; seed < 50; seed++) {
        const presented = engine.presentQuestion(sample, seededRandom(seed));
        letters.add(presented.options[presented.correctIndex].letter);
    }
    assert.deepEqual([...letters].sort(), ['A', 'B', 'C']);
});

test('presentQuestion keeps D to G fixed and maps a standard correct answer', () => {
    const presented = engine.presentQuestion({ ...sample, correctAnswer: 4 }, seededRandom(7));
    assert.equal(presented.correctIndex, 4);
    assert.equal(presented.options[4].letter, 'E');
    assert.equal(presented.options[6].text, 'Je ne sais pas');
});

test('presentQuestion respects fixedOrder and strips letter prefixes', () => {
    const q = { ...sample, fixedOrder: true, answers: ['A. un', 'B. deux', 'C. trois'] };
    const presented = engine.presentQuestion(q, seededRandom(3));
    assert.deepEqual(presented.options.slice(0, 3).map((o) => o.text), ['un', 'deux', 'trois']);
});

test('scoreExam applies +1 / -0.5 / 0 and counts outcomes', () => {
    const presented = [sample, sample, sample, sample].map((q) => engine.presentQuestion({ ...q, correctAnswer: 3 }));
    const result = engine.scoreExam(presented, [3, 0, 6, null]);
    assert.equal(result.score, 0.5);
    assert.equal(result.correct, 1);
    assert.equal(result.wrong, 1);
    assert.equal(result.dontKnow, 1);
    assert.equal(result.unanswered, 1);
    assert.equal(result.max, 4);
});

test('scoreExam ratio never goes below zero', () => {
    const presented = [engine.presentQuestion({ ...sample, correctAnswer: 3 })];
    assert.equal(engine.scoreExam(presented, [0]).ratio, 0);
});

test('pickQuestions filters by category and ids without mutating the bank', () => {
    const bank = [
        { ...sample, id: 1, category: 'A' },
        { ...sample, id: 2, category: 'B' },
        { ...sample, id: 3, category: 'A' }
    ];
    const frozen = JSON.stringify(bank);
    assert.deepEqual(engine.pickQuestions(bank, { category: 'A' }).map((q) => q.id).sort(), [1, 3]);
    assert.deepEqual(engine.pickQuestions(bank, { ids: [2] }).map((q) => q.id), [2]);
    assert.equal(engine.pickQuestions(bank, { count: 2 }).length, 2);
    assert.equal(JSON.stringify(bank), frozen);
});

test('levelFor maps ratios to levels', () => {
    assert.equal(engine.levelFor(0.85).id, 'excellent');
    assert.equal(engine.levelFor(0.6).id, 'good');
    assert.equal(engine.levelFor(0.4).id, 'average');
    assert.equal(engine.levelFor(0).id, 'poor');
});
