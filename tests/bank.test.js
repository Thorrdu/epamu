const test = require('node:test');
const assert = require('node:assert/strict');
const { QUESTIONS_BANK, QUESTION_CATEGORIES } = require('../questions.js');
const { bankStats } = require('../js/engine.js');

const MIN_PER_CATEGORY = 3;
const MAX_ALL_CORRECT_SHARE = 0.2;
const categories = new Set(Object.values(QUESTION_CATEGORIES));

const normalize = (text) => text.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();

test('every question has a unique id', () => {
    const ids = QUESTIONS_BANK.map((q) => q.id);
    assert.equal(new Set(ids).size, ids.length);
    ids.forEach((id) => assert.ok(Number.isInteger(id) && id > 0, `id invalide: ${id}`));
});

test('no question text is duplicated', () => {
    const seen = new Map();
    QUESTIONS_BANK.forEach((q) => {
        const key = normalize(q.question);
        assert.ok(!seen.has(key), `#${q.id} duplique #${seen.get(key)}`);
        seen.set(key, q.id);
    });
});

test('every question is well formed', () => {
    QUESTIONS_BANK.forEach((q) => {
        assert.ok(categories.has(q.category), `#${q.id} catégorie inconnue: ${q.category}`);
        assert.ok(q.question.trim().length > 10, `#${q.id} énoncé trop court`);
        assert.equal(q.answers.length, 3, `#${q.id} doit avoir 3 propositions`);
        q.answers.forEach((a) => assert.ok(a.trim().length > 0, `#${q.id} proposition vide`));
        assert.equal(new Set(q.answers.map(normalize)).size, 3, `#${q.id} propositions identiques`);
        assert.ok(Number.isInteger(q.correctAnswer) && q.correctAnswer >= 0 && q.correctAnswer <= 5,
            `#${q.id} correctAnswer hors bornes (G « Je ne sais pas » ne peut pas être la bonne réponse)`);
        assert.ok(q.explanation && q.explanation.trim().length > 10, `#${q.id} explication manquante`);
    });
});

test('every category has enough questions', () => {
    const { byCategory } = bankStats(QUESTIONS_BANK);
    categories.forEach((category) => {
        assert.ok((byCategory[category] || 0) >= MIN_PER_CATEGORY,
            `${category}: ${byCategory[category] || 0} question(s), minimum ${MIN_PER_CATEGORY}`);
    });
});

test('standard answers D, E and F are all used, E is not overused', () => {
    const { byAnswer, total } = bankStats(QUESTIONS_BANK);
    ['D', 'E', 'F'].forEach((letter) => assert.ok((byAnswer[letter] || 0) > 0, `aucune question ne vaut ${letter}`));
    assert.ok((byAnswer.E || 0) / total <= MAX_ALL_CORRECT_SHARE, `trop de « toutes correctes » (${byAnswer.E})`);
});

test('explanations never cite A/B/C letters, which are shuffled at display time', () => {
    const letterReference = /\b(réponses?|propositions?|options?)\s+[A-C]\b|\b[A-C]\s+(est|sont)\s+(correcte|vraie|fausse)/i;
    QUESTIONS_BANK.forEach((q) => {
        assert.ok(!letterReference.test(q.explanation), `#${q.id} cite une lettre A/B/C dans l'explication`);
    });
});
