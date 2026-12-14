// Rapport chiffré de la banque de questions : `npm run audit`
const { QUESTIONS_BANK } = require('../questions.js');
const { bankStats } = require('../js/engine.js');

const { total, byCategory, byAnswer } = bankStats(QUESTIONS_BANK);
const pct = (n) => `${((n / total) * 100).toFixed(1)} %`;

console.log(`Banque EPAMU 112 : ${total} questions\n`);
console.log('Bonne réponse (avant mélange de A/B/C à l\'affichage) :');
['A', 'B', 'C', 'D', 'E', 'F'].forEach((letter) => {
    const n = byAnswer[letter] || 0;
    console.log(`  ${letter}  ${String(n).padStart(4)}  ${pct(n)}`);
});
console.log('\nPar catégorie :');
Object.entries(byCategory)
    .sort((a, b) => b[1] - a[1])
    .forEach(([category, n]) => console.log(`  ${String(n).padStart(4)}  ${category}`));
const reviewed = QUESTIONS_BANK.filter((q) => q.source).length;
console.log(`\nQuestions avec source citée : ${reviewed}/${total}`);
