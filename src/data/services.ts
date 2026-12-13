import type { Lang } from '../i18n/ui';

/**
 * Soins proposés, déduits des publications de la clinique.
 * Les durées sont des ordres de grandeur courants, formulés comme tels.
 * TODO: faire relire chaque page par le praticien concerné.
 */
type Text = {
  name: string;
  /** Une ligne pour l'index des soins. */
  line: string;
  /** Titre de la page (h1). */
  title: string;
  intro: string;
  forWho: string[];
  steps: { title: string; text: string }[];
  faq: { q: string; a: string }[];
  /** Description pour les moteurs de recherche. */
  meta: string;
};

export type Service = {
  slug: string;
  practitioners: string[];
  urgent?: boolean;
  fr: Text;
  ar: Text;
};

export const services: Service[] = [
  {
    slug: 'implants',
    practitioners: ['senoussaoui', 'guerroudji'],
    fr: {
      name: 'Implants dentaires',
      line: 'Remplacer une dent, plusieurs dents ou toute une arcade de façon fixe',
      title: 'Implants dentaires à Oran',
      intro:
        'Un implant est une petite racine en titane placée dans l’os de la mâchoire. Une fois intégré, il porte une couronne, un bridge ou une prothèse complète. Le résultat est fixe : on mâche et on sourit sans y penser.',
      forWho: [
        'Une dent perdue ou à extraire, sans abîmer les dents voisines',
        'Plusieurs dents manquantes, à l’avant comme à l’arrière',
        'Un dentier qui bouge : il peut être stabilisé sur deux à quatre implants',
        'Une arcade entière à reconstruire',
      ],
      steps: [
        { title: 'Bilan', text: 'Examen, radiographie et étude du volume d’os. Le praticien vous explique les options et leur coût.' },
        { title: 'Pose de l’implant', text: 'Sous anesthésie locale, au cabinet. Une prothèse provisoire peut être prévue selon les cas.' },
        { title: 'Cicatrisation', text: 'L’os se soude à l’implant. Cela prend en général quelques mois, avec des contrôles réguliers.' },
        { title: 'Pose de la dent définitive', text: 'Couronne, bridge ou prothèse complète, réglés pour votre morsure.' },
      ],
      faq: [
        { q: 'Est-ce que la pose fait mal ?', a: 'La pose se fait sous anesthésie locale. Les jours suivants, une gêne modérée est fréquente et se soulage avec les médicaments prescrits.' },
        { q: 'Tout le monde peut-il recevoir un implant ?', a: 'Le bilan le dit. Il faut assez d’os et une bonne santé générale. Le tabac et certains traitements demandent des précautions. Quand l’os manque, une greffe osseuse est parfois possible.' },
        { q: 'Combien coûte un implant ?', a: 'Le prix dépend du nombre d’implants et du type de prothèse. Vous recevez un devis après le bilan, avant toute décision.' },
        { q: 'Combien de temps dure un implant ?', a: 'Bien entretenu, un implant dure de nombreuses années. Brossage, fil ou brossettes et contrôle annuel sont indispensables.' },
      ],
      meta: 'Implants dentaires à Oran, Résidence Hasnaoui : une dent, plusieurs dents ou arcade complète, prothèse stabilisée sur implants. Bilan et devis au cabinet Oui Dental.',
    },
    ar: {
      name: 'زراعة الأسنان',
      line: 'تعويض سنّ واحدة أو عدة أسنان أو فكّ كامل بشكل ثابت',
      title: 'زراعة الأسنان في وهران',
      intro:
        'الزرعة جذر صغير من التيتانيوم يُثبَّت في عظم الفك. بعد التحامه بالعظم، يحمل تاجًا أو جسرًا أو طقمًا كاملًا. النتيجة ثابتة: تأكلون وتبتسمون دون قلق.',
      forWho: [
        'سنّ مفقودة أو يجب خلعها، دون المساس بالأسنان المجاورة',
        'عدة أسنان مفقودة في الأمام أو في الخلف',
        'طقم أسنان متحرك لا يثبت: يمكن تثبيته على زرعتين إلى أربع زرعات',
        'فكّ كامل يحتاج إلى إعادة بناء',
      ],
      steps: [
        { title: 'الفحص', text: 'فحص وأشعة ودراسة حجم العظم. يشرح لكم الطبيب الخيارات وتكلفتها.' },
        { title: 'وضع الزرعة', text: 'تحت تخدير موضعي في العيادة. يمكن وضع تركيبة مؤقتة حسب الحالة.' },
        { title: 'الالتحام', text: 'يلتحم العظم بالزرعة. يستغرق ذلك عادة بضعة أشهر مع مراقبة منتظمة.' },
        { title: 'تركيب السنّ النهائية', text: 'تاج أو جسر أو طقم كامل، مضبوط حسب إطباق أسنانكم.' },
      ],
      faq: [
        { q: 'هل وضع الزرعة مؤلم؟', a: 'يتم الوضع تحت تخدير موضعي. في الأيام التالية قد يحدث انزعاج معتدل يُخفَّف بالأدوية الموصوفة.' },
        { q: 'هل يمكن لأي شخص أن يستفيد من الزرعة؟', a: 'الفحص هو الذي يحدد ذلك. يجب توفر عظم كافٍ وصحة عامة جيدة. التدخين وبعض العلاجات تتطلب احتياطات. عند نقص العظم يمكن أحيانًا اللجوء إلى ترقيع عظمي.' },
        { q: 'كم تكلف الزرعة؟', a: 'يتوقف السعر على عدد الزرعات ونوع التركيبة. تحصلون على تقدير للتكلفة بعد الفحص وقبل أي قرار.' },
        { q: 'كم تدوم الزرعة؟', a: 'مع العناية الجيدة تدوم الزرعة سنوات طويلة. التنظيف بالفرشاة والخيط والمراجعة السنوية ضرورية.' },
      ],
      meta: 'زراعة الأسنان في وهران، إقامة حسناوي: سنّ واحدة أو عدة أسنان أو فك كامل، وطقم مثبت على الزرعات. فحص وتقدير للتكلفة في عيادة Oui Dental.',
    },
  },
  {
    slug: 'orthodontie',
    practitioners: ['hamane'],
    fr: {
      name: 'Orthodontie',
      line: 'Aligner les dents et corriger la morsure, chez l’enfant comme chez l’adulte',
      title: 'Orthodontie à Oran',
      intro:
        'L’orthodontie corrige la position des dents et des mâchoires. Des dents bien alignées se nettoient mieux, s’usent moins et rendent le sourire plus harmonieux. Les traitements sont menés par le Dr Bachir Hamane, orthodontiste, avec un suivi régulier au cabinet.',
      forWho: [
        'Les enfants, pour guider la croissance des mâchoires au bon moment',
        'Les adolescents, pour aligner les dents définitives',
        'Les adultes : il n’y a pas d’âge limite pour un traitement',
        'Avant certains soins (implants, prothèses), pour replacer les dents',
      ],
      steps: [
        { title: 'Bilan orthodontique', text: 'Photos, radiographies et empreintes pour comprendre la position des dents et des mâchoires.' },
        { title: 'Plan de traitement', text: 'Le type d’appareil, la durée estimée et le coût vous sont expliqués avant de commencer.' },
        { title: 'Traitement et suivi', text: 'Pose de l’appareil, puis rendez-vous de contrôle réguliers pour l’ajuster.' },
        { title: 'Contention', text: 'Une fois les dents en place, un fil ou une gouttière les maintient dans leur nouvelle position.' },
      ],
      faq: [
        { q: 'À quel âge consulter pour un enfant ?', a: 'Un premier bilan vers 7 ans permet de repérer tôt un problème de croissance. Le traitement, lui, commence quand c’est utile.' },
        { q: 'Combien de temps dure un traitement ?', a: 'Souvent entre un et deux ans, selon la correction à faire. La durée prévue vous est donnée au bilan.' },
        { q: 'Quels types d’appareils ?', a: 'Le choix dépend de votre cas. Le Dr Hamane vous présente les options possibles lors du bilan.' },
      ],
      meta: 'Orthodontie à Oran pour enfants, adolescents et adultes avec le Dr Bachir Hamane, orthodontiste, au cabinet Oui Dental, Résidence Hasnaoui.',
    },
    ar: {
      name: 'تقويم الأسنان',
      line: 'ترتيب الأسنان وتصحيح الإطباق عند الأطفال والبالغين',
      title: 'تقويم الأسنان في وهران',
      intro:
        'يصحح التقويم وضعية الأسنان والفكين. الأسنان المنتظمة أسهل في التنظيف وأقل تآكلًا وتمنح ابتسامة متناسقة. يشرف على العلاج الدكتور بشير حمان، أخصائي التقويم، مع متابعة منتظمة في العيادة.',
      forWho: [
        'الأطفال، لتوجيه نمو الفكين في الوقت المناسب',
        'المراهقون، لترتيب الأسنان الدائمة',
        'البالغون: لا يوجد سنّ محددة للعلاج',
        'قبل بعض العلاجات (الزرعات، التركيبات) لإعادة ترتيب الأسنان',
      ],
      steps: [
        { title: 'فحص التقويم', text: 'صور وأشعة وطبعات لفهم وضعية الأسنان والفكين.' },
        { title: 'خطة العلاج', text: 'نوع الجهاز والمدة المتوقعة والتكلفة تُشرح لكم قبل البدء.' },
        { title: 'العلاج والمتابعة', text: 'تركيب الجهاز ثم مواعيد مراقبة منتظمة لضبطه.' },
        { title: 'التثبيت', text: 'بعد استقرار الأسنان، يحافظ عليها سلك أو قالب شفاف في وضعيتها الجديدة.' },
      ],
      faq: [
        { q: 'في أي سنّ يجب فحص الطفل؟', a: 'فحص أول في حدود سن السابعة يسمح باكتشاف مشاكل النمو مبكرًا. أما العلاج فيبدأ عندما يكون مفيدًا.' },
        { q: 'كم يدوم العلاج؟', a: 'غالبًا بين سنة وسنتين حسب درجة التصحيح. تُحدَّد المدة المتوقعة عند الفحص.' },
        { q: 'ما أنواع الأجهزة؟', a: 'يتوقف الاختيار على حالتكم. يعرض عليكم الدكتور حمان الخيارات الممكنة عند الفحص.' },
      ],
      meta: 'تقويم الأسنان في وهران للأطفال والمراهقين والبالغين مع الدكتور بشير حمان، أخصائي التقويم، في عيادة Oui Dental، إقامة حسناوي.',
    },
  },
  {
    slug: 'parodontologie',
    practitioners: ['senoussaoui'],
    fr: {
      name: 'Gencives',
      line: 'Gencives qui saignent ou se rétractent, greffe de gencive, sourire gingival',
      title: 'Soins et chirurgie des gencives à Oran',
      intro:
        'Des gencives saines tiennent les dents. Quand elles saignent, gonflent ou se rétractent, il faut traiter tôt : sans soin, l’os qui porte les dents peut se perdre. La chirurgie des gencives corrige aussi l’esthétique, par exemple un sourire qui montre trop de gencive.',
      forWho: [
        'Des gencives qui saignent au brossage ou qui sont gonflées',
        'Des dents qui paraissent plus longues : la gencive se rétracte (récession)',
        'Une mauvaise haleine persistante ou des dents qui bougent',
        'Un sourire qui découvre beaucoup de gencive (sourire gingival)',
      ],
      steps: [
        { title: 'Examen des gencives', text: 'Mesure de l’attache des gencives et radiographie pour évaluer l’os.' },
        { title: 'Assainissement', text: 'Nettoyage en profondeur sous la gencive, sous anesthésie locale si besoin.' },
        { title: 'Chirurgie si nécessaire', text: 'Greffe pour recouvrir une racine exposée, ou remodelage de la gencive pour harmoniser le sourire.' },
        { title: 'Suivi', text: 'Contrôles réguliers pour garder des gencives stables dans le temps.' },
      ],
      faq: [
        { q: 'Des gencives qui saignent, c’est grave ?', a: 'C’est le premier signe d’une inflammation. Pris tôt, il se traite simplement. Il ne faut pas arrêter de se brosser : consultez.' },
        { q: 'Une greffe de gencive, c’est douloureux ?', a: 'L’intervention se fait sous anesthésie locale. Une sensibilité les jours suivants est normale et se soulage avec les médicaments prescrits.' },
        { q: 'Qu’est-ce qu’un sourire gingival ?', a: 'Un sourire qui montre une large bande de gencive au-dessus des dents. Selon la cause, une chirurgie de la gencive peut rééquilibrer le sourire, parfois après un traitement orthodontique.' },
      ],
      meta: 'Soins des gencives à Oran : gencives qui saignent, récession, greffe de gencive, correction du sourire gingival. Cabinet Oui Dental, Résidence Hasnaoui.',
    },
    ar: {
      name: 'اللثة',
      line: 'نزيف اللثة أو انحسارها، ترقيع اللثة، الابتسامة اللثوية',
      title: 'علاج وجراحة اللثة في وهران',
      intro:
        'اللثة السليمة تثبّت الأسنان. عندما تنزف أو تنتفخ أو تنحسر، يجب العلاج مبكرًا: فبدون علاج قد يضيع العظم الذي يحمل الأسنان. كما تصحح جراحة اللثة الجانب الجمالي، مثل الابتسامة التي تُظهر الكثير من اللثة.',
      forWho: [
        'لثة تنزف عند التنظيف أو منتفخة',
        'أسنان تبدو أطول: اللثة تنحسر',
        'رائحة فم كريهة مستمرة أو أسنان تتحرك',
        'ابتسامة تكشف الكثير من اللثة (ابتسامة لثوية)',
      ],
      steps: [
        { title: 'فحص اللثة', text: 'قياس ارتباط اللثة وأشعة لتقييم العظم.' },
        { title: 'التنظيف العميق', text: 'تنظيف معمق تحت اللثة، تحت تخدير موضعي عند الحاجة.' },
        { title: 'الجراحة عند الضرورة', text: 'ترقيع لتغطية جذر مكشوف، أو إعادة تشكيل اللثة لتناسق الابتسامة.' },
        { title: 'المتابعة', text: 'مراقبة منتظمة للحفاظ على لثة مستقرة على المدى الطويل.' },
      ],
      faq: [
        { q: 'هل نزيف اللثة خطير؟', a: 'إنه أول علامة على الالتهاب. إذا عولج مبكرًا يكون علاجه بسيطًا. لا تتوقفوا عن تنظيف أسنانكم، واستشيروا الطبيب.' },
        { q: 'هل ترقيع اللثة مؤلم؟', a: 'تتم العملية تحت تخدير موضعي. الحساسية في الأيام التالية طبيعية وتُخفَّف بالأدوية الموصوفة.' },
        { q: 'ما هي الابتسامة اللثوية؟', a: 'ابتسامة تُظهر شريطًا عريضًا من اللثة فوق الأسنان. حسب السبب، يمكن لجراحة اللثة أن تعيد توازن الابتسامة، أحيانًا بعد علاج تقويمي.' },
      ],
      meta: 'علاج اللثة في وهران: نزيف اللثة، انحسارها، ترقيع اللثة، تصحيح الابتسامة اللثوية. عيادة Oui Dental، إقامة حسناوي.',
    },
  },
  {
    slug: 'esthetique',
    practitioners: ['senoussaoui', 'bouras'],
    fr: {
      name: 'Esthétique du sourire',
      line: 'Facettes, composites et blanchiment pour corriger la forme, la couleur ou les espaces',
      title: 'Esthétique du sourire à Oran',
      intro:
        'Une dent tachée, cassée, trop courte ou un espace entre deux dents : l’esthétique dentaire corrige ces détails en gardant un sourire naturel. Le praticien choisit la solution qui préserve le plus possible vos dents.',
      forWho: [
        'Des dents de devant abîmées, ébréchées ou de forme irrégulière',
        'Des espaces entre les dents',
        'Une teinte ou des taches qui ne partent pas au détartrage',
        'Un sourire à harmoniser après un traitement orthodontique',
      ],
      steps: [
        { title: 'Analyse du sourire', text: 'Photos et examen pour définir ce qui peut être amélioré, et comment.' },
        { title: 'Choix de la solution', text: 'Composite (résine collée sur la dent) ou facettes (fines pellicules en céramique), selon votre cas.' },
        { title: 'Réalisation', text: 'Le composite se fait souvent en une séance. Les facettes demandent plusieurs rendez-vous.' },
        { title: 'Entretien', text: 'Brossage, contrôles et polissage pour garder l’éclat dans le temps.' },
      ],
      faq: [
        { q: 'Composite ou facette : quelle différence ?', a: 'Le composite est une résine modelée directement sur la dent, rapide et réparable. La facette est une fine pièce en céramique fabriquée sur mesure, plus résistante aux taches.' },
        { q: 'Faut-il limer les dents ?', a: 'Le moins possible. Pour un composite, souvent pas du tout. Pour une facette, une préparation légère peut être nécessaire : le praticien vous l’explique avant.' },
      ],
      meta: 'Esthétique dentaire à Oran : facettes, composites, dents abîmées ou espacées. Un sourire naturel au cabinet Oui Dental, Résidence Hasnaoui.',
    },
    ar: {
      name: 'تجميل الابتسامة',
      line: 'قشور وكومبوزيت وتبييض لتصحيح شكل الأسنان أو لونها أو الفراغات بينها',
      title: 'تجميل الابتسامة في وهران',
      intro:
        'سنّ متصبغة أو مكسورة أو قصيرة، أو فراغ بين سنّين: يصحح تجميل الأسنان هذه التفاصيل مع الحفاظ على ابتسامة طبيعية. يختار الطبيب الحل الذي يحافظ على أسنانكم قدر الإمكان.',
      forWho: [
        'أسنان أمامية متضررة أو مكسورة الحواف أو غير منتظمة الشكل',
        'فراغات بين الأسنان',
        'لون أو بقع لا تزول بإزالة الجير',
        'ابتسامة تحتاج إلى تنسيق بعد علاج تقويمي',
      ],
      steps: [
        { title: 'تحليل الابتسامة', text: 'صور وفحص لتحديد ما يمكن تحسينه وكيف.' },
        { title: 'اختيار الحل', text: 'كومبوزيت (راتنج يُلصق على السنّ) أو قشور (طبقات رقيقة من السيراميك) حسب حالتكم.' },
        { title: 'الإنجاز', text: 'الكومبوزيت غالبًا في جلسة واحدة. أما القشور فتتطلب عدة مواعيد.' },
        { title: 'العناية', text: 'تنظيف ومراقبة وتلميع للحفاظ على اللمعان مع الوقت.' },
      ],
      faq: [
        { q: 'ما الفرق بين الكومبوزيت والقشور؟', a: 'الكومبوزيت راتنج يُشكَّل مباشرة على السنّ، سريع وقابل للإصلاح. القشرة قطعة رقيقة من السيراميك تُصنع حسب المقاس، وهي أكثر مقاومة للتصبغ.' },
        { q: 'هل يجب برد الأسنان؟', a: 'بأقل قدر ممكن. في الكومبوزيت غالبًا لا. في القشور قد يلزم تحضير خفيف، ويشرحه لكم الطبيب مسبقًا.' },
      ],
      meta: 'تجميل الأسنان في وهران: قشور، كومبوزيت، أسنان متضررة أو متباعدة. ابتسامة طبيعية في عيادة Oui Dental، إقامة حسناوي.',
    },
  },
  {
    slug: 'protheses',
    practitioners: ['guerroudji', 'senoussaoui'],
    fr: {
      name: 'Prothèses',
      line: 'Couronnes en zircone, bridges, prothèses amovibles et prothèses sur implants',
      title: 'Prothèses dentaires à Oran',
      intro:
        'Une prothèse remplace une dent abîmée ou manquante pour retrouver la mastication et le sourire. Elle peut être fixe, comme une couronne ou un bridge, ou amovible, comme une prothèse complète. Posée sur des implants, une prothèse complète ne bouge plus.',
      forWho: [
        'Une dent très abîmée ou dévitalisée, à protéger par une couronne',
        'Une ou plusieurs dents manquantes entre deux dents solides (bridge)',
        'Des arcades sans dents, ou presque : prothèse complète',
        'Un dentier instable, à stabiliser sur implants',
      ],
      steps: [
        { title: 'Examen et choix', text: 'Le praticien vous présente les solutions possibles, fixes ou amovibles, et leur coût.' },
        { title: 'Empreintes', text: 'Elles permettent au laboratoire de fabriquer une prothèse à vos mesures.' },
        { title: 'Essayage', text: 'Contrôle de la forme, de la teinte et de la morsure avant la finition.' },
        { title: 'Pose et réglages', text: 'La prothèse est posée puis ajustée lors de contrôles.' },
      ],
      faq: [
        { q: 'Pourquoi la zircone ?', a: 'C’est une céramique très résistante et d’une teinte proche de la dent naturelle, sans métal visible au bord de la gencive.' },
        { q: 'Combien de temps pour s’habituer à une prothèse amovible ?', a: 'Quelques jours à quelques semaines. Les points de gêne se règlent lors des rendez-vous de contrôle.' },
        { q: 'Qu’est-ce qu’une prothèse sur implants amovible ?', a: 'Une prothèse complète qui se clipse sur des implants. Elle reste stable pendant les repas et s’enlève pour le nettoyage.' },
      ],
      meta: 'Prothèses dentaires à Oran : couronnes zircone, bridges, prothèses amovibles complètes, prothèses stabilisées sur implants. Cabinet Oui Dental, Résidence Hasnaoui.',
    },
    ar: {
      name: 'التركيبات',
      line: 'تيجان الزركونيا، الجسور، الأطقم المتحركة والأطقم على الزرعات',
      title: 'تركيبات الأسنان في وهران',
      intro:
        'تعوّض التركيبة سنًّا متضررة أو مفقودة لاستعادة المضغ والابتسامة. قد تكون ثابتة مثل التاج أو الجسر، أو متحركة مثل الطقم الكامل. وعند تثبيتها على زرعات لا يتحرك الطقم الكامل.',
      forWho: [
        'سنّ متضررة جدًا أو معالجة العصب تحتاج إلى حماية بتاج',
        'سنّ أو عدة أسنان مفقودة بين سنّين سليمتين (جسر)',
        'فكوك بدون أسنان أو شبه خالية: طقم كامل',
        'طقم غير ثابت يمكن تثبيته على زرعات',
      ],
      steps: [
        { title: 'الفحص والاختيار', text: 'يعرض عليكم الطبيب الحلول الممكنة، الثابتة أو المتحركة، وتكلفتها.' },
        { title: 'الطبعات', text: 'تسمح للمخبر بصنع تركيبة حسب مقاساتكم.' },
        { title: 'التجربة', text: 'مراقبة الشكل واللون والإطباق قبل اللمسات الأخيرة.' },
        { title: 'التركيب والضبط', text: 'تُركَّب التركيبة ثم تُضبط خلال مواعيد المراقبة.' },
      ],
      faq: [
        { q: 'لماذا الزركونيا؟', a: 'سيراميك شديد المقاومة بلون قريب من السنّ الطبيعية، دون معدن ظاهر عند حافة اللثة.' },
        { q: 'كم يلزم من الوقت للتعود على طقم متحرك؟', a: 'من بضعة أيام إلى بضعة أسابيع. نقاط الانزعاج تُعالج خلال مواعيد المراقبة.' },
        { q: 'ما هو الطقم المتحرك على الزرعات؟', a: 'طقم كامل يُثبَّت بمشابك على زرعات. يبقى ثابتًا أثناء الأكل ويُنزع للتنظيف.' },
      ],
      meta: 'تركيبات الأسنان في وهران: تيجان الزركونيا، الجسور، الأطقم الكاملة المتحركة والأطقم المثبتة على الزرعات. عيادة Oui Dental، إقامة حسناوي.',
    },
  },
  {
    slug: 'soins-conservateurs',
    practitioners: ['bouras'],
    fr: {
      name: 'Soins des dents',
      line: 'Caries, restaurations en composite, dévitalisation : garder ses dents naturelles',
      title: 'Soins des caries et restaurations à Oran',
      intro:
        'Soigner tôt, c’est garder sa dent. Une carie traitée à temps se répare avec un composite de la couleur de la dent. Quand l’infection atteint le nerf, une dévitalisation permet encore de conserver la dent.',
      forWho: [
        'Une dent sensible au froid, au chaud ou au sucré',
        'Une tache sombre, un trou ou un ancien plombage à remplacer',
        'Une douleur qui réveille la nuit : le nerf est peut-être atteint',
        'Un contrôle de routine, conseillé une fois par an',
      ],
      steps: [
        { title: 'Diagnostic', text: 'Examen et radiographie si nécessaire pour mesurer l’étendue de la carie.' },
        { title: 'Nettoyage de la carie', text: 'Sous anesthésie locale, le praticien retire la partie abîmée.' },
        { title: 'Restauration', text: 'Le composite est modelé couche par couche pour reproduire la forme de la dent.' },
        { title: 'Contrôle', text: 'Vérification de la morsure et conseils pour éviter de nouvelles caries.' },
      ],
      faq: [
        { q: 'Pourquoi un composite plutôt qu’un amalgame ?', a: 'Le composite a la couleur de la dent et se colle à elle, ce qui permet d’enlever moins de tissu sain.' },
        { q: 'Une dévitalisation fait-elle mal ?', a: 'Elle se fait sous anesthésie locale. Elle soulage justement la douleur due au nerf infecté.' },
      ],
      meta: 'Soins dentaires à Oran : caries, restaurations en composite, dévitalisation. Garder ses dents naturelles au cabinet Oui Dental, Résidence Hasnaoui.',
    },
    ar: {
      name: 'علاج الأسنان',
      line: 'التسوس، الترميم بالكومبوزيت، علاج العصب: الحفاظ على الأسنان الطبيعية',
      title: 'علاج التسوس وترميم الأسنان في وهران',
      intro:
        'العلاج المبكر يحافظ على السنّ. التسوس المعالج في وقته يُرمَّم بالكومبوزيت بلون السنّ. وعندما تصل العدوى إلى العصب، يسمح علاج العصب بالاحتفاظ بالسنّ.',
      forWho: [
        'سنّ حساسة للبارد أو الساخن أو السكر',
        'بقعة داكنة أو ثقب أو حشوة قديمة تحتاج إلى تغيير',
        'ألم يوقظكم في الليل: ربما وصل الالتهاب إلى العصب',
        'فحص دوري، يُنصح به مرة في السنة',
      ],
      steps: [
        { title: 'التشخيص', text: 'فحص وأشعة عند الحاجة لتحديد مدى التسوس.' },
        { title: 'إزالة التسوس', text: 'تحت تخدير موضعي، يزيل الطبيب الجزء المتضرر.' },
        { title: 'الترميم', text: 'يُشكَّل الكومبوزيت طبقة بعد طبقة لإعادة شكل السنّ.' },
        { title: 'المراقبة', text: 'التحقق من الإطباق ونصائح لتجنب تسوس جديد.' },
      ],
      faq: [
        { q: 'لماذا الكومبوزيت بدل الحشوة المعدنية؟', a: 'الكومبوزيت بلون السنّ ويلتصق بها، مما يسمح بإزالة قدر أقل من النسيج السليم.' },
        { q: 'هل علاج العصب مؤلم؟', a: 'يتم تحت تخدير موضعي، وهو بالذات ما يخفف الألم الناتج عن العصب الملتهب.' },
      ],
      meta: 'علاج الأسنان في وهران: التسوس، الترميم بالكومبوزيت، علاج العصب. الحفاظ على الأسنان الطبيعية في عيادة Oui Dental، إقامة حسناوي.',
    },
  },
  {
    slug: 'urgences',
    practitioners: [],
    urgent: true,
    fr: {
      name: 'Urgences dentaires',
      line: 'Douleur forte, dent cassée ou gonflement : appelez, on vous reçoit au plus vite',
      title: 'Urgence dentaire à Oran',
      intro:
        'Une douleur qui ne passe pas, une dent cassée ou une joue qui gonfle ne doivent pas attendre. Appelez le cabinet : nous vous donnons le premier créneau possible et vous disons quoi faire en attendant.',
      forWho: [
        'Une douleur forte ou qui réveille la nuit',
        'Une dent cassée, fêlée ou une couronne qui s’est décollée',
        'Un gonflement de la gencive ou de la joue',
        'Une dent déplacée ou sortie après un choc',
      ],
      steps: [
        { title: 'Appelez le cabinet', text: 'Décrivez ce qui se passe : nous évaluons l’urgence au téléphone.' },
        { title: 'En attendant', text: 'Froid sur la joue (jamais de chaud), antidouleur habituel en respectant la notice, pas d’aspirine si ça saigne.' },
        { title: 'Dent sortie après un choc', text: 'Tenez-la par la couronne, sans toucher la racine. Gardez-la dans du lait et venez tout de suite.' },
        { title: 'Au cabinet', text: 'Le praticien soulage la douleur et traite la cause, ou prépare la suite des soins.' },
      ],
      faq: [
        { q: 'La joue gonfle et j’ai de la fièvre ?', a: 'C’est peut-être un abcès. Appelez rapidement. Si vous avez du mal à avaler ou à respirer, allez aux urgences de l’hôpital.' },
        { q: 'Je dois prendre des antibiotiques avant de venir ?', a: 'Pas sans avis médical. Le praticien décide après examen.' },
      ],
      meta: 'Urgence dentaire à Oran : douleur, dent cassée, gonflement, dent sortie après un choc. Appelez le cabinet Oui Dental, Résidence Hasnaoui.',
    },
    ar: {
      name: 'طوارئ الأسنان',
      line: 'ألم شديد أو سنّ مكسورة أو انتفاخ: اتصلوا بنا لنستقبلكم في أقرب وقت',
      title: 'طوارئ الأسنان في وهران',
      intro:
        'الألم المستمر أو السنّ المكسورة أو انتفاخ الخد لا ينتظر. اتصلوا بالعيادة: نمنحكم أقرب موعد ممكن ونشرح لكم ما يجب فعله في الانتظار.',
      forWho: [
        'ألم شديد أو يوقظكم في الليل',
        'سنّ مكسورة أو متشققة أو تاج انفصل',
        'انتفاخ في اللثة أو الخد',
        'سنّ تحركت أو سقطت بعد صدمة',
      ],
      steps: [
        { title: 'اتصلوا بالعيادة', text: 'صفوا ما يحدث: نقيّم درجة الاستعجال عبر الهاتف.' },
        { title: 'في الانتظار', text: 'كمادات باردة على الخد (وليس ساخنة أبدًا)، مسكّن معتاد حسب النشرة، ولا أسبرين في حالة النزيف.' },
        { title: 'سنّ سقطت بعد صدمة', text: 'أمسكوها من التاج دون لمس الجذر. احفظوها في الحليب وتعالوا فورًا.' },
        { title: 'في العيادة', text: 'يخفف الطبيب الألم ويعالج السبب، أو يحضّر لمواصلة العلاج.' },
      ],
      faq: [
        { q: 'الخد منتفخ ولديّ حمى؟', a: 'قد يكون خراجًا. اتصلوا بسرعة. إذا وجدتم صعوبة في البلع أو التنفس، توجهوا إلى استعجالات المستشفى.' },
        { q: 'هل يجب أن آخذ مضادًا حيويًا قبل المجيء؟', a: 'ليس دون رأي طبي. يقرر الطبيب بعد الفحص.' },
      ],
      meta: 'طوارئ الأسنان في وهران: ألم، سنّ مكسورة، انتفاخ، سنّ سقطت بعد صدمة. اتصلوا بعيادة Oui Dental، إقامة حسناوي.',
    },
  },
];

export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug);
