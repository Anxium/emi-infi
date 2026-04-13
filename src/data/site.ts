/**
 * Source unique des informations du site.
 *
 * Remplacer les valeurs marquées {{...}} par les vraies informations avant déploiement.
 * Tout le site est généré à partir de ce fichier — aucune donnée n'est codée en dur ailleurs.
 */

export const site = {
  // --- Identité ---
  nom: '{{NOM}} {{PRÉNOM}}',
  titre: 'Infirmière indépendante à domicile',
  ville: '{{VILLE}}',
  codePostal: '{{CODE_POSTAL}}',
  rue: '{{RUE ET NUMÉRO}}',
  pays: 'Belgique',

  // --- Contact ---
  // Format international pour tel: et wa.me (sans espaces, sans +, avec 32 pour la Belgique).
  telephoneAffiche: '+32 {{NN NNN NN NN}}',
  telephoneLien: '+32{{NNNNNNNNN}}',
  whatsappLien: '32{{NNNNNNNNN}}',
  email: '{{PRENOM.NOM}}@example.be',

  // --- Identifiants professionnels (Belgique) ---
  inami: '{{N° INAMI — ex. 1/12345/67/890}}',
  bce: 'BE {{0NNN.NNN.NNN}}',
  formeJuridique: 'Entreprise individuelle (personne physique)',

  // --- Horaires ---
  horaires: [
    { jour: 'Lundi – Vendredi', plage: '7h00 – 20h00' },
    { jour: 'Samedi – Dimanche', plage: 'Sur rendez-vous' },
    { jour: 'Jours fériés', plage: 'Urgences uniquement' },
  ],
  // Format Schema.org openingHours
  openingHoursSpec: [
    { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '07:00', closes: '20:00' },
  ],

  // --- Géo (pour Schema.org) ---
  // TODO: renseigner les coordonnées du cabinet / point de référence.
  geo: { latitude: 50.8503, longitude: 4.3517 }, // Placeholder: Bruxelles

  // --- Zone d'intervention ---
  communes: [
    '{{COMMUNE 1}}',
    '{{COMMUNE 2}}',
    '{{COMMUNE 3}}',
    '{{COMMUNE 4}}',
    '{{COMMUNE 5}}',
    '{{COMMUNE 6}}',
  ],

  // --- Services ---
  services: [
    {
      titre: 'Soins d\u2019hygi\u00e8ne et confort',
      description: 'Toilettes, aide au lever et au coucher, prévention des escarres, accompagnement au quotidien dans le respect de votre intimité.',
      icone: 'hygiene',
    },
    {
      titre: 'Pansements & plaies chroniques',
      description: 'Réfection de pansements simples ou complexes, suivi des plaies chroniques (escarres, ulcères, plaies diabétiques).',
      icone: 'bandage',
    },
    {
      titre: 'Injections & perfusions',
      description: 'Injections intramusculaires, sous-cutanées, intraveineuses et perfusions à domicile en toute sécurité.',
      icone: 'syringe',
    },
    {
      titre: 'Prises de sang',
      description: 'Prélèvements sanguins à domicile sur prescription médicale, dépôt rapide au laboratoire partenaire.',
      icone: 'blood',
    },
    {
      titre: 'Suivi diabétique',
      description: 'Contrôle de la glycémie, administration d\u2019insuline, éducation thérapeutique et accompagnement du patient diabétique.',
      icone: 'diabetes',
    },
    {
      titre: 'Soins post-opératoires & palliatifs',
      description: 'Suivi après hospitalisation, soins de confort en fin de vie, accompagnement de la personne et de ses proches.',
      icone: 'heart',
    },
  ],

  // --- FAQ ---
  faq: [
    {
      q: 'Êtes-vous conventionnée INAMI ?',
      r: 'Oui, je suis conventionnée INAMI. J\u2019applique les tarifs officiels, ce qui vous garantit un remboursement optimal par votre mutuelle.',
    },
    {
      q: 'Acceptez-vous le tiers payant ?',
      r: 'Oui, le tiers payant est systématiquement appliqué pour les soins infirmiers à domicile : vous ne payez rien à la visite, je suis directement remboursée par votre mutuelle.',
    },
    {
      q: 'Dans quelles communes intervenez-vous ?',
      r: 'J\u2019interviens principalement à {{VILLE}} et dans les communes avoisinantes. N\u2019hésitez pas à me contacter pour confirmer si votre adresse est dans ma zone.',
    },
    {
      q: 'Comment se passe le remboursement par la mutuelle ?',
      r: 'Grâce au tiers payant, vous n\u2019avez aucune démarche à effectuer. Je facture directement votre mutuelle sur base des prestations INAMI.',
    },
    {
      q: 'Intervenez-vous les week-ends et jours fériés ?',
      r: 'Oui, sur rendez-vous pour les soins réguliers et en urgence pour mes patients suivis. Contactez-moi pour organiser une continuité des soins.',
    },
  ],

  // --- Réseaux & liens externes (laisser vide si non utilisé) ---
  googleBusinessUrl: '', // ex: https://g.page/r/...
  facebookUrl: '',

  // --- SEO ---
  meta: {
    title: 'Infirmière à domicile à {{VILLE}} | Soins infirmiers conventionnés INAMI',
    description:
      'Infirmière indépendante conventionnée INAMI à {{VILLE}}. Soins à domicile : pansements, injections, prises de sang, suivi diabétique, soins palliatifs. Tiers payant appliqué.',
    ogImage: '/og-image.svg',
  },
} as const;

export type Site = typeof site;

/** Prefixes a path with Astro's configured `base` (e.g. `/emi-infi/`). */
export const url = (path: string) => `${import.meta.env.BASE_URL}${path}`;

/**
 * Liens de navigation partagés entre Header et Footer. On utilise des ancres
 * absolues (base + #section) pour que la navigation fonctionne aussi depuis
 * les pages secondaires (mentions-légales, confidentialité, 404).
 */
export const nav = [
  { href: url('#services'), label: 'Services' },
  { href: url('#a-propos'), label: 'À propos' },
  { href: url('#zone'), label: 'Zone' },
  { href: url('#faq'), label: 'FAQ' },
  { href: url('#contact'), label: 'Contact' },
];
