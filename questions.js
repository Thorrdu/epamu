// Banque de questions EPAMU 112 (Secouriste-Ambulancier belge)
// Données uniquement : la logique se trouve dans js/engine.js.
// correctAnswer : 0 = A, 1 = B, 2 = C, 3 = D (aucune correcte), 4 = E (toutes correctes), 5 = F (question absurde).
// L'ordre de A, B et C est mélangé à l'affichage ; D à G restent fixes.
// source : référence utilisée lors de la relecture (ERC 2025, législation belge…).
// Vérifier le contenu avec `npm test` et `npm run audit` après chaque modification.

const QUESTIONS_VERSION = '2026.12';

const QUESTION_CATEGORIES = {
    REANIMATION: "Réanimation Cardio-Pulmonaire",
    RESPONSABILITE: "Responsabilité et Législation",
    HYGIENE: "Hygiène et Sécurité",
    ANATOMIE: "Anatomie et Physiologie",
    CONSCIENCE: "Conscience et Neurologie",
    RESPIRATION: "Respiration et Ventilation",
    CIRCULATION: "Circulation et Cardiologie",
    TRAUMATOLOGIE: "Traumatologie",
    URGENCES: "Urgences Médicales",
    PEDIATRIE: "Pédiatrie",
    OBSTETRIQUE: "Obstétrique et Gynécologie",
    TRANSPORT: "Transport et Logistique",
    MATERIEL: "Matériel et Équipement",
    TRIAGE: "Triage et Urgences Collectives",
    TOXICOLOGIE: "Toxicologie et Intoxications",
    BRULURES: "Brûlures et Thermiques",
    DEFIBRILLATION: "Défibrillation",
    CARTOGRAPHIE: "Cartographie et Navigation"
};

const QUESTIONS_BANK = [
    {
        id: 1,
        category: QUESTION_CATEGORIES.REANIMATION,
        question: "Pour une réanimation cardio-pulmonaire adulte, quelle est la fréquence idéale de compression thoracique ?",
        answers: [
            "60 à 80 compressions par minute",
            "80 à 100 compressions par minute",
            "100 à 120 compressions par minute"
        ],
        correctAnswer: 2,
        explanation: "La fréquence idéale est de 100 à 120 compressions par minute selon les recommandations européennes de réanimation."
    },
    {
        id: 2,
        category: QUESTION_CATEGORIES.REANIMATION,
        question: "Parmi les situations suivantes, dans quel(s) cas pourrait-on ne pas débuter les gestes de réanimation cardio-pulmonaire ?",
        answers: [
            "Victime en hypothermie",
            "Rigidité cadavérique évidente",
            "Victime âgée de plus de 80 ans"
        ],
        correctAnswer: 1,
        explanation: "La rigidité cadavérique est un signe de mort certaine. L'âge ou l'hypothermie ne sont pas des contre-indications absolues."
    },
    {
        id: 3,
        category: QUESTION_CATEGORIES.REANIMATION,
        question: "Quel est le volume d'air à insuffler au bouche-à-bouche lors d'une réanimation cardio-pulmonaire adulte ?",
        answers: [
            "300-400 ml",
            "500-600 ml",
            "800-1000 ml"
        ],
        correctAnswer: 1,
        explanation: "Repère classique : environ 500-600 ml (6-7 ml/kg). L'ERC 2025 insiste surtout sur le critère clinique : insuffler pendant environ 1 seconde, juste assez pour que le thorax commence à se soulever, sans insufflation rapide ou forcée (risque de distension gastrique).",
        source: "https://www.resuscitationjournal.com/article/S0300-9572%2825%2900283-7/fulltext"
    },
    {
        id: 4,
        category: QUESTION_CATEGORIES.REANIMATION,
        question: "Quel est le volume à insuffler avec ballon et oxygène (100%) lors d'une réanimation cardio-pulmonaire adulte ?",
        answers: [
            "300-400 ml",
            "500-600 ml (juste assez pour soulever visiblement le thorax)",
            "800-1000 ml"
        ],
        correctAnswer: 1,
        explanation: "Selon l'ERC 2025, les recommandations de ventilation s'appliquent à toutes les formes de ventilation sans voies aériennes sécurisées, y compris le ballon avec ou sans oxygène : insufflation d'environ 1 seconde avec un volume suffisant pour que le thorax se soulève visiblement (environ 500-600 ml chez l'adulte). Il faut éviter l'hyperventilation.",
        source: "https://www.erc.edu/media/wrhj5sye/gl2025-04-bls-e.pdf"
    },
    {
        id: 5,
        category: QUESTION_CATEGORIES.REANIMATION,
        question: "Que faut-il faire lors de la réanimation cardio-pulmonaire d'un noyé ?",
        answers: [
            "Commencer par la ventilation",
            "Commencer par les compressions thoraciques",
            "Attendre l'évacuation de l'eau"
        ],
        correctAnswer: 0,
        explanation: "Chez le noyé, il faut privilégier la ventilation en premier car l'arrêt est souvent d'origine respiratoire."
    },
    {
        id: 6,
        category: QUESTION_CATEGORIES.REANIMATION,
        question: "Pour une réanimation cardio-pulmonaire d'un jeune enfant, quelle est la fréquence idéale de compression thoracique ?",
        answers: [
            "100 à 120 compressions par minute",
            "120 à 140 compressions par minute",
            "80 à 100 compressions par minute"
        ],
        correctAnswer: 0,
        explanation: "Même fréquence que chez l'adulte : 100 à 120 compressions par minute pour les enfants."
    },
    {
        id: 7,
        category: QUESTION_CATEGORIES.REANIMATION,
        question: "Où place-t-on les mains pour effectuer les compressions thoraciques chez un adulte ?",
        answers: [
            "Sur la partie supérieure du sternum",
            "Sur la moitié inférieure du sternum",
            "Sur l'appendice xiphoïde"
        ],
        correctAnswer: 1,
        explanation: "Les compressions se font sur la moitié inférieure du sternum, entre les mamelons."
    },
    {
        id: 8,
        category: QUESTION_CATEGORIES.RESPONSABILITE,
        question: "Que faut-il pour que la responsabilité civile d'un Secouriste-Ambulancier puisse être engagée ?",
        answers: [
            "Une faute, un dommage et un lien de causalité",
            "Uniquement une faute professionnelle",
            "Uniquement un dommage causé au patient"
        ],
        correctAnswer: 0,
        explanation: "La responsabilité civile nécessite trois éléments : une faute, un dommage et un lien de causalité entre les deux."
    },
    {
        id: 9,
        category: QUESTION_CATEGORIES.RESPONSABILITE,
        question: "Dans quelle catégorie pourrait-on classer le Secouriste-Ambulancier ?",
        answers: [
            "Professionnel de santé indépendant exerçant sans contrôle",
            "Professionnel des soins de santé réglementé qui assiste le médecin et l'infirmier (LEPS, chapitre 6)",
            "Médecin d'urgence"
        ],
        correctAnswer: 1,
        explanation: "La loi coordonnée du 10 mai 2015 relative à l'exercice des professions des soins de santé (LEPS) consacre au secouriste-ambulancier un chapitre propre (art. 65-68). Il s'agit d'une personne spécifiquement formée pour assister le médecin ou l'infirmier, ou pour exécuter sous leur contrôle des actes de soins et le transport des patients AMU. Il doit être enregistré auprès du SPF Santé publique.",
        source: "https://www.ejustice.just.fgov.be/img_l/pdf/2015/05/10/2015A24141_F.pdf"
    },
    {
        id: 10,
        category: QUESTION_CATEGORIES.RESPONSABILITE,
        question: "Sous quelle tutelle politique le Secouriste-Ambulancier '112' agit-il ?",
        answers: [
            "Ministère de l'Intérieur",
            "Ministère de la Santé Publique",
            "Ministère de la Justice"
        ],
        correctAnswer: 1,
        explanation: "Le secouriste-ambulancier agit sous la tutelle de la Santé publique : son brevet, son enregistrement et son badge 112 relèvent du SPF Santé publique, et les services ambulanciers sont agréés par le Ministre qui a la Santé publique dans ses attributions (loi du 8 juillet 1964, art. 3bis). Ce sont les centres d'appel 112 (préposés) qui dépendent du SPF Intérieur.",
        source: "https://www.health.belgium.be/fr/professionnels/professionnels-sante/sante-humaine/professions-sante/acces-aux-professions-soins-sante/secouriste-ambulancier"
    },
    {
        id: 11,
        category: QUESTION_CATEGORIES.RESPONSABILITE,
        question: "Que faut-il pour qu'un service d'ambulances soit agréé pour l'Aide Médicale Urgente ?",
        answers: [
            "Personnel qualifié et véhicules conformes",
            "Uniquement du matériel médical",
            "Seulement l'autorisation communale"
        ],
        correctAnswer: 0,
        explanation: "L'agrément nécessite du personnel qualifié (S-A) et des véhicules conformes aux normes AMU."
    },
    {
        id: 12,
        category: QUESTION_CATEGORIES.RESPONSABILITE,
        question: "Que faut-il pour être chauffeur d'ambulances ?",
        answers: [
            "Permis B uniquement",
            "Être secouriste-ambulancier, titulaire d'un permis de conduire et d'une attestation d'aptitude à la conduite",
            "Permis D obligatoire"
        ],
        correctAnswer: 1,
        explanation: "Selon l'AR du 4 juillet 2024 fixant les normes d'agrément des services ambulanciers AMU, le service doit disposer de suffisamment de secouristes-ambulanciers titulaires d'un permis de conduire et de l'attestation d'aptitude à la conduite. Le conducteur est l'un des deux S-A de l'équipage.",
        source: "https://etaamb.openjustice.be/fr/arrete-royal-du-04-juillet-2024_n2024007113.html"
    },
    {
        id: 13,
        category: QUESTION_CATEGORIES.RESPONSABILITE,
        question: "Qui se trouve, légalement, à bord d'une ambulance 112 (anciennement « 100 ») ?",
        answers: [
            "Un chauffeur et un S-A",
            "Deux S-A minimum",
            "Un chauffeur, un S-A et un médecin"
        ],
        correctAnswer: 1,
        explanation: "L'AR du 4 juillet 2024 définit l'équipage complet comme au minimum deux praticiens ayant la qualification de secouriste-ambulancier, et le départ doit se faire avec un équipage complet. Le conducteur est l'un de ces deux S-A.",
        source: "https://etaamb.openjustice.be/fr/arrete-royal-du-04-juillet-2024_n2024007113.html"
    },
    {
        id: 14,
        category: QUESTION_CATEGORIES.RESPONSABILITE,
        question: "Qui se trouve, légalement, à bord d'un SMUR (Service Mobile d'Urgence) ?",
        answers: [
            "Un médecin et un infirmier",
            "Deux S-A et un médecin",
            "Un médecin, un infirmier et un chauffeur"
        ],
        correctAnswer: 0,
        explanation: "Un SMUR comprend obligatoirement un médecin urgentiste et un infirmier spécialisé."
    },
    {
        id: 15,
        category: QUESTION_CATEGORIES.RESPONSABILITE,
        question: "En quelle année la première législation concernant l'Aide Médicale Urgente est-elle apparue ?",
        answers: [
            "1964",
            "1975",
            "1985"
        ],
        correctAnswer: 0,
        explanation: "La première législation belge sur l'AMU est la loi du 8 juillet 1964 relative à l'aide médicale urgente, entrée en vigueur le 1er juillet 1965. Elle reste aujourd'hui la base légale de l'AMU.",
        source: "https://www.ejustice.just.fgov.be/eli/loi/1964/07/08/1964070807/justel"
    },
    {
        id: 16,
        category: QUESTION_CATEGORIES.RESPONSABILITE,
        question: "Quel est le numéro d'appel d'urgence européen ?",
        answers: [
            "100",
            "112",
            "911"
        ],
        correctAnswer: 1,
        explanation: "Le 112 est le numéro d'urgence européen unique."
    },
    {
        id: 17,
        category: QUESTION_CATEGORIES.RESPONSABILITE,
        question: "Lors d'une intervention demandée par le 112, qui décide en finalité de l'hôpital d'admission d'une victime ?",
        answers: [
            "Le Secouriste-Ambulancier",
            "Le préposé du centre 112",
            "Le patient lui-même"
        ],
        correctAnswer: 1,
        explanation: "Selon la loi du 8 juillet 1964 (art. 5 et 6) et l'AR du 4 juillet 2024, l'ambulance transporte le patient vers l'hôpital indiqué par le préposé du système d'appel unifié (112), en principe le plus proche avec un service d'urgences (calculé en temps d'intervention). Si un SMUR est présent, son médecin peut demander l'hôpital le plus adéquat, que le préposé désigne alors.",
        source: "https://www.ejustice.just.fgov.be/eli/loi/1964/07/08/1964070807/justel"
    },
    {
        id: 18,
        category: QUESTION_CATEGORIES.RESPONSABILITE,
        question: "Sous quelle tutelle politique le Préposé du 112 agit-il ?",
        answers: [
            "Ministère de l'Intérieur",
            "Ministère de la Santé",
            "Gouvernement provincial"
        ],
        correctAnswer: 0,
        explanation: "Le Préposé du 112 dépend également du Ministère de l'Intérieur."
    },
    {
        id: 19,
        category: QUESTION_CATEGORIES.RESPONSABILITE,
        question: "Que faut-il pour que la responsabilité pénale d'un Secouriste-Ambulancier puisse être engagée ?",
        answers: [
            "Une intention de nuire",
            "Une négligence grave",
            "N'importe quelle faute"
        ],
        correctAnswer: 1,
        explanation: "Depuis l'entrée en vigueur du nouveau Code pénal belge (2026), les atteintes involontaires à l'intégrité physique et l'homicide involontaire exigent une faute lourde, c'est-à-dire un défaut grave de prévoyance ou de précaution (art. 7). Une simple imprudence légère peut engager la responsabilité civile, mais plus la responsabilité pénale. Sous l'ancien Code pénal (art. 418-420), la faute la plus légère suffisait.",
        source: "https://leodium-avocats.be/responsabilite-medicale-ce-qui-change-au-penal/"
    },
    {
        id: 20,
        category: QUESTION_CATEGORIES.RESPONSABILITE,
        question: "Qui sont les praticiens de l'art de guérir ?",
        answers: [
            "Le médecin uniquement",
            "Médecin, dentiste, pharmacien",
            "Tous les professionnels de santé"
        ],
        correctAnswer: 1,
        explanation: "Les praticiens de l'art de guérir sont les médecins, les dentistes et les pharmaciens (art médical et art pharmaceutique, loi coordonnée du 10 mai 2015). Les autres professions (infirmiers, kinésithérapeutes, sages-femmes, secouristes-ambulanciers, professions paramédicales…) sont des professions des soins de santé distinctes.",
        source: "https://www.ejustice.just.fgov.be/img_l/pdf/2015/05/10/2015A24141_F.pdf"
    },
    {
        id: 21,
        category: QUESTION_CATEGORIES.HYGIENE,
        question: "Que faut-il pour un lavage hygiénique des mains ?",
        answers: [
            "Eau froide et savon pendant 15 secondes",
            "Eau, savon doux et friction de toutes les faces des mains, 40 à 60 secondes au total, puis séchage avec un essuie à usage unique",
            "Uniquement solution hydroalcoolique"
        ],
        correctAnswer: 1,
        explanation: "Selon le Conseil Supérieur de la Santé (avis 9344) et l'OMS, le lavage des mains à l'eau et au savon doux dure 40 à 60 secondes au total (mouillage, friction de toutes les faces, rinçage, séchage avec un essuie à usage unique). Pendant les soins, il est réservé aux mains visiblement souillées. Dans les autres cas, la référence est la friction hydroalcoolique (20-30 s).",
        source: "https://www.chba.be/images/site/Hygiene/Css_9344_avis_hygiene_des_mains2018.pdf"
    },
    {
        id: 23,
        category: QUESTION_CATEGORIES.HYGIENE,
        question: "Faut-il nettoyer le matériel qui doit être désinfecté ?",
        answers: [
            "Non, la désinfection suffit",
            "Oui, le nettoyage précède toujours la désinfection",
            "Seulement si très sale"
        ],
        correctAnswer: 1,
        explanation: "Le nettoyage est obligatoire avant toute désinfection pour être efficace."
    },
    {
        id: 24,
        category: QUESTION_CATEGORIES.HYGIENE,
        question: "Que permet la désinfection des mains ?",
        answers: [
            "Éliminer toutes les bactéries (stérilisation des mains)",
            "Réduire la flore microbienne transitoire",
            "Nettoyer des mains visiblement souillées de sang"
        ],
        correctAnswer: 1,
        explanation: "La friction hydroalcoolique réduit fortement la flore transitoire, mais n'élimine pas tous les micro-organismes. Pendant les soins, c'est la technique de référence (CSS 9344) et elle remplace le lavage si les mains ne sont pas visiblement souillées. Elle est inefficace sur des mains souillées : il faut alors d'abord laver à l'eau et au savon, sécher, puis désinfecter.",
        source: "https://www.chba.be/images/site/Hygiene/Css_9344_avis_hygiene_des_mains2018.pdf"
    },
    {
        id: 25,
        category: QUESTION_CATEGORIES.HYGIENE,
        question: "Pour quelles raisons le S-A doit-il porter des gants disposables ?",
        answers: [
            "Protection contre les infections",
            "Confort des mains",
            "Obligation légale"
        ],
        correctAnswer: 0,
        explanation: "Les gants protègent contre les infections et contaminations biologiques."
    },
    {
        id: 26,
        category: QUESTION_CATEGORIES.HYGIENE,
        question: "Quels types de précautions faut-il prendre en cas de maladie contagieuse par voies aériennes (tuberculose, varicelle) ou goutelettes (grippe, méningite) ?",
        answers: [
            "Masque chirurgical uniquement",
            "Masque FFP2 et protection oculaire",
            "Gants et surblouse"
        ],
        correctAnswer: 1,
        explanation: "Précautions « gouttelettes » (grippe, méningite à méningocoque) : masque chirurgical, protection oculaire si risque de projection. Précautions « air » (tuberculose, varicelle, rougeole) : masque FFP2 bien ajusté. En pratique préhospitalière, devant une suspicion de maladie respiratoire contagieuse, le FFP2 avec protection oculaire couvre les deux situations.",
        source: "https://www.cdc.gov/infection-control/hcp/isolation-precautions/index.html"
    },
    {
        id: 27,
        category: QUESTION_CATEGORIES.HYGIENE,
        question: "Quels types de patient nécessitent un isolement protecteur ?",
        answers: [
            "Patients immunodéprimés",
            "Patients infectieux",
            "Patients psychiatriques"
        ],
        correctAnswer: 0,
        explanation: "L'isolement protecteur concerne les patients immunodéprimés à protéger des infections."
    },
    {
        id: 28,
        category: QUESTION_CATEGORIES.HYGIENE,
        question: "Que doit faire le S-A en cas d'accident d'exposition au sang ?",
        answers: [
            "Faire saigner la plaie en la pressant, puis terminer la garde",
            "Consulter un médecin dans les 7 jours",
            "Laver à l'eau et au savon, désinfecter, puis déclarer l'accident et consulter un médecin en urgence"
        ],
        correctAnswer: 2,
        explanation: "En cas d'AES : ne pas faire saigner. Laver soigneusement à l'eau et au savon, puis désinfecter (alcool 70° ou antiseptique) ; pour les muqueuses, rincer abondamment. Ensuite, consulter en urgence (une éventuelle prophylaxie VIH doit débuter idéalement dans les premières heures, au plus tard dans les 72 h) et déclarer l'accident du travail.",
        source: "https://www.cbip.be/fr/articles/2026?folia=2025&matches=preventie%7Cpreventieve%7Cprescrire"
    },
    {
        id: 29,
        category: QUESTION_CATEGORIES.HYGIENE,
        question: "Quelle est la procédure d'entretien quotidien des ambulances ?",
        answers: [
            "Nettoyage + désinfection complète",
            "Aspiration uniquement",
            "Désinfection des surfaces de contact"
        ],
        correctAnswer: 0,
        explanation: "L'entretien quotidien comprend nettoyage complet et désinfection de l'ambulance."
    },
    {
        id: 30,
        category: QUESTION_CATEGORIES.HYGIENE,
        question: "Où le S-A doit-il éliminer les déchets de classe B2 ?",
        answers: [
            "Poubelle normale",
            "Récipient spécifique « déchets de classe B2 » (rigide, étanche, à usage unique)",
            "Incinération directe par le S-A"
        ],
        correctAnswer: 1,
        explanation: "Les déchets de classe B2 (déchets de soins à risque infectieux, objets piquants/tranchants, sang…) sont placés dans des récipients spécifiques rigides, étanches, à usage unique, étiquetés « DÉCHETS DE CLASSE B2 » (UN 3291). Ils sont ensuite collectés par un opérateur agréé pour être incinérés.",
        source: "https://wallex.wallonie.be/files/pdfs/11/8870_Arr%C3%AAt%C3%A9_du_Gouvernement_wallon_relatif_aux_d%C3%A9chets_d'activit%C3%A9s_hospitali%C3%A8res_et_de_soins_de_sant%C3%A9_08-04-2020-.pdf"
    },
    {
        id: 33,
        category: QUESTION_CATEGORIES.ANATOMIE,
        question: "Quelles sont les caractéristiques du tissu osseux ?",
        answers: [
            "Rigide et non vascularisé",
            "Rigide, vascularisé et vivant",
            "Souple et élastique"
        ],
        correctAnswer: 1,
        explanation: "L'os est un tissu rigide, richement vascularisé et vivant en constant remaniement."
    },
    {
        id: 34,
        category: QUESTION_CATEGORIES.ANATOMIE,
        question: "Quels sont les organes responsables de l'assimilation (résorption) des aliments ?",
        answers: [
            "Estomac et foie",
            "Intestin grêle principalement",
            "Côlon et rectum"
        ],
        correctAnswer: 1,
        explanation: "L'intestin grêle est le principal organe d'absorption des nutriments."
    },
    {
        id: 35,
        category: QUESTION_CATEGORIES.ANATOMIE,
        question: "Quel est le trajet digestif des aliments ?",
        answers: [
            "Bouche → œsophage → estomac → intestin grêle → côlon",
            "Bouche → estomac → foie → intestin grêle",
            "Œsophage → estomac → côlon → intestin grêle"
        ],
        correctAnswer: 0,
        explanation: "Trajet normal : bouche, œsophage, estomac, intestin grêle, côlon."
    },
    {
        id: 36,
        category: QUESTION_CATEGORIES.ANATOMIE,
        question: "Quel est l'organe abdominal qui n'intervient pas dans la digestion ?",
        answers: [
            "Le foie",
            "La rate",
            "Le pancréas"
        ],
        correctAnswer: 1,
        explanation: "La rate a un rôle immunitaire et hématologique, pas digestif."
    },
    {
        id: 40,
        category: QUESTION_CATEGORIES.ANATOMIE,
        question: "Quelle est la position anatomique de référence ?",
        answers: [
            "Debout, bras le long du corps, paumes tournées vers les cuisses",
            "Debout, face à l'observateur, bras le long du corps, paumes tournées vers l'avant",
            "Couché sur le dos"
        ],
        correctAnswer: 1,
        explanation: "Position anatomique de référence : sujet debout, face à l'observateur, regard horizontal, membres supérieurs le long du corps, paumes tournées vers l'avant (pouces vers l'extérieur), pieds joints.",
        source: "https://fr.wikipedia.org/wiki/Position_anatomique"
    },
    {
        id: 41,
        category: QUESTION_CATEGORIES.CONSCIENCE,
        question: "Que faut-il faire pour évaluer complètement la conscience d'une victime apparemment inanimée ?",
        answers: [
            "Parler fort et secouer",
            "Stimulus verbal puis douloureux progressif",
            "Stimulus douloureux immédiat"
        ],
        correctAnswer: 1,
        explanation: "Évaluation progressive : stimulus verbal d'abord, puis douloureux si pas de réponse."
    },
    {
        id: 46,
        category: QUESTION_CATEGORIES.CONSCIENCE,
        question: "Que risque une victime inconsciente ?",
        answers: [
            "Inhalation et hypoxie",
            "Déshydratation",
            "Hypothermie"
        ],
        correctAnswer: 0,
        explanation: "Risque principal : inhalation (vomissements, langue) et hypoxie."
    },
    {
        id: 47,
        category: QUESTION_CATEGORIES.CONSCIENCE,
        question: "Que faut-il faire après avoir fait la première approche d'une victime inconsciente ?",
        answers: [
            "Mettre en PLS immédiatement",
            "Libérer les voies aériennes",
            "Prendre les constantes"
        ],
        correctAnswer: 1,
        explanation: "Après l'approche, libérer d'abord les voies aériennes."
    },
    {
        id: 49,
        category: QUESTION_CATEGORIES.CONSCIENCE,
        question: "Que faut-il faire si une victime inconsciente est porteuse d'une prothèse dentaire ?",
        answers: [
            "La laisser en place si elle tient bien",
            "L'enlever systématiquement",
            "La repositionner"
        ],
        correctAnswer: 0,
        explanation: "Si la prothèse tient bien, la laisser ; sinon l'enlever si elle risque de tomber."
    },
    {
        id: 50,
        category: QUESTION_CATEGORIES.CONSCIENCE,
        question: "Que faut-il faire face à une victime en crise convulsive ?",
        answers: [
            "Maintenir fermement la victime",
            "Protéger des traumatismes et libérer l'espace",
            "Mettre un objet dans la bouche"
        ],
        correctAnswer: 1,
        explanation: "Protéger la victime des traumatismes, libérer l'espace, ne rien mettre dans la bouche."
    },
    {
        id: 51,
        category: QUESTION_CATEGORIES.CONSCIENCE,
        question: "Que signifie AVC ?",
        answers: [
            "Accident Vasculaire Cérébral",
            "Arrêt Vasculaire Cardiaque",
            "Accident Veineux Central"
        ],
        correctAnswer: 0,
        explanation: "AVC = Accident Vasculaire Cérébral."
    },
    {
        id: 52,
        category: QUESTION_CATEGORIES.CONSCIENCE,
        question: "Comment appelle-t-on des pupilles serrées en 'tête d'épingle' ?",
        answers: [
            "Mydriase",
            "Myosis",
            "Anisocorie"
        ],
        correctAnswer: 1,
        explanation: "Le myosis désigne des pupilles très petites (en 'tête d'épingle')."
    },
    {
        id: 53,
        category: QUESTION_CATEGORIES.CONSCIENCE,
        question: "Comment appelle-t-on des pupilles dilatées comme des 'soucoupes' ?",
        answers: [
            "Mydriase",
            "Myosis",
            "Anisocorie"
        ],
        correctAnswer: 0,
        explanation: "La mydriase désigne des pupilles très dilatées."
    },
    {
        id: 54,
        category: QUESTION_CATEGORIES.RESPIRATION,
        question: "Quels sont les muscles qui participent activement à une respiration normale ?",
        answers: [
            "Diaphragme uniquement",
            "Diaphragme et muscles intercostaux",
            "Muscles accessoires du cou"
        ],
        correctAnswer: 1,
        explanation: "Respiration normale : diaphragme (principal) + muscles intercostaux."
    },
    {
        id: 55,
        category: QUESTION_CATEGORIES.RESPIRATION,
        question: "Quels muscles supplémentaires (non sollicités au repos) sont recrutés lors d'un tirage inspiratoire ?",
        answers: [
            "Le diaphragme",
            "Les muscles accessoires du cou et des épaules (sterno-cléido-mastoïdiens, scalènes)",
            "Les muscles des membres inférieurs"
        ],
        correctAnswer: 1,
        explanation: "Le diaphragme et les intercostaux travaillent déjà au repos. En cas de tirage inspiratoire, on voit en plus se contracter les muscles accessoires du cou et des épaules (creusement sus-claviculaire et intercostal). Lors d'une expiration forcée, les abdominaux peuvent aussi être recrutés.",
        source: "https://www.kenhub.com/fr/library/anatomie/anatomie-de-la-respiration"
    },
    {
        id: 56,
        category: QUESTION_CATEGORIES.RESPIRATION,
        question: "Quel est l'organe qui assure la fermeture des voies respiratoires durant la déglutition ?",
        answers: [
            "L'épiglotte",
            "Le larynx",
            "Le pharynx"
        ],
        correctAnswer: 0,
        explanation: "L'épiglotte ferme l'entrée du larynx pendant la déglutition."
    },
    {
        id: 58,
        category: QUESTION_CATEGORIES.RESPIRATION,
        question: "Quel est normalement le pourcentage de monoxyde de carbone (CO) présent dans l'air expiré ?",
        answers: [
            "Pratiquement 0 % (seulement des traces de quelques ppm)",
            "1-2 %",
            "5 %"
        ],
        correctAnswer: 0,
        explanation: "L'air expiré ne contient normalement que des traces de monoxyde de carbone (environ 1 à 6 ppm chez un non-fumeur, soit moins de 0,001 %), issues de la dégradation de l'hémoglobine. Chez le fumeur ou après une intoxication, ce taux augmente nettement. À ne pas confondre avec le CO2, qui représente environ 4 à 5 % de l'air expiré.",
        source: "https://pmc.ncbi.nlm.nih.gov/articles/PMC1742317/"
    },
    {
        id: 60,
        category: QUESTION_CATEGORIES.RESPIRATION,
        question: "Comment qualifiera-t-on une fréquence respiratoire de 30 par minute chez un adulte au repos ?",
        answers: [
            "Normale",
            "Bradypnée",
            "Tachypnée"
        ],
        correctAnswer: 2,
        explanation: "30/min chez l'adulte = tachypnée (normal : 12-20/min)."
    },
    {
        id: 61,
        category: QUESTION_CATEGORIES.RESPIRATION,
        question: "Combien de temps faut-il vérifier la respiration (VES) chez un adulte inconscient ?",
        answers: [
            "5 secondes maximum",
            "10 secondes maximum",
            "15 secondes maximum"
        ],
        correctAnswer: 1,
        explanation: "La vérification VES ne doit pas dépasser 10 secondes."
    },
    {
        id: 62,
        category: QUESTION_CATEGORIES.MATERIEL,
        question: "Que signifie le signal d'alerte émis par un pulse-oxymètre ?",
        answers: [
            "Une saturation passée sous le seuil d'alarme réglé",
            "Un problème de signal ou de capteur (capteur mal placé, mouvements, extrémités froides, vernis)",
            "Une fréquence cardiaque hors des limites d'alarme réglées"
        ],
        correctAnswer: 4,
        explanation: "L'alarme d'un oxymètre de pouls peut signaler une désaturation sous le seuil réglé, une fréquence cardiaque trop basse ou trop haute, ou un problème technique (mauvais signal, capteur déplacé, mouvements, mauvaise perfusion, vernis). Il faut toujours vérifier l'état clinique de la victime avant d'incriminer l'appareil.",
        source: "https://www.brit-thoracic.org.uk/document-library/guidelines/emergency-oxygen/bts-guideline-for-oxygen-use-in-adults-in-healthcare-and-emergency-settings/"
    },
    {
        id: 63,
        category: QUESTION_CATEGORIES.MATERIEL,
        question: "Quel est le débit d'oxygène maximum à administrer par des lunettes ?",
        answers: [
            "2-4 L/min",
            "6 L/min",
            "15 L/min"
        ],
        correctAnswer: 1,
        explanation: "Débit maximum avec lunettes nasales : 6 L/min."
    },
    {
        id: 64,
        category: QUESTION_CATEGORIES.MATERIEL,
        question: "Quel est le débit d'oxygène à administrer avec un masque 'haute concentration' adulte ?",
        answers: [
            "6-10 L/min",
            "10-15 L/min",
            "15-20 L/min"
        ],
        correctAnswer: 1,
        explanation: "Masque haute concentration : 10-15 L/min pour maintenir le ballon réservoir gonflé."
    },
    {
        id: 66,
        category: QUESTION_CATEGORIES.MATERIEL,
        question: "A quoi sert un mano-détendeur sur une bouteille d'O2 ?",
        answers: [
            "Réduire la pression et mesurer le contenu",
            "Augmenter le débit",
            "Réchauffer l'oxygène"
        ],
        correctAnswer: 0,
        explanation: "Le mano-détendeur réduit la pression et indique le contenu de la bouteille."
    },
    {
        id: 67,
        category: QUESTION_CATEGORIES.MATERIEL,
        question: "Combien de litres d'oxygène, une bouteille de 5 litres contient-elle, lorsque le manomètre affiche 150 bars ?",
        answers: [
            "150 litres",
            "750 litres",
            "1000 litres"
        ],
        correctAnswer: 1,
        explanation: "5 L × 150 bars = 750 litres d'oxygène disponible."
    },
    {
        id: 68,
        category: QUESTION_CATEGORIES.MATERIEL,
        question: "Quels sont les informations nécessaires pour calculer l'autonomie d'une bouteille d'oxygène ?",
        answers: [
            "Volume et pression uniquement",
            "Pression, volume et débit d'utilisation",
            "Débit uniquement"
        ],
        correctAnswer: 1,
        explanation: "Autonomie = (Volume × Pression) / Débit d'utilisation."
    },
    {
        id: 69,
        category: QUESTION_CATEGORIES.MATERIEL,
        question: "Que ne peut-on jamais utiliser pour la maintenance d'une bouteille d'oxygène ?",
        answers: [
            "Eau savonneuse",
            "Corps gras (huile, graisse)",
            "Chiffon sec"
        ],
        correctAnswer: 1,
        explanation: "Jamais de corps gras avec l'oxygène : risque d'explosion."
    },
    {
        id: 70,
        category: QUESTION_CATEGORIES.MATERIEL,
        question: "Pour ventiler une victime avec un ballon autoremplisseur muni d'un réservoir, sur quel débit faut-il régler la bouteille d'oxygène ?",
        answers: [
            "5-8 L/min",
            "15 L/min (réservoir gonflé)",
            "25-30 L/min"
        ],
        correctAnswer: 1,
        explanation: "L'ERC 2025 recommande d'administrer pendant la RCP la plus haute concentration d'oxygène possible. Avec un ballon muni d'un réservoir, on règle environ 15 L/min pour garder le réservoir gonflé. Après le retour d'une circulation spontanée, on adapte le débit pour viser une SpO2 de 94-98 %.",
        source: "https://www.erc.edu/media/vedoa2ga/gl2025-05-als-e.pdf"
    },
    {
        id: 72,
        category: QUESTION_CATEGORIES.CIRCULATION,
        question: "Quel est le parcours effectué par le sang dans la grande circulation ?",
        answers: [
            "Cœur gauche → organes → cœur droit",
            "Cœur droit → poumons → cœur gauche",
            "Cœur → reins → foie"
        ],
        correctAnswer: 0,
        explanation: "Grande circulation : ventricule gauche → artères → organes → veines → oreillette droite."
    },
    {
        id: 73,
        category: QUESTION_CATEGORIES.CIRCULATION,
        question: "Quel est le parcours effectué par le sang dans la petite circulation ?",
        answers: [
            "Cœur gauche → organes → cœur droit",
            "Cœur droit → poumons → cœur gauche",
            "Cœur → cerveau → cœur"
        ],
        correctAnswer: 1,
        explanation: "Petite circulation : ventricule droit → artères pulmonaires → poumons → veines pulmonaires → oreillette gauche."
    },
    {
        id: 74,
        category: QUESTION_CATEGORIES.CIRCULATION,
        question: "Quel est le transporteur de l'oxygène ?",
        answers: [
            "Les plaquettes",
            "L'hémoglobine",
            "Le plasma"
        ],
        correctAnswer: 1,
        explanation: "L'hémoglobine contenue dans les globules rouges transporte l'oxygène."
    },
    {
        id: 75,
        category: QUESTION_CATEGORIES.CIRCULATION,
        question: "Dans quelle position faut-il installer une victime bien consciente, présentant une douleur thoracique ?",
        answers: [
            "Position allongée",
            "Position demi-assise",
            "Position latérale"
        ],
        correctAnswer: 1,
        explanation: "Position demi-assise pour faciliter la respiration et réduire le travail cardiaque."
    },
    {
        id: 76,
        category: QUESTION_CATEGORIES.PEDIATRIE,
        question: "Quel âge ont les jeunes enfants ?",
        answers: [
            "1 à 8 ans",
            "1 à 12 ans",
            "2 à 10 ans"
        ],
        correctAnswer: 0,
        explanation: "Dans la classification du cours, le « jeune enfant » a de 1 à 8 ans. Attention : les recommandations ERC 2025 distinguent seulement le nourrisson (moins d'1 an) et l'enfant (d'1 an à la puberté).",
        source: "https://www.erc.edu/media/ad5dtph1/gl2025-01-exec-e.pdf"
    },
    {
        id: 77,
        category: QUESTION_CATEGORIES.PEDIATRIE,
        question: "Quel est le rythme cardiaque moyen d'un bébé ?",
        answers: [
            "80-100/min",
            "100-160/min",
            "160-200/min"
        ],
        correctAnswer: 1,
        explanation: "Fréquence cardiaque normale du bébé : 100-160 battements/minute."
    },
    {
        id: 80,
        category: QUESTION_CATEGORIES.PEDIATRIE,
        question: "Chez le nouveau-né, la tête représente environ quelle proportion de la taille (longueur) du corps ?",
        answers: [
            "1/6",
            "1/4",
            "1/3"
        ],
        correctAnswer: 1,
        explanation: "À la naissance, la tête représente environ 1/4 de la longueur du corps, contre environ 1/7 à 1/8 chez l'adulte. Cette tête volumineuse et lourde, sur une nuque faible, explique pourquoi on place un petit coussin sous les épaules pour garder les voies aériennes du nourrisson en position neutre.",
        source: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3400202/"
    },
    {
        id: 81,
        category: QUESTION_CATEGORIES.OBSTETRIQUE,
        question: "Lorsque l'accouchement devient imminent pendant le transport, comment installe-t-on la parturiente sur le brancard (ambulance à l'arrêt) ?",
        answers: [
            "En position assise",
            "En position couchée",
            "Tête aux pieds sur le brancard"
        ],
        correctAnswer: 2,
        explanation: "Pendant le transport, on installe la parturiente de préférence en décubitus latéral gauche (jamais à plat dos, car l'utérus comprime la veine cave). Si l'accouchement devient imminent, on arrête l'ambulance et on l'installe « tête aux pieds » (tête vers l'arrière de la cellule) pour pouvoir réaliser les gestes de l'accouchement.",
        source: "https://www.guide-regulation-medicale.fr/index.php?action=FrontDetailView&module=Fiche&record=824"
    },
    {
        id: 84,
        category: QUESTION_CATEGORIES.TRAUMATOLOGIE,
        question: "Lorsqu'un réalignement d'une fracture déplacée d'un os long est indiqué (immobilisation impossible ou pouls distal absent), comment le Secouriste-Ambulancier doit-il procéder ?",
        answers: [
            "Traction axiale douce et progressive",
            "Manipulation énergique",
            "Ne jamais réaligner"
        ],
        correctAnswer: 0,
        explanation: "Par principe, on immobilise une fracture dans la position trouvée (ERC). Un réalignement n'est fait que par un intervenant formé, si l'angulation empêche l'immobilisation ou le transport, ou si la vascularisation distale est compromise. Il se fait par une traction axiale douce et progressive, en contrôlant le pouls, la motricité et la sensibilité avant et après. Jamais sur une articulation, et on arrête en cas de résistance ou de douleur majeure.",
        source: "https://www.resuscitationjournal.com/article/S0300-9572(21)00066-6/fulltext"
    },
    {
        id: 85,
        category: QUESTION_CATEGORIES.TRAUMATOLOGIE,
        question: "Comment est défini un volet thoracique ?",
        answers: [
            "Fracture d'une côte",
            "Fractures multiples de côtes adjacentes",
            "Pneumothorax bilatéral"
        ],
        correctAnswer: 1,
        explanation: "Volet thoracique : fractures multiples de côtes adjacentes créant un segment mobile."
    },
    {
        id: 86,
        category: QUESTION_CATEGORIES.TRAUMATOLOGIE,
        question: "Que risque d'entraîner un hémo-pneumothorax ?",
        answers: [
            "Détresse respiratoire et circulatoire",
            "Infection pulmonaire",
            "Arrêt cardiaque immédiat"
        ],
        correctAnswer: 0,
        explanation: "Hémo-pneumothorax : risque de détresse respiratoire et circulatoire."
    },
    {
        id: 87,
        category: QUESTION_CATEGORIES.TRAUMATOLOGIE,
        question: "Que faut-il faire avec un corps étranger pénétrant le thorax d'une victime ?",
        answers: [
            "L'extraire immédiatement",
            "Le laisser en place et l'immobiliser",
            "L'enfoncer davantage"
        ],
        correctAnswer: 1,
        explanation: "Corps étranger pénétrant : laisser en place et immobiliser pour éviter les lésions."
    },
    {
        id: 88,
        category: QUESTION_CATEGORIES.TRANSPORT,
        question: "Lorsque l'ambulance arrive la première sur les lieux d'un accident de roulage, où doit-elle se placer?",
        answers: [
            "Au plus près des victimes",
            "En amont de l'accident, tous feux allumés",
            "En aval de l'accident"
        ],
        correctAnswer: 1,
        explanation: "Se placer en amont (avant l'accident) avec signalisation pour protéger la zone."
    },
    {
        id: 89,
        category: QUESTION_CATEGORIES.TRANSPORT,
        question: "Que faut-il réaliser dès l'arrivée sur les lieux d'un accident ?",
        answers: [
            "Soigner immédiatement",
            "Sécuriser la zone d'intervention",
            "Compter les victimes"
        ],
        correctAnswer: 1,
        explanation: "Priorité absolue : sécuriser la zone avant toute intervention."
    },
    {
        id: 90,
        category: QUESTION_CATEGORIES.CARTOGRAPHIE,
        question: "Sur une carte à l'échelle 1/100.000, que représente 1 cm ?",
        answers: [
            "100 mètres",
            "1 kilomètre",
            "10 kilomètres"
        ],
        correctAnswer: 1,
        explanation: "Échelle 1/100.000 : 1 cm sur la carte = 1 kilomètre sur le terrain."
    },
    {
        id: 91,
        category: QUESTION_CATEGORIES.DEFIBRILLATION,
        question: "Selon l'ERC 2025, à partir de quel âge approximatif (ou poids) utilise-t-on le DEA en mode adulte standard plutôt qu'en mode pédiatrique ?",
        answers: [
            "1 an",
            "8 ans",
            "12 ans"
        ],
        correctAnswer: 1,
        explanation: "ERC 2025 : mode pédiatrique (si disponible) chez tous les nourrissons et enfants de moins de 25 kg (environ 8 ans) ; au-delà, mode adulte standard. Si le DEA n'a pas de mode enfant, l'utiliser tel quel en mode adulte : un DEA peut être utilisé à tout âge.",
        source: "https://www.erc.edu/media/03xnpjmj/gl2025-09-pls-e.pdf"
    },
    {
        id: 92,
        category: QUESTION_CATEGORIES.DEFIBRILLATION,
        question: "Lors de la procédure d'utilisation d'un DEA, par quelle manœuvre est-il préférable de commencer ?",
        answers: [
            "Placer les électrodes",
            "Vérifier l'absence de pouls",
            "Dégager et sécher le thorax"
        ],
        correctAnswer: 2,
        explanation: "D'abord dégager et sécher le thorax avant de placer les électrodes."
    },
    {
        id: 93,
        category: QUESTION_CATEGORIES.DEFIBRILLATION,
        question: "Que faut-il faire lorsqu'une circulation est restaurée après une défibrillation ?",
        answers: [
            "Arrêter toute intervention",
            "Continuer la surveillance et ventilation si nécessaire",
            "Défibriller à nouveau"
        ],
        correctAnswer: 1,
        explanation: "Circulation restaurée : surveillance continue et ventilation si nécessaire."
    },
    {
        id: 94,
        category: QUESTION_CATEGORIES.DEFIBRILLATION,
        question: "Dans quel(s) cas un DEA ne doit-il pas être appliqué chez une victime en arrêt cardiaque ?",
        answers: [
            "Victime mouillée",
            "Présence d'un pacemaker",
            "Surface métallique"
        ],
        correctAnswer: 3,
        explanation: "Aucune de ces situations n'empêche la défibrillation. Victime mouillée (noyade) : sécher le thorax puis poser les électrodes (ERC 2025). Pacemaker/défibrillateur implanté : placer l'électrode à distance du boîtier. Surface métallique ou sol mouillé : pas de contre-indication, ne pas toucher la victime pendant l'analyse et le choc.",
        source: "https://www.resuscitationjournal.com/article/S0300-9572%2825%2900264-3/fulltext"
    },
    {
        id: 95,
        category: QUESTION_CATEGORIES.URGENCES,
        question: "Qu'est-ce qu'un embryon ?",
        answers: [
            "Fœtus de plus de 8 semaines",
            "Produit de conception jusqu'à 8 semaines",
            "Nouveau-né prématuré"
        ],
        correctAnswer: 1,
        explanation: "Embryon : produit de conception de la fécondation jusqu'à 8 semaines."
    },
    {
        id: 96,
        category: QUESTION_CATEGORIES.URGENCES,
        question: "Qu'est-ce qu'un fœtus ?",
        answers: [
            "Embryon de moins de 8 semaines",
            "Produit de conception après 8 semaines",
            "Nouveau-né viable"
        ],
        correctAnswer: 1,
        explanation: "Fœtus : produit de conception après 8 semaines de grossesse."
    },
    {
        id: 97,
        category: QUESTION_CATEGORIES.URGENCES,
        question: "Que signifie anisocorie ?",
        answers: [
            "Pupilles de taille différente",
            "Pupilles dilatées",
            "Pupilles rétrécies"
        ],
        correctAnswer: 0,
        explanation: "Anisocorie : inégalité pupillaire (pupilles de taille différente)."
    },
    {
        id: 98,
        category: QUESTION_CATEGORIES.BRULURES,
        question: "Quel est le seuil de sécurité thermique pour les cellules ?",
        answers: [
            "37°C",
            "40°C",
            "45°C"
        ],
        correctAnswer: 2,
        explanation: "Au-delà de 45°C, les cellules commencent à être détruites."
    },
    {
        id: 99,
        category: QUESTION_CATEGORIES.BRULURES,
        question: "Que faut-il faire pour un membre gelé ?",
        answers: [
            "Réchauffement rapide à l'eau très chaude (> 45 °C)",
            "Protection, réchauffement passif sans frotter et transport",
            "Massage énergique ou frottement avec de la neige"
        ],
        correctAnswer: 1,
        explanation: "Gelure en préhospitalier : retirer bagues et vêtements serrés, ne jamais frotter ni masser, protéger du regel, réchauffer passivement et transporter. Le réchauffement actif se fait dans de l'eau tiède à 37-39 °C (pas chaude) pendant environ 30 min, seulement si tout risque de regel est exclu (WMS 2024).",
        source: "https://wms.org/magazine/magazine/1494/Frostbite-Summary-2024/default.aspx"
    },
    {
        id: 101,
        category: QUESTION_CATEGORIES.REANIMATION,
        question: "Face à laquelle de ces victimes en arrêt cardio-respiratoire ne débute-t-on pas la réanimation cardio-pulmonaire ?",
        answers: [
            "Personne de 85ans en arrêt cardiaque",
            "Pendu retrouvé dans un bois",
            "Motard accidenté décapité"
        ],
        correctAnswer: 2,
        explanation: "La décapitation est un signe de mort évidente qui contre-indique la réanimation. L'âge seul n'est pas une contre-indication."
    },
    {
        id: 102,
        category: QUESTION_CATEGORIES.HYGIENE,
        question: "Par quoi faut-il commencer le nettoyage du matériel d'intervention utilisé?",
        answers: [
            "Le plus propre",
            "Le plus sale",
            "Cela n'a pas d'importance"
        ],
        correctAnswer: 0,
        explanation: "Il faut toujours commencer par le plus propre pour éviter la contamination croisée."
    },
    {
        id: 103,
        category: QUESTION_CATEGORIES.HYGIENE,
        question: "Dans quel(s) cas le secouriste-ambulancier doit-il retirer/changer les gants?",
        answers: [
            "Quand il doit prendre en charge plusieurs victimes",
            "Quand il puise dans le matériel propre et que les gants sont souillés",
            "Quand les gants sont endommagés"
        ],
        correctAnswer: 4,
        explanation: "Toutes ces situations nécessitent un changement de gants pour maintenir l'hygiène."
    },
    {
        id: 104,
        category: QUESTION_CATEGORIES.ANATOMIE,
        question: "Où est situé le centre de commande autonome de la respiration?",
        answers: [
            "Au niveau du cortex cérébral",
            "Au niveau du cervelet",
            "Au niveau du tronc cérébral"
        ],
        correctAnswer: 2,
        explanation: "Le centre respiratoire autonome se trouve dans le tronc cérébral (bulbe rachidien et pont). Le cortex ne commande que la respiration volontaire, et le cervelet coordonne les mouvements.",
        source: "https://www.ncbi.nlm.nih.gov/books/NBK538311/"
    },
    {
        id: 105,
        category: QUESTION_CATEGORIES.ANATOMIE,
        question: "Par quel organe est sécrété la bile?",
        answers: [
            "La vésicule biliaire",
            "Le pancréas",
            "Le foie"
        ],
        correctAnswer: 2,
        explanation: "La bile est sécrétée par le foie et stockée dans la vésicule biliaire."
    },
    {
        id: 106,
        category: QUESTION_CATEGORIES.ANATOMIE,
        question: "Que comprend le système nerveux central?",
        answers: [
            "La moelle épinière",
            "Le tronc cérébral",
            "Le cerveau"
        ],
        correctAnswer: 4,
        explanation: "Le système nerveux central comprend le cerveau, le tronc cérébral et la moelle épinière."
    },
    {
        id: 107,
        category: QUESTION_CATEGORIES.ANATOMIE,
        question: "Parmi ces propositions quels sont les organes pleins?",
        answers: [
            "Estomac, vessie, rate, intestins, duodénum",
            "Foie, rate, reins, pancréas",
            "Vésicule biliaire, foie, rate, pancréas"
        ],
        correctAnswer: 1,
        explanation: "Les organes pleins sont le foie, la rate, les reins et le pancréas. Les autres sont des organes creux."
    },
    {
        id: 108,
        category: QUESTION_CATEGORIES.ANATOMIE,
        question: "Quel(s) est (sont) le(s) rôle(s) de la peau?",
        answers: [
            "Protection",
            "Régulation de la température",
            "Sensoriel"
        ],
        correctAnswer: 4,
        explanation: "La peau assure la protection, la thermorégulation et la fonction sensorielle."
    },
    {
        id: 109,
        category: QUESTION_CATEGORIES.CIRCULATION,
        question: "Quel(s) paramètre(s) concernant le C fait (font) partie du bilan initial?",
        answers: [
            "La pression artérielle",
            "Le temps de recoloration",
            "La fréquence cardiaque mesurée sur 15 secondes multipliée par 4"
        ],
        correctAnswer: 4,
        explanation: "Tous ces paramètres font partie de l'évaluation circulatoire initiale."
    },
    {
        id: 110,
        category: QUESTION_CATEGORIES.MATERIEL,
        question: "Qu'indique le pulse-oxymètre?",
        answers: [
            "La quantité d'oxygène contenue dans le sang",
            "La quantité de dioxyde de carbone contenue dans le sang",
            "La proportion d'hémoglobine saturée"
        ],
        correctAnswer: 2,
        explanation: "Le pulse-oxymètre mesure la saturation en oxygène (SpO2), soit la proportion d'hémoglobine saturée."
    },
    {
        id: 111,
        category: QUESTION_CATEGORIES.CIRCULATION,
        question: "Que permet le système circulatoire?",
        answers: [
            "Le transport d'éléments divers",
            "Le contrôle de la régulation de l'organisme",
            "La protection de l'organisme"
        ],
        correctAnswer: 4,
        explanation: "Le système circulatoire assure le transport, la régulation et participe à la protection de l'organisme."
    },
    {
        id: 112,
        category: QUESTION_CATEGORIES.RESPIRATION,
        question: "Quel est l'organe qui assure la fermeture des voies respiratoires dans la déglutition?",
        answers: [
            "Le larynx",
            "L'épiglotte",
            "Le pharynx"
        ],
        correctAnswer: 1,
        explanation: "L'épiglotte ferme l'entrée du larynx pendant la déglutition pour éviter les fausses routes."
    },
    {
        id: 113,
        category: QUESTION_CATEGORIES.ANATOMIE,
        question: "Quel est l'ordre d'apparition de ces 3 sphincters dans le tube digestif?",
        answers: [
            "Le pylore, le cardia et le sphincter anal",
            "Le cardia, le pylore et le sphincter anal",
            "Le pylore, le sphincter anal et le cardia"
        ],
        correctAnswer: 1,
        explanation: "Ordre anatomique : cardia (entrée estomac), pylore (sortie estomac), sphincter anal (sortie tube digestif)."
    },
    {
        id: 115,
        category: QUESTION_CATEGORIES.CIRCULATION,
        question: "Quelle(s) caractéristique(s) permet(tent) de distinguer une veine d'une artère?",
        answers: [
            "La veine arrive au cœur",
            "La veine possède des valvules",
            "La paroi de la veine est plus fine"
        ],
        correctAnswer: 4,
        explanation: "Les veines ramènent le sang au cœur, ont des valvules et une paroi plus fine que les artères."
    },
    {
        id: 116,
        category: QUESTION_CATEGORIES.MATERIEL,
        question: "Quels sont les éléments non modifiables de la manutention?",
        answers: [
            "Le poids de la charge et la force du secouriste-ambulancier",
            "La distance entre la charge et le secouriste-ambulancier",
            "L'environnement"
        ],
        correctAnswer: 0,
        explanation: "Le poids de la charge et la force physique du S-A sont des éléments non modifiables."
    },
    {
        id: 117,
        category: QUESTION_CATEGORIES.ANATOMIE,
        question: "Quels sont les organes chargés de l'épuration de l'organisme?",
        answers: [
            "Le poumon, le rein, le foie",
            "Le foie, le poumon, la vésicule",
            "Le rein, le foie, le pancréas"
        ],
        correctAnswer: 0,
        explanation: "Les poumons (CO2), les reins (urée) et le foie (toxines) assurent l'épuration."
    },
    {
        id: 118,
        category: QUESTION_CATEGORIES.RESPONSABILITE,
        question: "Selon la loi coordonnée du 10 mai 2015, qui est praticien de l'art médical (art de guérir) ?",
        answers: [
            "Le secouriste-ambulancier",
            "L'infirmier",
            "Le médecin"
        ],
        correctAnswer: 2,
        explanation: "L'art médical est réservé au porteur du diplôme de docteur en médecine (art. 3). L'infirmier exerce l'art infirmier (art. 45). Le secouriste-ambulancier est une profession de soins de santé enregistrée auprès du SPF Santé publique (art. 65-66), qui assiste le médecin ou l'infirmier.",
        source: "https://www.ejustice.just.fgov.be/eli/loi/2015/05/10/2015A24141/justel"
    },
    {
        id: 122,
        category: QUESTION_CATEGORIES.RESPONSABILITE,
        question: "Lors d'une intervention 112 où un SMUR est présent auprès du patient, qui décide en finalité de l'hôpital d'admission ?",
        answers: [
            "La victime",
            "Le préposé 112",
            "Le médecin"
        ],
        correctAnswer: 2,
        explanation: "En principe, le préposé 112 désigne l'hôpital le plus proche disposant d'une fonction de soins urgents spécialisés, calculé selon le délai d'intervention. Quand un SMUR intervient, son médecin peut désigner l'hôpital le plus adéquat selon l'état du patient (art. 4bis et 6 de la loi du 8 juillet 1964). La Belgique n'a pas de « médecin régulateur » de type SAMU.",
        source: "https://www.ejustice.just.fgov.be/eli/loi/1964/07/08/1964070807/justel"
    },
    {
        id: 123,
        category: QUESTION_CATEGORIES.CONSCIENCE,
        question: "Comment appelle-t-on des pupilles asymétriques?",
        answers: [
            "Myosis",
            "Mydriase",
            "Anisocorie"
        ],
        correctAnswer: 2,
        explanation: "L'anisocorie désigne des pupilles de taille différente (asymétriques)."
    },
    {
        id: 124,
        category: QUESTION_CATEGORIES.CONSCIENCE,
        question: "Quel est le risque le plus fréquent pour une personne inconsciente?",
        answers: [
            "L'encombrement des voies respiratoires",
            "L'arrêt respiratoire",
            "L'arrêt cardiaque"
        ],
        correctAnswer: 0,
        explanation: "Le principal risque chez l'inconscient est l'obstruction des voies aériennes."
    },
    {
        id: 125,
        category: QUESTION_CATEGORIES.MATERIEL,
        question: "Chez quel patient le secouriste-ambulancier doit-il systématiquement placer l'oxygène 'O2' Haute-Concentration 'HC'?",
        answers: [
            "Une altération sévère de la conscience",
            "Une hyperthermie au-delà de 40°C",
            "Une aphasie"
        ],
        correctAnswer: 0,
        explanation: "En cas d'altération sévère de la conscience, l'O2 haute concentration est indiqué d'emblée selon les protocoles S-A, puis ajusté selon la SpO2 (cible 94-98 %, 88-92 % chez le BPCO hypercapnique connu) quand une mesure fiable est disponible. Une hyperthermie ou une aphasie isolées ne justifient pas d'O2 systématique.",
        source: "https://thorax.bmj.com/content/72/Suppl_1/ii1"
    },
    {
        id: 126,
        category: QUESTION_CATEGORIES.CONSCIENCE,
        question: "Que faut-il faire après avoir fait la première approche d'une victime inconsciente qui respire?",
        answers: [
            "Lui administrer de l'oxygène",
            "Maintenir les voies respiratoires dégagées",
            "Demander un renfort médicalisé"
        ],
        correctAnswer: 4,
        explanation: "Toutes ces actions sont importantes : maintenir les voies aériennes, administrer l'oxygène et demander des renforts."
    },
    {
        id: 127,
        category: QUESTION_CATEGORIES.CONSCIENCE,
        question: "Quel est le principal avantage de la PLS?",
        answers: [
            "Faciliter l'examen de la victime",
            "Maintenir les voies respiratoires dégagées",
            "Faciliter la reprise de la conscience"
        ],
        correctAnswer: 1,
        explanation: "Le principal avantage de la PLS est de maintenir les voies respiratoires libres."
    },
    {
        id: 128,
        category: QUESTION_CATEGORIES.CONSCIENCE,
        question: "Qu'est ce qui peut causer une crise convulsive?",
        answers: [
            "Une maladie du système nerveux",
            "Une hyperthermie sévère",
            "Une hypoglycémie sévère"
        ],
        correctAnswer: 4,
        explanation: "Toutes ces causes peuvent déclencher des convulsions."
    },
    {
        id: 130,
        category: QUESTION_CATEGORIES.ANATOMIE,
        question: "Que réalise le système nerveux périphérique?",
        answers: [
            "Il transmet les informations entre le système nerveux central et le reste du corps",
            "Il analyse et interprète les sensations",
            "Il est protégé par la boîte crânienne et le canal rachidien"
        ],
        correctAnswer: 0,
        explanation: "Le SNP (nerfs crâniens et rachidiens, ganglions) conduit les informations sensitives vers le SNC et les ordres moteurs et autonomes vers les organes. L'analyse et l'intégration se font dans le SNC (encéphale et moelle), qui est seul protégé par le crâne et la colonne vertébrale.",
        source: "https://www.ncbi.nlm.nih.gov/books/NBK542179/"
    },
    {
        id: 131,
        category: QUESTION_CATEGORIES.CONSCIENCE,
        question: "Lors de l'évaluation du niveau de conscience d'une victime sur l'échelle de GLASGOW, quel côté faut-il prendre en compte?",
        answers: [
            "Le côté où la réponse est la meilleure",
            "Le côté où la réponse est la moins bonne",
            "Les deux côtés sont toujours équivalents"
        ],
        correctAnswer: 0,
        explanation: "On prend toujours la meilleure réponse obtenue pour l'échelle de Glasgow."
    },
    {
        id: 132,
        category: QUESTION_CATEGORIES.CONSCIENCE,
        question: "A quoi faut-il être attentif lorsque l'on stimule une victime?",
        answers: [
            "A l'ouverture de ses yeux",
            "A ses réponses verbales",
            "A ses mouvements"
        ],
        correctAnswer: 4,
        explanation: "Il faut observer tous ces éléments : ouverture des yeux, réponses verbales et mouvements."
    },
    {
        id: 133,
        category: QUESTION_CATEGORIES.ANATOMIE,
        question: "Quelle est la partie du corps que l'on divise en quatre quadrants?",
        answers: [
            "Le cerveau",
            "Le thorax",
            "Les membres"
        ],
        correctAnswer: 3,
        explanation: "L'abdomen est divisé en quatre quadrants pour l'examen clinique."
    },
    {
        id: 134,
        category: QUESTION_CATEGORIES.CIRCULATION,
        question: "Quelles sont les caractéristiques des artères?",
        answers: [
            "Ce sont des vaisseaux qui quittent le cœur",
            "Elles subissent une pression élevée",
            "Elles ont une paroi épaisse et musculeuse"
        ],
        correctAnswer: 4,
        explanation: "Toutes ces caractéristiques définissent les artères."
    },
    {
        id: 135,
        category: QUESTION_CATEGORIES.CIRCULATION,
        question: "Quelles sont les conséquences du choc vagal?",
        answers: [
            "Une diminution de la FC, une diminution de l'irrigation du cerveau et une perte de connaissance",
            "Une augmentation de la FC, une augmentation de la pression intracrânienne et des céphalées",
            "Une diminution de la FC, une dyspnée et un essoufflement"
        ],
        correctAnswer: 0,
        explanation: "Le choc vagal provoque bradycardie, hypotension, diminution de l'irrigation cérébrale et syncope."
    },
    {
        id: 136,
        category: QUESTION_CATEGORIES.ANATOMIE,
        question: "Quelles sont les différentes cavités du corps humain?",
        answers: [
            "Cérébrale, spinale, thoracique, abdominale",
            "Cérébrale, trachéale, spinale, abdominale",
            "Trachéale, abdominale, thoracique, spinale"
        ],
        correctAnswer: 0,
        explanation: "Les principales cavités sont : crânienne, rachidienne (spinale), thoracique et abdominale."
    },
    {
        id: 137,
        category: QUESTION_CATEGORIES.ANATOMIE,
        question: "Quels organes ont un impact sur l'équilibre?",
        answers: [
            "L'oreille interne, les yeux, le cervelet, une partie profonde du cerveau",
            "L'oreille moyenne, les yeux, l'hypophyse, une partie profonde du cerveau",
            "L'oreille externe, les yeux, le cervelet, le tronc cérébral"
        ],
        correctAnswer: 0,
        explanation: "L'équilibre dépend de l'oreille interne, de la vision, du cervelet et des noyaux vestibulaires du cerveau."
    },
    {
        id: 138,
        category: QUESTION_CATEGORIES.RESPIRATION,
        question: "Quel(s) paramètre(s) concernant le B fait(font) partie du bilan initial?",
        answers: [
            "La saturation en oxygène",
            "La fréquence respiratoire exprimée par minute",
            "L'évaluation du travail respiratoire (tirage, utilisation des muscles accessoires)"
        ],
        correctAnswer: 4,
        explanation: "Le bilan du B comprend la fréquence, le rythme et l'amplitude respiratoires, le travail respiratoire (tirage, muscles accessoires) et la SpO2. Le temps de recoloration capillaire relève du C (circulation).",
        source: "https://www.provincedeliege.be/sites/default/files/media/15577/Fiche%20Memo%2001%20WEB%20Algorithme%20g%C3%A9n%C3%A9ral%20de%20Prise%20En%20Charge.pdf"
    },
    {
        id: 139,
        category: QUESTION_CATEGORIES.ANATOMIE,
        question: "Quels sont les caractéristiques du cervelet?",
        answers: [
            "Il participe à l'équilibre",
            "Il est sensible au taux d'alcoolémie",
            "Il coordonne les mouvements volontaires"
        ],
        correctAnswer: 4,
        explanation: "Le cervelet gère l'équilibre, la coordination des mouvements et est sensible à l'alcool."
    },
    {
        id: 140,
        category: QUESTION_CATEGORIES.ANATOMIE,
        question: "Quels sont les organes pleins de la cavité abdominale?",
        answers: [
            "La rate, le foie, le pancréas et les reins",
            "La rate, le foie, le duodénum, le pancréas et les reins",
            "Le sigmoïde, le foie, le pancréas et les reins"
        ],
        correctAnswer: 0,
        explanation: "Les organes pleins abdominaux sont : rate, foie, pancréas et reins."
    },
    {
        id: 141,
        category: QUESTION_CATEGORIES.RESPIRATION,
        question: "Quand un patient est-il considéré comme à risque hypercapnique?",
        answers: [
            "Quand il a de l'oxygène à domicile",
            "Quand on lui a reconnu une invalidité",
            "S'il prend un traitement pulmonaire quotidien"
        ],
        correctAnswer: 0,
        explanation: "Un patient avec oxygène à domicile est généralement en insuffisance respiratoire chronique et à risque hypercapnique."
    },
    {
        id: 142,
        category: QUESTION_CATEGORIES.HYGIENE,
        question: "Quels sont les risques principaux rencontrés lors des techniques d'injection, perfusion et intubation?",
        answers: [
            "Les risques de contamination infectieuse de la victime",
            "Les risques de contamination de l'équipe soignante",
            "Les risques de lésions traumatiques"
        ],
        correctAnswer: 4,
        explanation: "Tous ces risques sont présents : contamination de la victime, de l'équipe et risques traumatiques."
    },
    {
        id: 143,
        category: QUESTION_CATEGORIES.RESPIRATION,
        question: "Dans quelle position doit être placée une personne en détresse respiratoire, ouvrant les yeux lorsqu'on lui parle?",
        answers: [
            "Semi-assise",
            "Couchée",
            "Latérale de sécurité"
        ],
        correctAnswer: 0,
        explanation: "Position semi-assise pour faciliter la ventilation chez un patient conscient en détresse respiratoire."
    },
    {
        id: 144,
        category: QUESTION_CATEGORIES.RESPIRATION,
        question: "Quelle est la saturation cible pour un patient sans risque hypercapnique?",
        answers: [
            "Entre 94% et 100%",
            "Entre 94% et 98%",
            "Entre 88% et 96%"
        ],
        correctAnswer: 1,
        explanation: "Saturation cible normale : 94-98% pour éviter l'hyperoxie."
    },
    {
        id: 145,
        category: QUESTION_CATEGORIES.RESPIRATION,
        question: "Face à une victime consciente en obstruction respiratoire, quand faut-il appliquer la technique de désobstruction?",
        answers: [
            "Lorsque la victime est silencieuse",
            "Lorsque la victime perd connaissance",
            "Lorsque la victime tousse bruyamment"
        ],
        correctAnswer: 0,
        explanation: "Si la victime ne peut plus tousser ni parler (silencieuse), l'obstruction est complète et nécessite une désobstruction."
    },
    {
        id: 146,
        category: QUESTION_CATEGORIES.RESPIRATION,
        question: "Quel est le volume d'air déplacé lors de la respiration normale d'un adulte au repos?",
        answers: [
            "+/- 500 ml",
            "+/- 1000 ml",
            "+/- 1500 ml"
        ],
        correctAnswer: 0,
        explanation: "Le volume courant normal chez l'adulte au repos est d'environ 500 ml."
    },
    {
        id: 147,
        category: QUESTION_CATEGORIES.TRAUMATOLOGIE,
        question: "Quelles sont les lésions internes les plus hémorragiques au niveau de l'abdomen?",
        answers: [
            "Le foie, la rate, les gros vaisseaux (aorte, veine cave)",
            "L'estomac, les intestins, la vessie",
            "Les ovaires, l'appendice, la vésicule biliaire"
        ],
        correctAnswer: 0,
        explanation: "Les lésions abdominales les plus hémorragiques touchent les organes pleins très vascularisés (foie, rate) et les gros vaisseaux (aorte, veine cave). Les organes creux (estomac, intestins, vessie) exposent surtout au risque de péritonite.",
        source: "https://securitecivile.be/sites/default/files/formation_secouriste_ambulancier.pdf"
    },
    {
        id: 148,
        category: QUESTION_CATEGORIES.TRAUMATOLOGIE,
        question: "Qu'est ce qu'une lésion sévère?",
        answers: [
            "Un saignement incontrôlable",
            "Un patient incarcéré",
            "Une plaie pénétrante du cou"
        ],
        correctAnswer: 4,
        explanation: "Toutes ces situations constituent des lésions sévères nécessitant une prise en charge urgente."
    },
    {
        id: 149,
        category: QUESTION_CATEGORIES.TRAUMATOLOGIE,
        question: "Quel est l'intérêt du pansement occlusif?",
        answers: [
            "Éviter la contamination",
            "Empêcher que la victime ne voie ses plaies",
            "Contenir l'écoulement du sang"
        ],
        correctAnswer: 0,
        explanation: "Le pansement occlusif (ex. sur une éviscération ou une brûlure) protège la plaie de la contamination. Attention : sur une plaie thoracique ouverte, l'ERC 2025 recommande de NE PAS appliquer de pansement occlusif (risque de pneumothorax sous tension). On laisse la plaie à l'air libre, ou on pose un pansement non occlusif ou à valve si l'on est formé. Pour contenir un saignement, on utilise un pansement compressif ou une compression directe.",
        source: "https://www.erc.edu/media/i2vllpae/gl2025-12-faid-e.pdf"
    },
    {
        id: 150,
        category: QUESTION_CATEGORIES.CIRCULATION,
        question: "Qu'est ce qu'une angine de poitrine (angor)?",
        answers: [
            "Une diminution de la circulation coronaire entraînant une souffrance cellulaire",
            "Un arrêt de la circulation et une mort cellulaire",
            "Une infection bactérienne atteignant le muscle cardiaque"
        ],
        correctAnswer: 0,
        explanation: "L'angine de poitrine est due à une diminution temporaire de la circulation coronaire causant une souffrance cellulaire réversible."
    },
    {
        id: 151,
        category: QUESTION_CATEGORIES.OBSTETRIQUE,
        question: "Lors de l'accouchement, quelle est l'épaule qu'il faut dégager en premier lieu?",
        answers: [
            "Peu importe",
            "L'épaule inférieure",
            "L'épaule supérieure"
        ],
        correctAnswer: 2,
        explanation: "Il faut dégager d'abord l'épaule supérieure (antérieure) puis l'épaule inférieure (postérieure)."
    },
    {
        id: 152,
        category: QUESTION_CATEGORIES.PEDIATRIE,
        question: "Lors du contrôle de la circulation chez un bébé, quel pouls faut-il palper?",
        answers: [
            "Le pouls carotidien",
            "Le pouls pédieux",
            "Le pouls radial"
        ],
        correctAnswer: 3,
        explanation: "Chez le bébé, il faut palper le pouls brachial, plus facilement perceptible que les autres."
    },
    {
        id: 153,
        category: QUESTION_CATEGORIES.OBSTETRIQUE,
        question: "Pour une mère, quelle est la partie la plus dangereuse de l'accouchement?",
        answers: [
            "Le travail",
            "L'expulsion",
            "La délivrance"
        ],
        correctAnswer: 2,
        explanation: "La délivrance est la plus dangereuse car risque d'hémorragie massive lors du décollement placentaire."
    },
    {
        id: 154,
        category: QUESTION_CATEGORIES.CONSCIENCE,
        question: "Que signifie le Pa de l'EPaDoNo?",
        answers: [
            "Le patient présente n'importe quelle réaction quand on l'appelle",
            "Le patient est capable de parler quand on le stimule",
            "Le patient doit ouvrir les yeux quand on l'appelle"
        ],
        correctAnswer: 0,
        explanation: "EPADONO : É = Éveil (patient spontanément éveillé), PA = PArole (la victime réagit quand on lui parle ou l'appelle), DO = DOuleur (réagit uniquement à un stimulus douloureux), NO = NOn réactif. C'est une forme simplifiée de l'échelle de Glasgow (équivalent de l'AVPU).",
        source: "https://civieleveiligheid.be/sites/default/files/b01-10-cours-b.pdf"
    },
    {
        id: 155,
        category: QUESTION_CATEGORIES.TRAUMATOLOGIE,
        question: "Sur une plaie qui nécessitera une prise en charge chirurgicale, que peut-on mettre?",
        answers: [
            "Du NaCl 0,9% stérile",
            "Du liquide physiologique stérile",
            "Des compresses stériles"
        ],
        correctAnswer: 4,
        explanation: "Toutes ces solutions sont acceptables : sérum physiologique (NaCl 0,9%) et compresses stériles."
    },
    {
        id: 156,
        category: QUESTION_CATEGORIES.OBSTETRIQUE,
        question: "Lors d'un accouchement inopiné, en présence de circulaire(s) autour du cou de l'enfant, que faut-il faire dans un premier temps?",
        answers: [
            "Couper le cordon de suite",
            "Tenter de faire glisser le(s) circulaire(s) sur la tête",
            "Tenter de retarder l'accouchement"
        ],
        correctAnswer: 1,
        explanation: "Il faut d'abord tenter de faire glisser délicatement le cordon par-dessus la tête du bébé."
    },
    {
        id: 157,
        category: QUESTION_CATEGORIES.OBSTETRIQUE,
        question: "Que faut-il faire lors d'une procidence ombilicale?",
        answers: [
            "Demander à la mère de ne pas pousser, lui administrer de l'oxygène, la placer en position déclive (Trendelenburg) et se rendre rapidement aux urgences",
            "Prévoir le matériel pour un accouchement inopiné et attendre des renforts médicaux",
            "Interroger la parturiente sur ses antécédents obstétricaux"
        ],
        correctAnswer: 0,
        explanation: "Procidence ombilicale = urgence absolue : position Trendelenburg, oxygène, transport urgent."
    },
    {
        id: 158,
        category: QUESTION_CATEGORIES.OBSTETRIQUE,
        question: "Que faut-il faire après une crise convulsive survenant en fin de grossesse?",
        answers: [
            "Conseiller à la patiente d'appeler son gynécologue",
            "Garder la patiente au calme et demander immédiatement un SMUR",
            "Conduire d'emblée la patiente vers un service d'urgences"
        ],
        correctAnswer: 1,
        explanation: "Convulsions en fin de grossesse = éclampsie : repos, calme et SMUR immédiat."
    },
    {
        id: 159,
        category: QUESTION_CATEGORIES.OBSTETRIQUE,
        question: "Dans quelle position transporte-t-on, sur un brancard, une patiente enceinte du 3ème trimestre?",
        answers: [
            "En position latérale gauche",
            "En position latérale droite",
            "Ça dépend de son état de conscience"
        ],
        correctAnswer: 0,
        explanation: "Position latérale gauche pour éviter la compression de la veine cave inférieure par l'utérus."
    },
    {
        id: 160,
        category: QUESTION_CATEGORIES.PEDIATRIE,
        question: "Lors du transfert d'un enfant vers l'hôpital, quel conseil faut-il donner au papa qui va se rendre à l'hôpital avec sa voiture?",
        answers: [
            "Suivre l'ambulance en faisant fonctionner ses quatre clignotants",
            "Suivre l'ambulance en allumant ses phares",
            "Indiquer l'adresse de l'hôpital et lui dire de s'y rendre calmement"
        ],
        correctAnswer: 2,
        explanation: "Pour la sécurité, donner l'adresse et conseiller de conduire calmement, ne pas suivre l'ambulance."
    },
    {
        id: 161,
        category: QUESTION_CATEGORIES.HYGIENE,
        question: "Que dois-je impérativement faire si je transporte un travailleur, que les experts en radioprotection présents me signalent IRRADIÉ?",
        answers: [
            "L'emballer dans une couverture de survie (ALU)",
            "Porter une tenue fermée d'ambulancier et des gants",
            "Éviter de boire, fumer ou manger avant d'avoir été contrôlé"
        ],
        correctAnswer: 3,
        explanation: "Une victime irradiée n'irradie pas plus qu'un brûlé ne brûle : l'irradiation cesse dès que la personne est soustraite à la source, et la victime n'est pas radioactive. Aucune de ces mesures n'est donc imposée par l'irradiation : on applique les précautions standard et l'urgence médicale prime. Ces mesures (emballage, tenue fermée, ne pas boire, manger ou fumer avant contrôle) s'appliquent en revanche à une victime CONTAMINÉE (particules radioactives sur la peau ou les vêtements, ou dans l'organisme).",
        source: "https://recherche-expertise.asnr.fr/sites/default/files/2023-03/risques%20rayonnements%20ionisants%20situation%20accidentelle.pdf"
    },
    {
        id: 162,
        category: QUESTION_CATEGORIES.TRAUMATOLOGIE,
        question: "Quels sont les principaux risques des lésions ostéo-articulaires fermées?",
        answers: [
            "Les pertes sanguines",
            "Les lésions vasculaires et nerveuses",
            "Les séquelles fonctionnelles"
        ],
        correctAnswer: 4,
        explanation: "Tous ces risques sont présents : hémorragie, lésions vasculo-nerveuses et séquelles."
    },
    {
        id: 163,
        category: QUESTION_CATEGORIES.BRULURES,
        question: "Quelles sont les brûlures qui doivent être considérées comme graves?",
        answers: [
            "Les brûlures chimiques",
            "Les brûlures électriques",
            "Les brûlures de la face"
        ],
        correctAnswer: 4,
        explanation: "Toutes ces brûlures sont graves : chimiques, électriques et faciales."
    },
    {
        id: 164,
        category: QUESTION_CATEGORIES.BRULURES,
        question: "Quels sont les risques principaux pour une victime brûlée au 2ème et 3ème degré aux 2 membres inférieurs?",
        answers: [
            "Des risques d'infections",
            "Des risques d'hypovolémie",
            "Des risques d'hypothermie"
        ],
        correctAnswer: 4,
        explanation: "Brûlures étendues : risques d'infection, d'hypovolémie et d'hypothermie."
    },
    {
        id: 165,
        category: QUESTION_CATEGORIES.URGENCES,
        question: "Que faut-il faire pour dégager une victime pendue?",
        answers: [
            "Défaire le nœud du cou",
            "Défaire le nœud du point d'attache",
            "Défaire les nœuds des mains si elles sont liées dans le dos"
        ],
        correctAnswer: 1,
        explanation: "Défaire le nœud du point d'attache en soutenant la victime pour éviter la chute."
    },
    {
        id: 166,
        category: QUESTION_CATEGORIES.MATERIEL,
        question: "Parmi les patients suivants, lesquels bénéficieront d'oxygène HC?",
        answers: [
            "Une victime inconsciente",
            "Une victime polypnéique qui répond à la parole",
            "Une victime dont la saturation d'oxygène ne remonte pas malgré le titrage d'oxygène"
        ],
        correctAnswer: 4,
        explanation: "Toutes ces situations nécessitent de l'oxygène haute concentration."
    },
    {
        id: 168,
        category: QUESTION_CATEGORIES.TRAUMATOLOGIE,
        question: "Quels sont les risques de lésions cutanées?",
        answers: [
            "La perte de sang",
            "Les lésions internes d'un organe",
            "L'infection par souillure"
        ],
        correctAnswer: 4,
        explanation: "Les lésions cutanées exposent à tous ces risques : hémorragie, lésions profondes et infection."
    },
    {
        id: 169,
        category: QUESTION_CATEGORIES.PEDIATRIE,
        question: "Quelle est la fréquence respiratoire normale du jeune enfant?",
        answers: [
            "Entre 20 et 40 respirations/minute environ",
            "Entre 10 et 15 respirations/minute",
            "Entre 60 et 80 respirations/minute"
        ],
        correctAnswer: 0,
        explanation: "Selon l'ERC 2025 (valeurs normales approximatives), la FR du jeune enfant se situe environ entre 20 et 40/min (1 an : 20-50, 2 ans : 18-40, 5 ans : 17-30). 10-15/min correspond à un adulte, 60-80/min est franchement tachypnéique.",
        source: "https://www.erc.edu/media/03xnpjmj/gl2025-09-pls-e.pdf"
    },
    {
        id: 170,
        category: QUESTION_CATEGORIES.PEDIATRIE,
        question: "Une perte de sang équivalente à 1 bol (200ml) représente quelle proportion de la masse sanguine d'un enfant de 1an (10kg)?",
        answers: [
            "35%",
            "25%",
            "15%"
        ],
        correctAnswer: 1,
        explanation: "Chez un enfant de 10kg : masse sanguine ≈ 800ml, donc 200ml = 25% (très important !)."
    },
    {
        id: 171,
        category: QUESTION_CATEGORIES.PEDIATRIE,
        question: "Quels sont les éléments à observer pour l'évaluation d'un nouveau-né?",
        answers: [
            "Le tonus et la respiration",
            "La respiration et les cris",
            "La respiration et la couleur"
        ],
        correctAnswer: 0,
        explanation: "Selon l'ERC 2025, l'évaluation initiale du nouveau-né porte sur la respiration, la fréquence cardiaque et le tonus musculaire. La couleur est un mauvais indicateur de l'oxygénation (le nouveau-né sain est cyanosé à la naissance) et ne doit plus servir à l'évaluer. L'absence de cris peut traduire une apnée, mais les cris ne sont pas un critère d'évaluation en soi.",
        source: "https://www.erc.edu/media/rgrn0faa/gl2025-08-nls-e.pdf"
    },
    {
        id: 172,
        category: QUESTION_CATEGORIES.RESPIRATION,
        question: "Une détresse respiratoire à l'expiration résulte d'une affection située à quel niveau?",
        answers: [
            "Voies respiratoires hautes",
            "Voies respiratoires basses",
            "Voies respiratoires hautes et basses"
        ],
        correctAnswer: 1,
        explanation: "Détresse expiratoire = obstruction des voies respiratoires basses (bronches, alvéoles)."
    },
    {
        id: 173,
        category: QUESTION_CATEGORIES.MATERIEL,
        question: "Quel débit d'oxygène faut-il administrer avec un masque pédiatrique?",
        answers: [
            "1-3 L/min",
            "6-8 L/min",
            "10-15 L/min"
        ],
        correctAnswer: 1,
        explanation: "Masque pédiatrique : 6-8 L/min d'oxygène adapté à la taille de l'enfant."
    },
    {
        id: 174,
        category: QUESTION_CATEGORIES.PEDIATRIE,
        question: "Jusqu'à quel âge un enfant risque-t-il des convulsions hyperthermiques?",
        answers: [
            "5 ans",
            "8 ans",
            "10 ans"
        ],
        correctAnswer: 0,
        explanation: "Convulsions hyperthermiques : risque jusqu'à 5 ans environ."
    },
    {
        id: 175,
        category: QUESTION_CATEGORIES.PEDIATRIE,
        question: "Que faut-il faire avec un enfant lors de convulsions hyperthermiques?",
        answers: [
            "Le refroidir rapidement",
            "Le découvrir et le surveiller",
            "Lui donner un bain froid"
        ],
        correctAnswer: 1,
        explanation: "Convulsions hyperthermiques : découvrir l'enfant, refroidissement progressif et surveillance."
    },
    {
        id: 176,
        category: QUESTION_CATEGORIES.REANIMATION,
        question: "Selon les recommandations ERC 2025, quelle est la profondeur de compression thoracique recommandée chez l'adulte ?",
        answers: [
            "2 à 3 cm",
            "3 à 4 cm",
            "Au moins 7 cm"
        ],
        correctAnswer: 3,
        explanation: "Aucune proposition n'est correcte. L'ERC 2025 recommande une profondeur d'au moins 5 cm sans dépasser 6 cm, à une fréquence de 100 à 120/min, avec un relâchement complet du thorax entre chaque compression.",
        source: "https://www.erc.edu/media/wrhj5sye/gl2025-04-bls-e.pdf"
    },
    {
        id: 177,
        category: QUESTION_CATEGORIES.REANIMATION,
        question: "Pourquoi la présence d'une rigidité cadavérique évidente impose-t-elle de débuter immédiatement une réanimation cardio-pulmonaire ?",
        answers: [
            "Parce qu'elle signe un arrêt cardiaque très récent",
            "Parce qu'elle indique une hypothermie profonde réversible",
            "Parce que la défibrillation est alors plus efficace"
        ],
        correctAnswer: 5,
        explanation: "La prémisse est fausse : la rigidité cadavérique est un signe de mort certaine. Selon l'ERC, la RCP n'est pas débutée en présence de signes évidents et irréversibles de décès (rigidité, lividités, lésions incompatibles avec la vie). La question est donc absurde.",
        source: "https://www.erc.edu/media/ad5dtph1/gl2025-01-exec-e.pdf"
    },
    {
        id: 178,
        category: QUESTION_CATEGORIES.RESPONSABILITE,
        question: "Selon l'AR du 4 juillet 2024 fixant les normes d'agrément des services ambulanciers AMU, quel est le temps de départ maximal d'une ambulance 112 assurant une garde sous toit ?",
        answers: [
            "3 minutes",
            "10 minutes",
            "15 minutes"
        ],
        correctAnswer: 0,
        explanation: "L'AR du 4 juillet 2024 impose que les secours se rendent sur place le plus rapidement possible, avec un temps de départ de 3 minutes au maximum, en garde sous toit et avec un équipage complet (au moins deux S-A). Par dérogation (dispense de garde sous toit), ce délai peut être porté à 6 minutes.",
        source: "https://etaamb.openjustice.be/fr/arrete-royal-du-04-juillet-2024_n2024007113.html"
    },
    {
        id: 179,
        category: QUESTION_CATEGORIES.MATERIEL,
        question: "Chez un adulte en détresse respiratoire grave (SpO2 < 85 %), sans risque d'hypercapnie, quel débit initial faut-il régler pour un masque à réservoir (haute concentration) ?",
        answers: [
            "2 L/min",
            "4 L/min",
            "6 L/min"
        ],
        correctAnswer: 3,
        explanation: "Aucune proposition n'est correcte. Le masque à réservoir s'utilise à 15 L/min pour que le réservoir reste gonflé ; à bas débit, la victime réinhale son CO2. Les débits de 2 à 6 L/min correspondent aux lunettes nasales.",
        source: "https://www.brit-thoracic.org.uk/document-library/guidelines/emergency-oxygen/bts-guideline-for-oxygen-use-in-adults-in-healthcare-and-emergency-settings/"
    },
    {
        id: 180,
        category: QUESTION_CATEGORIES.CIRCULATION,
        question: "Dans quel ventricule du cœur se trouvent les alvéoles pulmonaires où se font les échanges gazeux ?",
        answers: [
            "Le ventricule gauche",
            "Le ventricule droit",
            "Les deux ventricules"
        ],
        correctAnswer: 5,
        explanation: "Question absurde : les alvéoles pulmonaires se trouvent dans les poumons, pas dans le cœur. Le ventricule droit envoie le sang vers les poumons par les artères pulmonaires, et le sang oxygéné revient à l'oreillette gauche par les veines pulmonaires.",
        source: "https://www.kenhub.com/fr/library/anatomie/anatomie-de-la-respiration"
    },
    {
        id: 181,
        category: QUESTION_CATEGORIES.OBSTETRIQUE,
        question: "En l'absence d'accouchement imminent, dans quelle position transporte-t-on de préférence une parturiente en fin de grossesse ?",
        answers: [
            "En décubitus dorsal strict (à plat dos)",
            "En décubitus latéral gauche",
            "En décubitus ventral"
        ],
        correctAnswer: 1,
        explanation: "On privilégie le décubitus latéral gauche : à plat dos, l'utérus gravide comprime la veine cave inférieure, ce qui fait chuter la tension (syndrome de compression aorto-cave). Si cette position n'est pas tolérée, on peut installer la parturiente demi-assise ou sur le dos avec un coussin sous la fesse droite.",
        source: "https://www.guide-regulation-medicale.fr/index.php?action=FrontDetailView&module=Fiche&record=824"
    },
    {
        id: 182,
        category: QUESTION_CATEGORIES.DEFIBRILLATION,
        question: "Selon l'ERC 2025, comment placer les électrodes d'un DEA chez un enfant de moins de 25 kg ?",
        answers: [
            "Les deux électrodes sur le devant du thorax, même si elles se touchent",
            "Les deux électrodes dans le dos, entre les omoplates",
            "Une électrode sous la clavicule gauche et l'autre sous l'aisselle droite"
        ],
        correctAnswer: 3,
        explanation: "Aucune n'est correcte. Chez l'enfant de moins de 25 kg (environ 8 ans), l'ERC 2025 recommande la position antéro-postérieure : une électrode au milieu du thorax, juste à gauche du sternum, et l'autre dans le dos entre les omoplates. Les électrodes ne doivent jamais se toucher. En position antéro-latérale (plus de 25 kg), on place une électrode sous la clavicule DROITE et l'autre sous l'aisselle GAUCHE.",
        source: "https://www.erc.edu/media/03xnpjmj/gl2025-09-pls-e.pdf"
    },
    {
        id: 183,
        category: QUESTION_CATEGORIES.DEFIBRILLATION,
        question: "Combien de chocs le DEA doit-il délivrer chez une victime consciente qui parle normalement pour prévenir un arrêt cardiaque ?",
        answers: [
            "1 choc",
            "2 chocs",
            "3 chocs"
        ],
        correctAnswer: 5,
        explanation: "La question est absurde. Un DEA ne se pose que sur une victime qui ne réagit pas et ne respire pas normalement (ERC 2025 BLS), et il ne délivre un choc que s'il détecte un rythme choquable. Une victime consciente qui parle a une circulation efficace.",
        source: "https://www.erc.edu/media/wrhj5sye/gl2025-04-bls-e.pdf"
    },
    {
        id: 184,
        category: QUESTION_CATEGORIES.RESPONSABILITE,
        question: "En Belgique, quel SPF est responsable de l'aide médicale urgente dès qu'une ambulance est envoyée vers la victime ?",
        answers: [
            "SPF Intérieur",
            "SPF Santé publique, Sécurité de la Chaîne alimentaire et Environnement",
            "SPF Mobilité et Transports"
        ],
        correctAnswer: 1,
        explanation: "Le SPF Intérieur organise et gère les centrales d'urgence 112, sauf celle de Bruxelles. Le SPF Santé publique est responsable dès qu'un opérateur envoie une ambulance : il organise, maintient et finance les moyens AMU (ambulances, PIT, SMUR) et délivre le badge des secouristes-ambulanciers.",
        source: "https://www.health.belgium.be/sites/default/files/media/files/2025-11/blikvanger_gezondheidszorg_dh_fr_v8.pdf"
    },
    {
        id: 185,
        category: QUESTION_CATEGORIES.CARTOGRAPHIE,
        question: "Par convention, dans une coordonnée géographique telle que « 50.4674, 4.8720 » (Namur), que représente la première valeur?",
        answers: [
            "La latitude (position nord-sud)",
            "La longitude (position est-ouest)",
            "L'altitude en mètres"
        ],
        correctAnswer: 0,
        explanation: "Par convention, la première valeur d'une coordonnée indique la position nord-sud (latitude) et la deuxième la position est-ouest (longitude). Dans un système tridimensionnel, la troisième indique la hauteur. Inverser les deux valeurs envoie l'ambulance à un endroit totalement différent.",
        source: "https://ngi.be/fr/offre/les-services/services-geodesiques/systemes-de-coordonnees-belges/"
    },
    {
        id: 186,
        category: QUESTION_CATEGORIES.CARTOGRAPHIE,
        question: "Le GPS de l'ambulance indique que la Belgique se situe à une latitude comprise entre 95° et 120° Nord. Laquelle correspond à Bruxelles?",
        answers: [
            "95° Nord",
            "105° Nord",
            "120° Nord"
        ],
        correctAnswer: 5,
        explanation: "La question est absurde : la latitude va de 0° (équateur) à 90° (pôles). Une latitude de 95° à 120° Nord n'existe pas. La Belgique se situe environ entre 49,5° et 51,5° de latitude Nord (Bruxelles ≈ 50,85° N).",
        source: "https://ngi.be/fr/offre/les-services/services-geodesiques/transformation-entre-systemes-de-coordonnees/"
    },
    {
        id: 187,
        category: QUESTION_CATEGORIES.URGENCES,
        question: "Selon l'ERC 2025, que faire face à un diabétique conscient, capable d'avaler, présentant une hypoglycémie suspectée (glycémie < 70 mg/dL)?",
        answers: [
            "Donner 15 à 20 g de glucose par voie orale, puis recontrôler et répéter si les symptômes persistent après 15 minutes",
            "Ne rien donner par la bouche et attendre le SMUR",
            "Lui administrer son insuline habituelle"
        ],
        correctAnswer: 0,
        explanation: "L'ERC 2025 recommande 15-20 g de glucose ou dextrose par voie orale si la personne est éveillée et peut avaler (à défaut : bonbons sucrés, 50-100 ml de jus de fruits ou de soda sucré). On répète si les symptômes persistent après 15 min et on propose une collation après récupération. Rien par la bouche chez une victime non réactive (risque d'inhalation) : appeler le 112.",
        source: "https://www.erc.edu/media/i2vllpae/gl2025-12-faid-e.pdf"
    },
    {
        id: 188,
        category: QUESTION_CATEGORIES.URGENCES,
        question: "Selon l'ERC 2025, après une première injection d'adrénaline par auto-injecteur chez un adulte en anaphylaxie, quand peut-on administrer une deuxième dose si les symptômes persistent?",
        answers: [
            "Après 30 minutes",
            "Jamais : une seule dose est autorisée hors milieu hospitalier",
            "Après 1 heure"
        ],
        correctAnswer: 3,
        explanation: "Aucune proposition n'est correcte : l'ERC 2025 recommande une deuxième dose d'adrénaline si les symptômes persistent 5 minutes après la première. L'auto-injecteur se place dans la face externe de la cuisse (0,5 mg chez l'adulte, 0,3 mg de 6 à 12 ans, 0,15 mg de 1 à 5 ans). La victime reste assise ou couchée et on appelle le 112.",
        source: "https://www.erc.edu/media/i2vllpae/gl2025-12-faid-e.pdf"
    },
    {
        id: 189,
        category: QUESTION_CATEGORIES.TRIAGE,
        question: "Lequel de ces critères quantitatifs permet l'activation du Plan d'Intervention Médical (PIM, anciennement plan MASH) en Belgique?",
        answers: [
            "5 blessés graves",
            "2 blessés graves",
            "Au minimum 50 blessés légers"
        ],
        correctAnswer: 0,
        explanation: "Selon le PIM (SPF Santé publique, 2017), l'activation peut se faire dès qu'un critère quantitatif est rempli : 5 blessés graves, 10 blessés de gravité inconnue, ou 20 personnes en danger ou à évacuer. Des critères qualitatifs (CBRN, attentat) peuvent aussi la justifier. Le pré-triage sur place suit le principe START (disques rouge et jaune), le triage au PMA classe les victimes en T1/T2/T3.",
        source: "https://www.health.belgium.be/sites/default/files/media/files/2025-11/pim_janvier_2017_1.pdf"
    },
    {
        id: 190,
        category: QUESTION_CATEGORIES.TRANSPORT,
        question: "Dans le Plan d'Intervention Médical (PIM), comment appelle-t-on le transport des victimes du point relais (ou du chantier) jusqu'au Poste Médical Avancé ?",
        answers: [
            "La petite noria",
            "La grande noria",
            "Le pré-tri"
        ],
        correctAnswer: 0,
        explanation: "La petite noria (noria de relevage) amène les victimes du point relais jusqu'au point de triage du PMA. La grande noria désigne ensuite l'évacuation du PMA vers les hôpitaux. Le pré-tri est l'évaluation rapide (méthode START) qui fixe la priorité de relevage.",
        source: "https://civieleveiligheid.be/sites/default/files/imported_files/2009-12-14cm_xiii_plan_intervention_medicale.pdf"
    },
    {
        id: 191,
        category: QUESTION_CATEGORIES.TRIAGE,
        question: "Lors du pré-tri START d'un accident collectif, quelle catégorie reçoit une victime capable de marcher seule ?",
        answers: [
            "Rouge (immédiat)",
            "Jaune (différé)",
            "Vert (mineur)"
        ],
        correctAnswer: 2,
        explanation: "Le premier critère de START est la marche : toute victime capable de se déplacer seule est classée verte (blessé léger) et dirigée vers un point de rassemblement. Le tri est ensuite répété, car son état peut changer.",
        source: "https://chemm.hhs.gov/incident-primer/triage/start-triage"
    },
    {
        id: 192,
        category: QUESTION_CATEGORIES.TRIAGE,
        question: "Selon la méthode START, quels critères classent en rouge (immédiat) une victime qui ne marche pas mais respire ?",
        answers: [
            "Une fréquence respiratoire supérieure à 30/min",
            "Un pouls radial absent ou un temps de recoloration capillaire supérieur à 2 secondes",
            "L'incapacité à obéir à un ordre simple"
        ],
        correctAnswer: 4,
        explanation: "START évalue dans l'ordre la respiration, la perfusion et l'état mental : fréquence respiratoire > 30/min, pouls radial absent ou recoloration > 2 s, ou incapacité à exécuter un ordre simple classent chacun la victime en rouge. Sinon, elle est jaune.",
        source: "https://remm.hhs.gov/startalgotext.htm"
    },
    {
        id: 193,
        category: QUESTION_CATEGORIES.TRIAGE,
        question: "Au Poste Médical Avancé, que signifie la catégorie T3 du tri belge ?",
        answers: [
            "Traitement médical immédiat nécessaire : danger pour la vie, un membre ou un organe",
            "Pas de danger vital, mais admission hospitalière nécessaire dans les heures qui suivent",
            "Traitement qui peut être postposé ou non indispensable : transport en ambulance non nécessaire"
        ],
        correctAnswer: 2,
        explanation: "Le PIM répartit les victimes en T1 (traitement immédiat, « lièvre » de la fiche METTAG), T2 (soins nécessaires mais différables de quelques heures, « tortue ») et T3 (contusions, plaies mineures, choc émotionnel : pas d'ambulance nécessaire, mais identification obligatoire).",
        source: "https://www.health.belgium.be/sites/default/files/media/files/2025-11/pim_janvier_2017_1.pdf"
    },
    {
        id: 194,
        category: QUESTION_CATEGORIES.TOXICOLOGIE,
        question: "Quel est le numéro du Centre Antipoisons belge, joignable 24 h/24 ?",
        answers: [
            "070 245 245",
            "112",
            "0800 14 689"
        ],
        correctAnswer: 0,
        explanation: "Le Centre Antipoisons répond au 070 245 245, 24 h/24 et 7 j/7, gratuitement. En cas de danger vital (inconscience, détresse respiratoire, convulsions) ou d'intoxication au CO, on appelle d'abord le 112.",
        source: "https://www.centreantipoisons.be/contact-fr/"
    },
    {
        id: 195,
        category: QUESTION_CATEGORIES.TOXICOLOGIE,
        question: "Chez une victime intoxiquée au monoxyde de carbone (CO), que faut-il savoir de l'oxymètre de pouls classique ?",
        answers: [
            "Il mesure fidèlement l'oxygénation et guide l'oxygénothérapie",
            "Il peut afficher une saturation faussement normale",
            "Il affiche toujours une saturation effondrée qui confirme le diagnostic"
        ],
        correctAnswer: 1,
        explanation: "L'oxymètre classique ne distingue pas la carboxyhémoglobine de l'oxyhémoglobine : la SpO2 peut paraître normale alors que le transport d'oxygène est effondré. On administre de l'oxygène à la plus haute concentration possible, quelle que soit la SpO2.",
        source: "https://www.ncbi.nlm.nih.gov/books/NBK430740/"
    },
    {
        id: 196,
        category: QUESTION_CATEGORIES.TOXICOLOGIE,
        question: "Un enfant vient d'avaler du déboucheur pour canalisations. Quelle conduite est correcte ?",
        answers: [
            "Le faire vomir le plus vite possible",
            "Lui faire boire du lait ou du vinaigre pour neutraliser le produit",
            "Lui donner du charbon actif"
        ],
        correctAnswer: 3,
        explanation: "Aucune de ces conduites : il ne faut jamais faire vomir après l'ingestion d'un caustique (seconde brûlure de l'œsophage), ni tenter de le neutraliser. On rince la bouche, on peut proposer un verre d'eau si l'enfant avale normalement et on appelle le 112 : une hospitalisation urgente est recommandée.",
        source: "https://www.centreantipoisons.be/tox-infos/deboucheurs-2/"
    },
    {
        id: 197,
        category: QUESTION_CATEGORIES.TOXICOLOGIE,
        question: "Pourquoi le bouche-à-bouche est-il interdit chez une victime intoxiquée au CO, puisqu'il intoxique le sauveteur ?",
        answers: [
            "Parce que le CO passe dans l'air insufflé",
            "Parce que la victime expire du CO en quantité mortelle",
            "Parce que le CO traverse la peau des lèvres"
        ],
        correctAnswer: 5,
        explanation: "La prémisse est fausse : le Centre Antipoisons précise qu'on peut pratiquer le bouche-à-bouche sur une victime intoxiquée au CO sans risque de s'intoxiquer. Le vrai danger pour le sauveteur est d'entrer dans la pièce contaminée : aérer, évacuer la victime et appeler le 112.",
        source: "https://www.poisoncentre.be/app/uploads/2026/02/Brochure-Prevenir-lintoxication-au-CO-FR.pdf"
    }
];

if (typeof window !== 'undefined') {
    window.QUESTIONS_VERSION = QUESTIONS_VERSION;
    window.QUESTION_CATEGORIES = QUESTION_CATEGORIES;
    window.QUESTIONS_BANK = QUESTIONS_BANK;
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { QUESTIONS_VERSION, QUESTION_CATEGORIES, QUESTIONS_BANK };
}
