import type { Lang } from '../i18n/ui';

/**
 * Équipe d'après les publications Instagram de la clinique.
 * TODO: faire confirmer par la clinique la liste, les titres et les spécialités,
 * et récupérer un portrait de chaque praticien.
 */
export type Member = {
  id: string;
  name: string;
  role: Record<Lang, string>;
  focus: Record<Lang, string>;
  instagram?: string;
  services: string[];
};

export const team: Member[] = [
  {
    id: 'senoussaoui',
    name: 'Dr Fadia Senoussaoui Hadj Slimane',
    role: { fr: 'Fondatrice du cabinet', ar: 'مؤسِّسة العيادة' },
    focus: {
      fr: 'Implants, chirurgie des gencives et réhabilitations esthétiques du sourire',
      ar: 'زراعة الأسنان، جراحة اللثة، وإعادة تأهيل الابتسامة جماليًا',
    },
    instagram: 'https://www.instagram.com/ouidental_dr_fadia_senoussaoui/',
    services: ['implants', 'parodontologie', 'esthetique'],
  },
  {
    id: 'hamane',
    name: 'Dr Bachir Hamane',
    role: { fr: 'Orthodontiste', ar: 'أخصائي تقويم الأسنان' },
    focus: {
      fr: 'Correction de la position des dents, avec un suivi régulier jusqu’à la contention',
      ar: 'تصحيح وضعية الأسنان مع متابعة منتظمة حتى مرحلة التثبيت',
    },
    instagram: 'https://www.instagram.com/dr.hamane.orthodontiste/',
    services: ['orthodontie'],
  },
  {
    id: 'guerroudji',
    name: 'Dr Guerroudji',
    role: { fr: 'Prothèse dentaire', ar: 'التركيبات السنية' },
    focus: {
      fr: 'Prothèses complètes, prothèses amovibles et prothèses stabilisées sur implants',
      ar: 'الأطقم الكاملة والمتحركة والأطقم المثبتة على الزرعات',
    },
    instagram: 'https://www.instagram.com/dr_guerroudji_nh/',
    services: ['protheses', 'implants'],
  },
  {
    id: 'bouras',
    name: 'Dr Manel Bouras',
    role: { fr: 'Soins conservateurs', ar: 'العلاج التحفظي' },
    focus: {
      fr: 'Traitement des caries et restaurations en composite, au plus près de la dent naturelle',
      ar: 'علاج التسوس والترميم بالكومبوزيت بشكل يحافظ على مظهر السنّ الطبيعية',
    },
    instagram: 'https://www.instagram.com/dr.bouras.manel/',
    services: ['soins-conservateurs', 'esthetique'],
  },
];

export const memberById = (id: string) => team.find((m) => m.id === id);
