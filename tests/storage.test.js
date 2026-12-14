const test = require('node:test');
const assert = require('node:assert/strict');
const { createStore, memoryBackend, HISTORY_LIMIT, KEYS } = require('../js/storage.js');

const entry = (n) => ({ n, score: n, max: 20, durationMs: 1000, date: '2026-12-14T10:00:00Z' });

test('recordOutcomes tracks seen, correct and last result per question', () => {
    const store = createStore(memoryBackend());
    store.recordOutcomes([{ id: 1, outcome: 'wrong' }, { id: 2, outcome: 'correct' }]);
    store.recordOutcomes([{ id: 1, outcome: 'correct' }, { id: 3, outcome: 'dontKnow' }]);
    const stats = store.getQuestionStats();
    assert.deepEqual(stats[1], { seen: 2, correct: 1, lastCorrect: true });
    assert.deepEqual(stats[3], { seen: 1, correct: 0, lastCorrect: false });
    assert.deepEqual(store.getMistakeIds().sort(), [3]);
});

test('recordOutcomes ignores unanswered questions', () => {
    const store = createStore(memoryBackend());
    store.recordOutcomes([{ id: 9, outcome: 'unanswered' }]);
    assert.deepEqual(store.getQuestionStats(), {});
});

test('history is newest first and capped', () => {
    const store = createStore(memoryBackend());
    for (let i = 0; i < HISTORY_LIMIT + 5; i++) store.addHistoryEntry(entry(i));
    const history = store.getHistory();
    assert.equal(history.length, HISTORY_LIMIT);
    assert.equal(history[0].n, HISTORY_LIMIT + 4);
});

test('corrupted storage falls back to defaults', () => {
    const backend = memoryBackend();
    backend.setItem(KEYS.history, '{not json');
    backend.setItem(KEYS.stats, '[1,2]');
    const store = createStore(backend);
    const originalWarn = console.warn;
    console.warn = () => {};
    try {
        assert.deepEqual(store.getHistory(), []);
        assert.deepEqual(store.getQuestionStats(), {});
    } finally {
        console.warn = originalWarn;
    }
});

test('clearAll empties history and stats', () => {
    const store = createStore(memoryBackend());
    store.addHistoryEntry(entry(1));
    store.recordOutcomes([{ id: 1, outcome: 'wrong' }]);
    store.clearAll();
    assert.deepEqual(store.getHistory(), []);
    assert.deepEqual(store.getMistakeIds(), []);
});

test('invalid history entries and null stats are ignored instead of crashing', () => {
    const backend = memoryBackend();
    backend.setItem(KEYS.history, JSON.stringify([null, { score: 1, max: 20, durationMs: 5, date: 'pas une date' }, { score: 2, max: 20, durationMs: 5, date: '2026-12-14T10:00:00Z' }]));
    backend.setItem(KEYS.stats, JSON.stringify({ 1: null, 2: { seen: 1, correct: 0, lastCorrect: false } }));
    const store = createStore(backend);
    assert.equal(store.getHistory().length, 1);
    assert.deepEqual(store.getMistakeIds(), [2]);
    store.recordOutcomes([{ id: 1, outcome: 'wrong' }]);
    assert.deepEqual(store.getQuestionStats()[1], { seen: 1, correct: 0, lastCorrect: false });
});
