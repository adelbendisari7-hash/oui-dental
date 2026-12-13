/**
 * Coordonnées de la clinique. Source : Instagram et Facebook (collecte du 13/12/2026).
 * Tout ce qui est marqué TODO doit être confirmé par la clinique avant la mise en ligne.
 */
export const clinic = {
  name: 'Oui Dental',
  founder: 'Dr Fadia Senoussaoui Hadj Slimane',
  phone: {
    display: '0558 11 87 58',
    tel: '+213558118758',
  },
  // TODO: confirmer que ce numéro est bien sur WhatsApp.
  whatsapp: '213558118758',
  email: 'ouidental@gmail.com',
  address: {
    fr: ['Îlot 81, bloc E', 'Résidence Hasnaoui', 'Oran 31000'],
    // L'îlot et le bloc restent en écriture latine, comme sur les plaques de rue à Oran.
    ar: ['Îlot 81, bloc E', 'إقامة حسناوي', 'وهران 31000'],
    street: 'Îlot 81, bloc E, Résidence Hasnaoui',
    city: 'Oran',
    postalCode: '31000',
    country: 'DZ',
  },
  // Fiche Google Maps de la clinique (coordonnées exactes : 35.709995, -0.5535422, Plus Code PC5W+XH Oran)
  mapsUrl: 'https://maps.google.com/?cid=17050741214172739317',
  mapsEmbed: 'https://maps.google.com/maps?q=Oui+Dental@35.709995,-0.5535422&z=17&hl=fr&output=embed',
  // TODO: horaires de la semaine. Google Maps indique seulement « dimanche 09:00–17:00 ».
  // Tant que c'est vide, le site invite à appeler.
  hours: [] as { days: string; time: string }[],
  social: {
    instagram: 'https://www.instagram.com/ouidental_dr_fadia_senoussaoui/',
    facebook: 'https://www.facebook.com/ouidental',
  },
} as const;

export const whatsappLink = (text?: string) =>
  `https://wa.me/${clinic.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
