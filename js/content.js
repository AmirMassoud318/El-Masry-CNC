/* =====================================================================
   EL MASRY - CNC  |  ملف البيانات
   ---------------------------------------------------------------------
   ده الملف الوحيد اللي محتاج تعدّله في الغالب.
   - غيّر الكلام اللي بين علامات "..." بس، وسيب الفواصل والأقواس زي ما هي.
   - لو سبت حاجة فاضية ""، الموقع هيعرضها كمربع برتقالي (بيانات ناقصة).
   ===================================================================== */
const SITE = {

  /* ---------- بيانات التواصل ---------- */
  // رقم الواتساب: بكود مصر 20 من غير + ومن غير الصفر الأول. مثال: "201012345678"
  whatsapp: "201115718844",
  // رقم التليفون زي ما عايزه يظهر. مثال: "+20 101 234 5678"
  phone: "+20 111 571 8844",
  address_ar: "",            // مثال: "المنطقة الصناعية، العاشر من رمضان"
  address_en: "",            // Example: "Industrial Zone, 10th of Ramadan"
  hours_ar: "كل يوم من 9 الصبح لـ 9 بالليل، ما عدا الأحد (إجازة)",              // مثال: "السبت للخميس، 9 الصبح لـ 6 المسا"
  hours_en: "Every day 9 AM to 9 PM, closed Sunday",              // Example: "Sat to Thu, 9 am to 6 pm"
  map_link: "",              // لينك جوجل ماب للورشة (اختياري)

  /* ---------- صورة الواجهة (اختياري) ----------
     لو حطيت صورة هنا هتظهر بدل الرسمة اللي فوق. مثال: "images/hero.jpg" */
  hero_image: "",

  /* ---------- فيديو (اختياري) ----------
     حط الفيديو في فولدر videos واكتب اسمه هنا. مثال: "videos/workshop.mp4"
     الأفضل MP4 وحجمه أقل من 20 ميجا. */
  video: "",
  video_poster: "",          // صورة تظهر قبل تشغيل الفيديو، مثال: "images/video-cover.jpg"

  /* ---------- صور الشغل ----------
     حط الصور في فولدر images بنفس الأسماء دي (أو غيّر الاسم هنا).
     تقدر تزوّد أو تشيل صور: كل سطر = صورة. */
  photos: [
    { file: "images/work-1.jpg", ar: "", en: "" },
    { file: "images/work-2.jpg", ar: "", en: "" },
    { file: "images/work-3.jpg", ar: "", en: "" },
    { file: "images/work-4.jpg", ar: "", en: "" },
    { file: "images/work-5.jpg", ar: "", en: "" },
  ],

  /* ---------- الخدمات ----------
     لما تجيب ماكينة جديدة (فريزة مثلا)، انسخ سطر وزوّد الخدمة الجديدة هنا.
     icon واحدة من: turn, mill, drill, thread, sample, drawing, groove, batch */
  services: [
    { icon: "turn",    ar: "خراطة CNC",            en: "CNC turning",              ar_text: "أعمدة، جلب، بوشات، فلنشات، وأي قطعة دوّارة بمقاسات مضبوطة.", en_text: "Shafts, sleeves, bushings, flanges and any round part to size." },
    { icon: "mill",    ar: "سطوح ومجاري على القطعة المخروطة", en: "Flats and slots on turned parts", ar_text: "سطوح للمسامير، سداسي ومربع، ومجاري خوابير بالعدد الدوّارة ⁦(Live Tools)⁩ والقطعة على المخرطة.", en_text: "Flats for set screws, hex and square forms, and keyways with live tools, without leaving the lathe." },
    { icon: "drill",   ar: "تخريم وقلاووظ",        en: "Drilling and tapping",     ar_text: "ثقوب جانبية وخارج المركز وعلى دايرة تقسيم، وقلاووظ داخلي، على القطع المخروطة.", en_text: "Cross holes, off-center holes and bolt circles, plus tapped holes, on turned parts." },
    { icon: "thread",  ar: "قلاووظ خارجي",         en: "External threading",       ar_text: "قلاووظ متري وبوصة على الأعمدة والمسامير الخاصة.", en_text: "Metric and inch threads on shafts and special bolts." },
    { icon: "sample",  ar: "تصنيع من عيّنة",         en: "Made from a sample",       ar_text: "مفيش رسمة؟ ابعت العيّنة ونطلع مقاساتها وننتج منها الكمية اللي محتاجها.", en_text: "No drawing? Send a sample; we take its dimensions and produce the quantity you need." },
    { icon: "drawing", ar: "شغل حسب الرسمة",       en: "Made to drawing",          ar_text: "ابعت رسمتك أو ملفك، ونشغّلها بالمقاسات والتفاوتات المطلوبة.", en_text: "Send your drawing or file and we machine it to its dimensions and tolerances." },
    { icon: "groove",  ar: "مجاري وخوابير",        en: "Grooves and keyways",      ar_text: "مجاري أورينج، مجاري خوابير، سلبات وشطفات.", en_text: "O-ring grooves, keyways, undercuts and chamfers." },
    { icon: "batch",   ar: "إنتاج كمّي ومتكرر",      en: "Production and repeat orders", ar_text: "كميات بنفس الدقة في كل قطعة، ونقدر نكرر نفس الطلب في أي وقت.", en_text: "Batches with the same accuracy on every part, repeatable whenever you reorder." },
  ],

  /* ---------- ليه تشتغل معانا ---------- */
  why: [
    { ar: "دقة في المقاسات",      en: "Accurate dimensions",    ar_text: "تشغيل CNC ومراجعة مقاسات قبل التسليم.", en_text: "CNC machining with dimensional checks before delivery." },
    { ar: "من الرسمة أو العيّنة",  en: "From drawing or sample", ar_text: "مفيش رسمة؟ ابعت القطعة القديمة ونطلع مقاساتها.", en_text: "No drawing? Send the old part and we take its dimensions." },
    { ar: "تكرار مضبوط",           en: "Consistent batches",     ar_text: "القطعة الأخيرة في الطلبية زي الأولى بالظبط.", en_text: "The last part in the order matches the first." },
    { ar: "سعر وميعاد واضحين",     en: "Clear price and date",   ar_text: "عرض سعر مكتوب وميعاد تسليم قبل ما نبدأ.", en_text: "A written quote and delivery date before we start." },
  ],

  /* ---------- الخامات (color = لون الدايرة) ----------
     materials_confirmed: خليها true لما تتأكد من القايمة، عشان المربع البرتقالي يختفي */
  materials_confirmed: true,
  materials: [
    { ar: "حديد صلب (كربون ستيل)",   en: "Carbon steel",            color: "#8a929c" },
    { ar: "صلب سبائكي",             en: "Alloy steel",             color: "#6f7885" },
    { ar: "استانلس ستيل",           en: "Stainless steel",         color: "#c9ced6" },
    { ar: "حديد زهر",               en: "Cast iron",               color: "#5b6068" },
    { ar: "ألومنيوم",               en: "Aluminium",               color: "#dfe3e8" },
    { ar: "نحاس أصفر",              en: "Brass",                   color: "#d9a93a" },
    { ar: "نحاس أحمر",              en: "Copper",                  color: "#c06a3c" },
    { ar: "برونز",                  en: "Bronze",                  color: "#a8773a" },
    { ar: "نايلون",                 en: "Nylon",                   color: "#f2efe6" },
    { ar: "تفلون",                  en: "PTFE (Teflon)",           color: "#ffffff" },
    { ar: "بولي أسيتال (ديلرين)",    en: "POM (Delrin)",            color: "#2b2f36" },
  ],

  /* ---------- خطوات الطلب ---------- */
  steps: [
    { ar: "ابعت الرسمة أو العيّنة", en: "Send a drawing or sample", ar_text: "صورة رسمة، ملف، أو حتى صورة القطعة القديمة مع المقاسات.", en_text: "A drawing, a file, or a photo of the old part with dimensions." },
    { ar: "نراجع ونسعّر",          en: "We review and quote",       ar_text: "بنحدد الخامة وطريقة التشغيل ونبعتلك السعر وميعاد التسليم.", en_text: "We pick material and process and send price and delivery date." },
    { ar: "نشغّل القطعة",          en: "We machine it",             ar_text: "خراطة CNC والعدد الدوّارة ⁦(Live Tools)⁩ في نفس التثبيتة، مع مراجعة المقاسات.", en_text: "CNC turning and live tooling in one setup, with dimensional checks." },
    { ar: "استلام",               en: "Pick up or delivery",       ar_text: "تستلم من الورشة أو نتفق على التوصيل.", en_text: "Collect from the workshop or arrange delivery." },
  ],
};
