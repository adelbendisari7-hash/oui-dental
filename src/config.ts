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
  // Horaires de la fiche Google Maps (relevés le 13/12/2026). Jours : 0 = dimanche … 6 = samedi.
  hours: [
    { day: 6, fr: 'Samedi', ar: 'السبت', open: '09:00', close: '17:00' },
    { day: 0, fr: 'Dimanche', ar: 'الأحد', open: '09:00', close: '17:00' },
    { day: 1, fr: 'Lundi', ar: 'الاثنين', open: '09:00', close: '17:00' },
    { day: 2, fr: 'Mardi', ar: 'الثلاثاء', open: '09:00', close: '17:00' },
    { day: 3, fr: 'Mercredi', ar: 'الأربعاء', open: '09:00', close: '17:00' },
    { day: 4, fr: 'Jeudi', ar: 'الخميس', open: '09:00', close: '17:00' },
    { day: 5, fr: 'Vendredi', ar: 'الجمعة', open: null, close: null },
  ] as { day: number; fr: string; ar: string; open: string | null; close: string | null }[],
  // Avis Google (fiche relevée le 13/12/2026)
  rating: { value: 4.6, count: 32 },
  reviewsUrl: 'https://www.google.com/maps/place/Oui+Dental/@35.709995,-0.5535422,17z/data=!4m8!3m7!1s0xd7e6339461b6bb3:0xeca066cbabe0f6f5!8m2!3d35.709995!4d-0.5535422!9m1!1b1!16s%2Fg%2F11p0zm2s7p',
  // Page de réservation Google Agenda (30 min). TODO: la recréer sur le compte Google de la clinique.
  bookingUrl: 'https://calendar.google.com/calendar/appointments/schedules/AcZssZ38hHj5G4JH0vXwK1phTv9dzwS2MHxj2p_RTnPh-DZ0bSEfDkV9r5yJI-QwIieRRixF9_ttRNW2',
  // Application Web Apps Script (google-apps-script/Code.gs). Si vide, la page Google Agenda est affichée à la place.
  bookingApi: process.env.BOOKING_API || 'https://script.google.com/macros/s/AKfycbyzOIMvS_9HgxgBJ4aOdab-QFD6WkwtWP6r_9Vgi_svZLVLql4evc7uUfFbfSeGFE7ANg/exec',
  social: {
    instagram: 'https://www.instagram.com/ouidental_dr_fadia_senoussaoui/',
    facebook: 'https://www.facebook.com/ouidental',
  },
} as const;

export const whatsappLink = (text?: string) =>
  `https://wa.me/${clinic.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
