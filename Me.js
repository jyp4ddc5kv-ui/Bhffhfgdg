// بيانات السور للقارئ عبد الباسط
const surahsAbdulbasit = [
    { 
        name: "الفاتحة", 
        audio: "https://cdn.islamic.network/quran/audio/128/ar.abdulsamad/1.mp3",
        ayahs: 7,
        revelation: "مكية",
        category: "أم القرآن"
    },
    { 
        name: "البقرة", 
        audio: "https://cdn.islamic.network/quran/audio/128/ar.abdulsamad/2.mp3",
        ayahs: 286,
        revelation: "مدنية",
        category: "أطول السور"
    },
    { 
        name: "آل عمران", 
        audio: "https://cdn.islamic.network/quran/audio/128/ar.abdulsamad/3.mp3",
        ayahs: 200,
        revelation: "مدنية",
        category: "سور مدنية"
    },
    { 
        name: "النساء", 
        audio: "https://cdn.islamic.network/quran/audio/128/ar.abdulsamad/4.mp3",
        ayahs: 176,
        revelation: "مدنية",
        category: "سور مدنية"
    },
    { 
        name: "المائدة", 
        audio: "https://cdn.islamic.network/quran/audio/128/ar.abdulsamad/5.mp3",
        ayahs: 120,
        revelation: "مدنية",
        category: "سور مدنية"
    },
    { 
        name: "الأنعام", 
        audio: "https://cdn.islamic.network/quran/audio/128/ar.abdulsamad/6.mp3",
        ayahs: 165,
        revelation: "مكية",
        category: "سور مكية"
    },
    { 
        name: "الأعراف", 
        audio: "https://cdn.islamic.network/quran/audio/128/ar.abdulsamad/7.mp3",
        ayahs: 206,
        revelation: "مكية",
        category: "سور مكية"
    },
    { 
        name: "الأنفال", 
        audio: "https://cdn.islamic.network/quran/audio/128/ar.abdulsamad/8.mp3",
        ayahs: 75,
        revelation: "مدنية",
        category: "سور مدنية"
    },
    { 
        name: "التوبة", 
        audio: "https://cdn.islamic.network/quran/audio/128/ar.abdulsamad/9.mp3",
        ayahs: 129,
        revelation: "مدنية",
        category: "سور مدنية"
    },
    { 
        name: "يونس", 
        audio: "https://cdn.islamic.network/quran/audio/128/ar.abdulsamad/10.mp3",
        ayahs: 109,
        revelation: "مكية",
        category: "سور مكية"
    }
];

// بيانات السور للقارئ المنشاوي
const surahsMinshawi = [
    { 
        name: "الفاتحة", 
        audio: "https://cdn.islamic.network/quran/audio/128/ar.minshawi/1.mp3",
        ayahs: 7,
        revelation: "مكية",
        category: "أم القرآن"
    },
    { 
        name: "البقرة", 
        audio: "https://cdn.islamic.network/quran/audio/128/ar.minshawi/2.mp3",
        ayahs: 286,
        revelation: "مدنية",
        category: "أطول السور"
    },
    { 
        name: "آل عمران", 
        audio: "https://cdn.islamic.network/quran/audio/128/ar.minshawi/3.mp3",
        ayahs: 200,
        revelation: "مدنية",
        category: "سور مدنية"
    },
    { 
        name: "النساء", 
        audio: "https://cdn.islamic.network/quran/audio/128/ar.minshawi/4.mp3",
        ayahs: 176,
        revelation: "مدنية",
        category: "سور مدنية"
    },
    { 
        name: "المائدة", 
        audio: "https://cdn.islamic.network/quran/audio/128/ar.minshawi/5.mp3",
        ayahs: 120,
        revelation: "مدنية",
        category: "سور مدنية"
    },
    { 
        name: "الأنعام", 
        audio: "https://cdn.islamic.network/quran/audio/128/ar.minshawi/6.mp3",
        ayahs: 165,
        revelation: "مكية",
        category: "سور مكية"
    },
    { 
        name: "الأعراف", 
        audio: "https://cdn.islamic.network/quran/audio/128/ar.minshawi/7.mp3",
        ayahs: 206,
        revelation: "مكية",
        category: "سور مكية"
    },
    { 
        name: "الأنفال", 
        audio: "https://cdn.islamic.network/quran/audio/128/ar.minshawi/8.mp3",
        ayahs: 75,
        revelation: "مدنية",
        category: "سور مدنية"
    },
    { 
        name: "التوبة", 
        audio: "https://cdn.islamic.network/quran/audio/128/ar.minshawi/9.mp3",
        ayahs: 129,
        revelation: "مدنية",
        category: "سور مدنية"
    },
    { 
        name: "يونس", 
        audio: "https://cdn.islamic.network/quran/audio/128/ar.minshawi/10.mp3",
        ayahs: 109,
        revelation: "مكية",
        category: "سور مكية"
    }
];

// بيانات الأدعية
const duas = [
    {
        title: "دعاء الفجر",
        text: "اللهم إني أصبحت أشهدك، وأشهد حملة عرشك، وملائكتك وجميع خلقك، أنك أنت الله لا إله إلا أنت وحدك لا شريك لك، وأن محمداً عبدك ورسولك.",
        reference: "رواه أبو داود"
    },
    {
        title: "دعاء بعد الصلاة",
        text: "أستغفر الله (3 مرات)، اللهم أنت السلام ومنك السلام تباركت يا ذا الجلال والإكرام. لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير.",
        reference: "متفق عليه"
    },
    {
        title: "دعاء السفر",
        text: "سبحان الذي سخر لنا هذا وما كنا له مقرنين، وإنا إلى ربنا لمنقلبون. اللهم إنا نسألك في سفرنا هذا البر والتقوى، ومن العمل ما ترضى.",
        reference: "رواه مسلم"
    },
    {
        title: "دعاء الهم والغم",
        text: "لا إله إلا الله العظيم الحليم، لا إله إلا الله رب العرش العظيم، لا إله إلا الله رب السماوات ورب الأرض ورب العرش الكريم.",
        reference: "متفق عليه"
    },
    {
        title: "دعاء الاستيقاظ من النوم",
        text: "الحمد لله الذي أحيانا بعد ما أماتنا وإليه النشور. الحمد لله الذي رد علي روحي، وعافاني في جسدي، وأذن لي بذكره.",
        reference: "رواه البخاري"
    },
    {
        title: "دعاء دخول المسجد",
        text: "أعوذ بالله العظيم، وبوجهه الكريم، وسلطانه القديم، من الشيطان الرجيم. بسم الله، والصلاة والسلام على رسول الله. اللهم افتح لي أبواب رحمتك.",
        reference: "رواه أبو داود"
    }
];

// بيانات الأذكار
const dhikrPhrases = [
    "سبحان الله",
    "الحمد لله", 
    "الله أكبر",
    "لا إله إلا الله",
    "لا حول ولا قوة إلا بالله",
    "أستغفر الله",
    "سبحان الله وبحمده",
    "سبحان الله العظيم"
];

// أوقات الصلاة
const prayerTimes = {
    fajr: "04:45",
    dhuhr: "12:15",
    asr: "15:45",
    maghrib: "18:30",
    isha: "20:00"
};

// بيانات المحتوى الإسلامي
const islamicContent = [
    {
        title: "الأخلاق في الإسلام",
        content: "الأخلاق هي أساس بناء المجتمعات، وقد جعل الإسلام التحلي بالأخلاق الحسنة من علامات الإيمان. قال رسول الله ﷺ: 'أكمل المؤمنين إيماناً أحسنهم خلقاً'.",
        icon: "fas fa-heart"
    },
    {
        title: "فضل الصيام",
        content: "الصيام ليس مجرد امتناع عن الطعام والشراب، بل هو مدرسة للتقوى والتحكم في الشهوات. قال تعالى: 'يا أيها الذين آمنوا كتب عليكم الصيام كما كتب على الذين من قبلكم لعلكم تتقون'.",
        icon: "fas fa-moon"
    },
    {
        title: "الزكاة وفضلها",
        content: "الزكاة تطهر النفس من الشح وتنمي المال وتقوي الروابط الاجتماعية. وهي الركن الثالث من أركان الإسلام، وتعد حقاً للفقراء في أموال الأغنياء.",
        icon: "fas fa-hand-holding-heart"
    }
];