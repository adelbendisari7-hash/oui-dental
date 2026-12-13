/**
 * Contenus des pages Cabinet et Première visite.
 * TODO: faire valider la section hygiène par la clinique (protocoles réels).
 */
export const firstVisit = {
  fr: {
    title: 'Votre première visite',
    lede: 'Ce qui se passe lors d’un premier rendez-vous chez Oui Dental, et ce qu’il est utile d’apporter.',
    steps: [
      { title: 'Prise de rendez-vous', text: 'Par WhatsApp, par téléphone ou via le formulaire du site. La clinique vous confirme le jour et l’heure.' },
      { title: 'Accueil', text: 'Présentez-vous quelques minutes en avance. On vous pose quelques questions sur votre santé et vos traitements.' },
      { title: 'Examen et explications', text: 'Le praticien examine vos dents et vos gencives, fait une radiographie si besoin, puis vous explique ce qu’il voit.' },
      { title: 'Plan de traitement', text: 'Vous repartez avec les options possibles et leur coût. Vous prenez le temps de décider.' },
    ],
    bringTitle: 'À apporter',
    bring: [
      'Vos radiographies dentaires récentes, si vous en avez',
      'La liste de vos médicaments et vos ordonnances en cours',
      'Tout document médical utile : diabète, problème cardiaque, grossesse, allergies',
    ],
    meta: 'Comment se passe un premier rendez-vous chez Oui Dental à Oran : accueil, examen, explications, plan de traitement. Ce qu’il faut apporter.',
  },
  ar: {
    title: 'زيارتكم الأولى',
    lede: 'ما يحدث خلال أول موعد في Oui Dental، وما يفيد إحضاره.',
    steps: [
      { title: 'حجز الموعد', text: 'عبر واتساب أو الهاتف أو استمارة الموقع. تؤكد لكم العيادة اليوم والساعة.' },
      { title: 'الاستقبال', text: 'احضروا قبل الموعد ببضع دقائق. نطرح عليكم بعض الأسئلة عن صحتكم وأدويتكم.' },
      { title: 'الفحص والشرح', text: 'يفحص الطبيب أسنانكم ولثتكم، ويجري أشعة عند الحاجة، ثم يشرح لكم ما يلاحظه.' },
      { title: 'خطة العلاج', text: 'تغادرون ومعكم الخيارات الممكنة وتكلفتها، وتأخذون وقتكم في اتخاذ القرار.' },
    ],
    bringTitle: 'ما يجب إحضاره',
    bring: [
      'صور الأشعة السنية الحديثة إن وُجدت',
      'قائمة أدويتكم والوصفات الطبية الجارية',
      'كل وثيقة طبية مفيدة: السكري، مشاكل القلب، الحمل، الحساسية',
    ],
    meta: 'كيف يجري أول موعد في Oui Dental بوهران: الاستقبال، الفحص، الشرح، خطة العلاج، وما يجب إحضاره.',
  },
};

export const cabinet = {
  fr: {
    title: 'Le cabinet',
    lede: 'Oui Dental vous reçoit à la Résidence Hasnaoui, à Oran, dans un cabinet lumineux pensé pour que chaque visite se passe au calme.',
    hygieneTitle: 'Hygiène et stérilisation',
    hygieneText: 'Ce sont les questions que les patients posent le plus souvent. Voici comment le cabinet procède.',
    hygiene: [
      { title: 'Instruments stérilisés', text: 'Les instruments sont nettoyés puis stérilisés entre chaque patient.' },
      { title: 'Usage unique', text: 'Gants, aiguilles, gobelets et protections sont à usage unique.' },
      { title: 'Surfaces désinfectées', text: 'Le fauteuil et les surfaces de travail sont désinfectés après chaque consultation.' },
    ],
    accessTitle: 'Accès',
    meta: 'Le cabinet Oui Dental à Oran, Résidence Hasnaoui : un lieu lumineux, des règles d’hygiène et de stérilisation strictes. Adresse et accès.',
  },
  ar: {
    title: 'العيادة',
    lede: 'تستقبلكم Oui Dental في إقامة حسناوي بوهران، في عيادة مضيئة صُممت لتمر كل زيارة في هدوء.',
    hygieneTitle: 'النظافة والتعقيم',
    hygieneText: 'هذه أكثر الأسئلة التي يطرحها المرضى. إليكم كيف تعمل العيادة.',
    hygiene: [
      { title: 'أدوات معقمة', text: 'تُنظَّف الأدوات ثم تُعقَّم بين كل مريض وآخر.' },
      { title: 'استعمال واحد', text: 'القفازات والإبر والأكواب والأغطية الواقية تُستعمل مرة واحدة.' },
      { title: 'أسطح مطهَّرة', text: 'يُطهَّر الكرسي وأسطح العمل بعد كل استشارة.' },
    ],
    accessTitle: 'الوصول',
    meta: 'عيادة Oui Dental في وهران، إقامة حسناوي: مكان مضيء وقواعد صارمة للنظافة والتعقيم. العنوان وطريقة الوصول.',
  },
};
