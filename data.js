// PedagoFiche — données de référence
// Structure pensée pour être facilement complétée matière par matière.

const CLASSES = {
  college: ["6ème", "5ème", "4ème", "3ème"],
  lycee: [
    "2nde A4", "2nde A5", "2nde C", "2nde D", "2nde E",
    "2nde F1", "2nde F2", "2nde F3", "2nde F4",
    "2nde G1", "2nde G2", "2nde G3",
    "1ère A4", "1ère A5", "1ère C", "1ère D", "1ère E",
    "1ère F1", "1ère F2", "1ère F3", "1ère F4",
    "1ère G1", "1ère G2", "1ère G3",
    "Tle A4", "Tle A5", "Tle C", "Tle D", "Tle E",
    "Tle F1", "Tle F2", "Tle F3", "Tle F4",
    "Tle G1", "Tle G2", "Tle G3"
  ]
};

const MATIERES = {
  college: [
    "Français", "Mathématiques", "Histoire-Géographie", "ECM",
    "SVT", "PCT", "Anglais", "Allemand", "Espagnol",
    "Ewé", "Kabyè", "Enseignement Ménager", "Informatique", "EPS"
  ],
  lycee: [
    "Français", "Mathématiques", "Histoire-Géographie", "ECM",
    "SVT", "PCT", "Anglais", "Allemand", "Espagnol",
    "Ewé", "Kabyè", "Enseignement Ménager", "Informatique", "EPS",
    "Philosophie"
  ]
};

const DUREES = ["55 minutes", "55 minutes x 2", "55 minutes x 3"];

const MANDATORY_PHASES = [
  "Remobilisation des prérequis",
  "Présentation de la situation d'apprentissage",
  "Appropriation de la situation d'apprentissage",
  "Résolution de la situation d'apprentissage",
  "Mise en commun",
  "Synthèse",
  "Trace écrite/Institutionnalisation",
  "Évaluation et remédiation"
];

const DOMAINES_PAR_MATIERE = {
  "Français": ["Lire", "Oral", "Vocabulaire", "Orthographe", "Grammaire", "Expression écrite"],
  "Histoire-Géographie": ["Histoire", "Géographie"],
  "PCT": ["Physique", "Chimie", "Technologie"]
};

const PHASE_SUGGESTIONS = [
  "Remobilisation des prérequis / Évaluation diagnostique",
  "Présentation de la situation d'apprentissage",
  "Appropriation de la situation d'apprentissage",
  "Résolution du problème (individuellement puis en groupes)",
  "Synthèse et bilan du travail",
  "Institutionnalisation (trace écrite de la leçon)",
  "Évaluation, remédiation, réinvestissement"
];

// Phrases types génériques (indépendantes de la matière — un point de
// départ ; à affiner plus tard matière par matière si besoin).
const PHRASES_TYPES = {
  prerequis: [
    "Notions vues lors de la séance précédente.",
    "Savoirs et savoir-faire déjà acquis nécessaires à cette leçon.",
    "Aucun prérequis particulier, la notion est introduite ex nihilo."
  ],
  situation_apprentissage: [
    "Un texte déclencheur / une image / un fait d'actualité est proposé aux apprenants pour susciter leur questionnement.",
    "Une situation-problème est présentée, en lien avec le vécu des apprenants.",
    "Une observation ou une expérience initiale amène les apprenants à formuler des hypothèses."
  ],
  strategie_pedagogique: [
    "Travail individuel puis mise en commun en grand groupe.",
    "Travail de groupe suivi d'une restitution collective, avec synthèse guidée par l'enseignant.",
    "Démarche inductive : observation, formulation d'hypothèses, vérification, institutionnalisation."
  ]
};

if (typeof module !== "undefined") {
  module.exports = { CLASSES, MATIERES, DUREES, PHRASES_TYPES };
}
