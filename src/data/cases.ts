import type { ImageMetadata } from 'astro';
import type { Lang } from '../i18n/ui';

import implantsAvant from '../assets/cases/implants-sourire-avant.jpg';
import implantsApres from '../assets/cases/implants-sourire-apres.jpg';
import greffeAvant from '../assets/cases/greffe-gencive-avant.jpg';
import greffeApres from '../assets/cases/greffe-gencive-apres.jpg';
import gingivalAvant from '../assets/cases/sourire-gingival-avant.jpg';
import gingivalApres from '../assets/cases/sourire-gingival-apres.jpg';
import compositeAvant from '../assets/cases/composite-molaire-avant.jpg';
import compositeApres from '../assets/cases/composite-molaire-apres.jpg';
import protheseAvant from '../assets/cases/prothese-bimaxillaire-avant.jpg';
import protheseApres from '../assets/cases/prothese-bimaxillaire-apres.jpg';

/**
 * Cas publiés par la clinique et ses praticiens sur Instagram (légendes reprises).
 * `aligned`: les deux photos ont le même cadrage, on peut les superposer (curseur).
 * Sinon, elles sont présentées côte à côte.
 * TODO: confirmer le consentement écrit de chaque patient et obtenir les photos en HD.
 */
export type Case = {
  id: string;
  service: string;
  practitioner: string;
  title: Record<Lang, string>;
  before: ImageMetadata;
  after: ImageMetadata;
  aligned: boolean;
  source: string;
};

export const cases: Case[] = [
  {
    id: 'implants-sourire',
    service: 'implants',
    practitioner: 'senoussaoui',
    title: {
      fr: 'Réhabilitation par implants, à l’avant et à l’arrière de la bouche',
      ar: 'إعادة تأهيل بالزرعات في الأسنان الأمامية والخلفية',
    },
    before: implantsAvant,
    after: implantsApres,
    aligned: true,
    source: 'https://www.instagram.com/p/DHg42QFIunm/',
  },
  {
    id: 'greffe-gencive',
    service: 'parodontologie',
    practitioner: 'senoussaoui',
    title: {
      fr: 'Greffe de gencive sur une prémolaire supérieure',
      ar: 'ترقيع اللثة على ضاحك علوي',
    },
    before: greffeAvant,
    after: greffeApres,
    aligned: true,
    source: 'https://www.instagram.com/p/DHJzKokIZU4/',
  },
  {
    id: 'sourire-gingival',
    service: 'parodontologie',
    practitioner: 'senoussaoui',
    title: {
      fr: 'Correction du sourire gingival après un traitement orthodontique',
      ar: 'تصحيح الابتسامة اللثوية بعد علاج تقويمي',
    },
    before: gingivalAvant,
    after: gingivalApres,
    aligned: true,
    source: 'https://www.instagram.com/p/DG3qLwJo4jY/',
  },
  {
    id: 'prothese-bimaxillaire',
    service: 'protheses',
    practitioner: 'guerroudji',
    title: {
      fr: 'Prothèses amovibles du haut et du bas',
      ar: 'أطقم متحركة للفك العلوي والسفلي',
    },
    before: protheseAvant,
    after: protheseApres,
    aligned: false,
    source: 'https://www.instagram.com/p/DaldIS4tDxh/',
  },
  {
    id: 'composite-molaire',
    service: 'soins-conservateurs',
    practitioner: 'bouras',
    title: {
      fr: 'Restauration en composite d’une molaire vivante',
      ar: 'ترميم ضرس حيّ بالكومبوزيت',
    },
    before: compositeAvant,
    after: compositeApres,
    aligned: false,
    source: 'https://www.instagram.com/p/DJHwr7vspce/',
  },
];

export const casesFor = (service: string) => cases.filter((c) => c.service === service);
