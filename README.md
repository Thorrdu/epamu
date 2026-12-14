# EPAMU 112 : QCM d'entraînement Secouriste-Ambulancier

Application web gratuite pour réviser l'examen de **Secouriste-Ambulancier belge** (aide médicale urgente, 112).

**Version en ligne : [https://thorr.ovh/epamu/](https://thorr.ovh/epamu/)**. Fonctionne sur ordinateur et mobile, s'installe comme une application et reste utilisable hors ligne.

## Ce que tu peux faire

- **Examen blanc** : 20 questions tirées au hasard, correction détaillée à la fin. Tu peux marquer une question « à revoir » avant de terminer.
- **Entraînement par thème** : choisis un thème (réanimation, législation, pédiatrie, toxicologie…). La correction et l'explication s'affichent après chaque question.
- **Revoir mes erreurs** : les questions ratées lors de tes sessions précédentes reviennent jusqu'à ce que tu y répondes correctement.
- **Historique** : tes 30 derniers examens (score, durée). Les données restent dans ton navigateur et ne sont envoyées nulle part.
- Thème clair ou sombre, raccourcis clavier (1 à 7 ou A à G pour répondre, flèches pour naviguer).

## Format des questions

| Proposition | Signification |
|---|---|
| A, B, C | Propositions propres à la question. **Leur ordre est mélangé à chaque tirage.** |
| D | Aucune proposition n'est correcte |
| E | Toutes les propositions sont correctes |
| F | Il est impossible de répondre : la question est absurde |
| G | Je ne sais pas |

Barème : **+1** par bonne réponse, **−0,5** par erreur, **0** pour « Je ne sais pas » ou une question sans réponse.

## Contenu

- **171 questions** réparties en 18 thèmes, chacun d'au moins 3 questions.
- Le contenu a été relu en décembre 2026 selon les **recommandations ERC 2025** et la législation belge en vigueur. Les questions corrigées ou ajoutées citent leur source dans la correction.
- Le détail de cette relecture se trouve dans [`docs/revue-contenu-erc-2025.md`](docs/revue-contenu-erc-2025.md) : chaque correction, ses sources et les points qui restent à valider.

> ⚠️ Outil d'étude indépendant. Les réponses ne sont **pas garanties** et ne remplacent ni tes cours ni tes instructeurs. En cas de doute, ta référence officielle prime. Une erreur ? Ouvre une issue sur [GitHub](https://github.com/Thorrdu/epamu/issues).

## Développement

Site statique, sans framework ni étape de compilation : on ouvre `index.html` ou on sert le dossier avec n'importe quel serveur web. Le mode hors ligne nécessite HTTP(S).

```
index.html            Structure des écrans
styles.css            Styles (thème clair et sombre)
questions.js          Banque de questions (données uniquement)
js/engine.js          Moteur : tirage, mélange des propositions, notation (sans dépendance au DOM)
js/storage.js         Historique et suivi des erreurs (localStorage, versionné)
js/app.js             Interface
sw.js                 Service worker (hors ligne)
tests/                Tests (node:test)
scripts/audit-bank.js Statistiques de la banque
```

Commandes (Node 18 ou plus, aucune dépendance à installer) :

```bash
npm test         # tests du moteur, du stockage et contrôle d'intégrité de la banque
npm run audit    # répartition des bonnes réponses et nombre de questions par thème
```

### Ajouter ou corriger une question

1. Modifie `questions.js`. `correctAnswer` vaut 0 = A, 1 = B, 2 = C, 3 = D, 4 = E, 5 = F. Ajoute un champ `source` (URL) si possible.
2. Ne cite jamais une lettre A, B ou C dans l'explication, puisque l'ordre est mélangé à l'affichage.
3. Lance `npm test`. Il vérifie les identifiants uniques, l'absence de doublon, les propositions distinctes et le nombre minimum par thème.
4. Augmente `CACHE_VERSION` dans `sw.js` pour que les utilisateurs hors ligne reçoivent la mise à jour.

## Historique des versions

- **v2.0** (décembre 2026) :
  - nouvelle interface : modes entraînement et révision des erreurs, historique, thème sombre, hors ligne ;
  - propositions A, B et C mélangées (supprime le biais « réponds B ») ;
  - relecture complète selon ERC 2025 : 40 corrections, 26 doublons retirés, 22 questions ajoutées ;
  - tests automatisés.
- **v1.0** (2025) : version initiale, 175 questions.

## Contact

Développé par Thierry Hansens · [Ko-fi](https://ko-fi.com/thorrdu) · [GitHub](https://github.com/Thorrdu/epamu)

© 2025-2026 Thierry Hansens
