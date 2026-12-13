/**
 * Extraits d'avis Google de la fiche Oui Dental (relevés le 13/12/2026, 32 avis, note 4,6).
 * Textes recopiés, raccourcis avec « … » ; seules la typographie et deux fautes de frappe sont corrigées.
 * Prénom et initiale seulement, par respect pour les auteurs.
 * Les avis de proches de la praticienne et ceux qui concernent un autre praticien ne sont pas repris.
 */
export type Review = {
  author: string;
  year: number;
  /** Soin concerné, pour afficher l'avis sur la page du soin. */
  service?: string;
  text: string;
};

export const reviews: Review[] = [
  {
    author: 'Sousou B.',
    year: 2026,
    text: 'Étant de passage en Algérie, j’ai choisi le cabinet Oui Dental à Hasnaoui et je ne peux que le recommander. … La dentiste est extrêmement compétente, douce et à l’écoute. Elle prend le temps d’expliquer chaque étape du traitement avec des explications claires, ce qui est très rassurant. … Ce qui m’a le plus marqué, c’est leur honnêteté : aucun soin superflu n’est proposé.',
  },
  {
    author: 'Loulita M.',
    year: 2026,
    service: 'orthodontie',
    text: 'Je souhaite partager mon expérience avec cette clinique après un traitement orthodontique qui a duré quatre ans. Malgré la longue durée du traitement, le résultat final est vraiment très satisfaisant, et je suis très heureuse de mon nouveau sourire. … Je remercie le dentiste ainsi que toute l’équipe pour leur accueil, leur patience, leur attention et leur suivi tout au long du traitement.',
  },
  {
    author: 'Lili B.',
    year: 2026,
    text: 'L’équipe est rassurante, attentive et très professionnelle. Le Dr Senoussaoui prend le temps d’expliquer chaque étape, ce qui met vraiment en confiance. Les soins ont été réalisés avec beaucoup de douceur.',
  },
  {
    author: 'Fat B.',
    year: 2026,
    service: 'implants',
    text: 'De passage à Oran, j’ai été consultée pour un implant … Cabinet qui est même plus moderne que certains cabinets européens avec des outils modernes et très performants.',
  },
  {
    author: 'Yasmin L.',
    year: 2024,
    service: 'parodontologie',
    text: 'Le Dr. Senoussaoui et son équipe ont été exceptionnels lors de ma chirurgie dentaire des gencives. Leur professionnalisme, et leur approche rassurante m’ont vraiment mis à l’aise.',
  },
  {
    author: 'Djallal B.',
    year: 2026,
    text: 'Le cabinet dispose d’un plateau technique à la pointe de la technologie, ce qui fait une réelle différence pour ce type de prestations de haute précision. L’accueil est extraordinaire et le suivi rigoureux.',
  },
];

export const reviewsFor = (service: string) => reviews.filter((r) => r.service === service);
