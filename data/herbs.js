// 🌿 قاعدة بيانات الأعشاب - أنت تضيف المحتوى هنا
export const herbsData = {
    // TODO: أضف هنا بيانات الأعشاب
    // النموذج:
    // "herb_key": {
    //     "arabic_name": "الاسم العربي",
    //     "latin_name": "الاسم اللاتيني",
    //     "other_names": ["اسماء", "بديلة"],
    //     "traditional_use": "الاستخدام التقليدي",
    //     "main_compounds": ["مركب1", "مركب2"],
    //     "chemical_details": "تفاصيل كيميائية",
    //     "family": "الفصيلة",
    //     "dosage": "الجرعة",
    //     "safety_warning": "تحذير",
    //     "contraindications": ["مانع1", "مانع2"],
    //     "clinical_finding": {
    //         "result": "نتيجة الدراسة",
    //         "source_url": "رابط الدراسة"
    //     }
    // }
    

    "أندروغرافيس": {
        "arabic_name": "أندروغرافيس",
        "chemical_details": "المادة النشطة أندروغرافوليد تمتلك خصائص قوية مضادة للالتهاب والفيروسات",
        "clinical_finding": {
          "result": "فعالية عالية في تقليل شدة أعراض نزلات البرد والتهاب اللوزتين",
          "source_name": "pubmed",
          "source_url": "https://pubmed.ncbi.nlm.nih.gov/15003940/"
        },
        "contraindications": [
          "استخدام الأدوية المسيلة للدم",
          "أمراض المناعة الذاتية"
        ],
        "dosage": "400 ملجم ثلاث مرات يومياً (للحالات الحادة)",
        "family": "acanthaceae",
        "latin_name": "andrographis paniculata",
        "main_compounds": [
          "andrographolides"
        ],
        "other_names": [
          "ملك المرارة",
          "إشنسا آسيا"
        ],
        "safety_warning": "طعمها شديد المرارة وقد تسبب طفح جلدي لبعض الأشخاص",
        "traditional_use": "علاج الحمى والتهابات الجهاز التنفسي والعدوى"
      },
      "إكليل الجبل": {
        "arabic_name": "إكليل الجبل",
        "chemical_details": "1-3% زيوت طيارة في الأوراق الجافة",
        "clinical_finding": {
          "result": "تحسن في التركيز والذاكرة مع استنشاق زيت إكليل الجبل",
          "source_name": "pubmed",
          "source_url": "https://pubmed.ncbi.nlm.nih.gov/22583598/"
        },
        "contraindications": [
          "الحمل (الزيت المركز)",
          "الصرع (الكافور قد يحفز النوبات)",
          "الأطفال (الزيت غير المخفف)"
        ],
        "dosage": "1-2 جم أوراق/كوب، لا يزيد عن 2 أكواب يومياً",
        "family": "lamiaceae",
        "latin_name": "rosmarinus officinalis",
        "main_compounds": [
          "rosmarinic acid",
          "1,8-cineole",
          "camphor"
        ],
        "other_names": [
          "روزماري",
          "حصالبان"
        ],
        "safety_warning": "",
        "traditional_use": "تنشيط الدورة الدموية وتحسين التركيز"
      },
      "الأشواجندا": {
        "arabic_name": "الأشواغاندا",
        "chemical_details": "1.5-2% ويثانوليدات",
        "clinical_finding": {
          "result": "تحسن في مستويات الكورتيزول وتخفيف الإجهاد",
          "source_name": "pubmed",
          "source_url": "https://pubmed.ncbi.nlm.nih.gov/31517876/"
        },
        "contraindications": [
          "الحمل",
          "أمراض المناعة الذاتية"
        ],
        "dosage": "300-600 مجم يومياً",
        "family": "solanaceae",
        "latin_name": "withania somnifera",
        "main_compounds": [
          "withanolides"
        ],
        "other_names": [
          "العبعب المنوم",
          "الجنسنج الهندي"
        ],
        "safety_warning": "",
        "traditional_use": "تخفيف الإجهاد وتحسين جودة النوم"
      },
      "البابونج": {
        "arabic_name": "البابونج",
        "chemical_details": "0.8-1.2% أبيجينين في الأزهار الجافة",
        "clinical_finding": {
          "result": "تحسن طفيف في جودة النوم والقلق",
          "source_name": "pubmed",
          "source_url": "https://pubmed.ncbi.nlm.nih.gov/26483209/"
        },
        "contraindications": [
          "حساسية الأقحوان أو النباتات النجمية",
          "الحمل (لا توجد أدلة كافية على السلامة)"
        ],
        "dosage": "حتى 3-4 أكواب شاي يومياً (كل كوب 2-3 جم)",
        "family": "asteraceae",
        "latin_name": "matricaria chamomilla",
        "main_compounds": [
          "apigenin",
          "bisabolol",
          "chamazulene"
        ],
        "other_names": [
          "بابونج ألماني",
          "شيح البابونج"
        ],
        "safety_warning": "تفاعل مع مميعات الدم (نظرياً)",
        "traditional_use": "الاسترخاء وتحسين النوم"
      },
      "البردقوش": {
        "arabic_name": "البردقوش",
        "chemical_details": "1-2% زيوت طيارة في الأوراق الجافة",
        "clinical_finding": {
          "result": "تخفيف آلام الدورة الشهرية مع شاي البردقوش",
          "source_name": "pubmed",
          "source_url": "https://pubmed.ncbi.nlm.nih.gov/30396628/"
        },
        "contraindications": [
          "الحمل (قد يحفز انقباضات الرحم)",
          "اضطرابات النزيف (نظرياً)"
        ],
        "dosage": "1-2 جم أوراق/كوب، حتى 3 أكواب يومياً",
        "family": "lamiaceae",
        "latin_name": "origanum majorana",
        "main_compounds": [
          "terpinen-4-ol",
          "sabinene",
          "linalool"
        ],
        "other_names": [
          "مردقوش",
          "مرقدوش"
        ],
        "safety_warning": "",
        "traditional_use": "تخفيف آلام الدورة الشهرية والهضم"
      },
      "البن الروبوستا": {
        "arabic_name": "بن الروبوستا",
        "chemical_details": "محتوى كافيين مرتفع (1.7-4%)، ضعف كمية مضادات الأكسدة (حمض الكلوروجينيك) مقارنة بالأرابيكا",
        "clinical_finding": {
          "result": "تأثير حراري أعلى (Thermogenic) يساعد في عملية التمثيل الغذائي وحرق الدهون",
          "source_name": "pubmed",
          "source_url": "https://pubmed.ncbi.nlm.nih.gov/30454304/"
        },
        "contraindications": [
          "مرضى الضغط المرتفع",
          "عدم انتظام ضربات القلب",
          "الحمل (يجب تقليل الكمية)"
        ],
        "dosage": "1-2 كوب يومياً (بسبب تركيز الكافيين العالي)",
        "family": "rubiaceae",
        "latin_name": "coffea canephora",
        "main_compounds": [
          "caffeine",
          "chlorogenic acid"
        ],
        "other_names": [
          "البن القوي"
        ],
        "safety_warning": "نسبة الكافيين العالية تزيد من احتمالية حدوث ارتداد مريئي واضطراب في النوم مقارنة بالأرابيكا",
        "traditional_use": "زيادة الطاقة البدنية، وتقوية الذاكرة قصيرة المدى"
      },
      "البن العربي (أرابيكا)": {
        "arabic_name": "البن العربي",
        "chemical_details": "محتوى كافيين منخفض (0.8-1.4%)، نسبة دهون وسكريات أعلى تعطي نكهة معقدة",
        "clinical_finding": {
          "result": "تقليل خطر الإصابة بالسكري من النوع الثاني وأمراض الكبد الدهنية",
          "source_name": "pubmed",
          "source_url": "https://pubmed.ncbi.nlm.nih.gov/28675360/"
        },
        "contraindications": [
          "اضطرابات القلق",
          "قرحة المعدة النشطة",
          "هشاشة العظام المتقدمة"
        ],
        "dosage": "3-4 أكواب يومياً (بحد أقصى 400 ملجم كافيين)",
        "family": "rubiaceae",
        "latin_name": "coffea arabica",
        "main_compounds": [
          "caffeine",
          "chlorogenic acid",
          "trigonelline"
        ],
        "other_names": [
          "خولاني",
          "هرري",
          "جبلية"
        ],
        "safety_warning": "الاستهلاك المفرط يؤدي للأرق وتسارع ضربات القلب؛ الكافيستول (في القهوة غير المفلترة) قد يرفع الكوليسترول",
        "traditional_use": "منبه للجهاز العصبي، مدر للبول، ومحسن للتركيز"
      },
      "التمر هندي": {
        "arabic_name": "التمر هندي",
        "chemical_details": "10-15% أحماض عضوية في اللب",
        "clinical_finding": {
          "result": "تحسن في حركة الأمعاء كملين خفيف",
          "source_name": "pubmed",
          "source_url": "https://pubmed.ncbi.nlm.nih.gov/27499186/"
        },
        "contraindications": [
          "لا توجد موانع في الاستخدام الغذائي المعتدل"
        ],
        "dosage": "الاستخدام الغذائي حسب الرغبة",
        "family": "fabaceae",
        "latin_name": "tamarindus indica",
        "main_compounds": [
          "tartaric acid",
          "malic acid"
        ],
        "other_names": [
          "حومر"
        ],
        "safety_warning": "",
        "traditional_use": "مشروب منعش وملين خفيف"
      },
      "التولسي": {
        "arabic_name": "التولسي",
        "chemical_details": "1-2% زيوت طيارة في الأوراق",
        "clinical_finding": {
          "result": "انخفاض في سكر الدم الصائم وبعد الأكل",
          "source_name": "pubmed",
          "source_url": "https://pubmed.ncbi.nlm.nih.gov/28853165/"
        },
        "contraindications": [
          "الحمل (قد يحفز انقباضات الرحم)",
          "انخفاض سكر الدم",
          "قبل العمليات الجراحية"
        ],
        "dosage": "300-600 مجم مستخلص أو 2-3 جم أوراق جافة",
        "family": "lamiaceae",
        "latin_name": "ocimum tenuiflorum",
        "main_compounds": [
          "eugenol",
          "ursolic acid",
          "linalool"
        ],
        "other_names": [
          "الريحان المقدس",
          "تولسي",
          "الريحان الحلو"
        ],
        "safety_warning": "",
        "traditional_use": "تقليل الإجهاد والقلق"
      },
      "الجنسنج السيبيري": {
        "arabic_name": "الجنسنج السيبيري",
        "chemical_details": "إليوثيروسيدات B و E أهم المركبات",
        "clinical_finding": {
          "result": "تقليل تكرار وشدة نزلات البرد",
          "source_name": "pubmed",
          "source_url": "https://pubmed.ncbi.nlm.nih.gov/20030413/"
        },
        "contraindications": [
          "الحمل والرضاعة",
          "ارتفاع ضغط الدم الشديد",
          "أمراض المناعة الذاتية"
        ],
        "dosage": "300-400 مجم مستخلص معياري (0.8% إليوثيروسيدات)",
        "family": "araliaceae",
        "latin_name": "eleutherococcus senticosus",
        "main_compounds": [
          "eleutherosides",
          "eleutherans",
          "lignans"
        ],
        "other_names": [
          "إليوثيرو",
          "جنسنج الشيح",
          "جذور الشيح"
        ],
        "safety_warning": "",
        "traditional_use": "زيادة القدرة على التحمل ومقاومة الإجهاد"
      },
      "الجنسنج الكوري": {
        "arabic_name": "الجنسنج الكوري",
        "chemical_details": "جينسينوسيد Rb1 و Rg1 أهم المؤشرات الحيوية للنوعية",
        "clinical_finding": {
          "result": "تحسن في الوظيفة الإدراكية والإرهاق العقلي",
          "source_name": "pubmed",
          "source_url": "https://pubmed.ncbi.nlm.nih.gov/30088336/"
        },
        "contraindications": [
          "الحمل والرضاعة",
          "ارتفاع ضغط الدم غير المسيطر عليه",
          "الأرق الشديد",
          "الأطفال"
        ],
        "dosage": "200-400 مجم مستخلص معياري (4-7% جينسينوسيدات)",
        "family": "araliaceae",
        "latin_name": "panax ginseng",
        "main_compounds": [
          "ginsenosides",
          "betulinic acid",
          "polyacetylenes"
        ],
        "other_names": [
          "الجنسنج الآسيوي",
          "الجنسنج الحقيقي",
          "الجنسنج الأحمر (عند التبخير)"
        ],
        "safety_warning": "",
        "traditional_use": "زيادة الطاقة ومقاومة الإجهاد"
      },
      "الجنكة": {
        "arabic_name": "الجنكة",
        "chemical_details": "المستخلصات المعيارية: 24% فلاڤونويدات، 6% تربين لاكتونات",
        "clinical_finding": {
          "result": "تحسن في الوظائف المعرفية لدى مرضى الخرف الوعائي",
          "source_name": "pubmed",
          "source_url": "https://pubmed.ncbi.nlm.nih.gov/25943687/"
        },
        "contraindications": [
          "اضطرابات النزيف",
          "قبل العمليات الجراحية (أسبوعين)",
          "الصرع (نظرياً)",
          "الحمل والرضاعة"
        ],
        "dosage": "120-240 مجم مستخلص معياري يومياً",
        "family": "ginkgoaceae",
        "latin_name": "ginkgo biloba",
        "main_compounds": [
          "flavonoid glycosides",
          "terpene lactones",
          "ginkgolic acids"
        ],
        "other_names": [
          "شجرة المعبد",
          "شجرة الحياة",
          "جنكو"
        ],
        "safety_warning": "",
        "traditional_use": "تحسين الذاكرة والتركيز"
      },
      "الجوتوكولا": {
        "arabic_name": "الجوتوكولا",
        "chemical_details": "المستخلصات المعيارية: 8% تريتربينويدات",
        "clinical_finding": {
          "result": "تحسن في المزاج والذاكرة لدى كبار السن",
          "source_name": "pubmed",
          "source_url": "https://pubmed.ncbi.nlm.nih.gov/27059077/"
        },
        "contraindications": [
          "الحمل (قد يحفز الإجهاض)",
          "حساسية للنباتات الخيمية"
        ],
        "dosage": "500-1000 مجم مستخلص يومياً أو 2-3 جم أوراق مجففة",
        "family": "apiaceae",
        "latin_name": "centella asiatica",
        "main_compounds": [
          "triterpenoids",
          "saponins",
          "flavonoids"
        ],
        "other_names": [
          "السنمكة",
          "نبات النمر",
          "جوتو كولا"
        ],
        "safety_warning": "",
        "traditional_use": "تحسين صحة الجلد وعلاج الندوب"
      },
      "الجيمنيما": {
        "arabic_name": "الجيمنيما",
        "chemical_details": "أحماض الجيمنيما تمنع ارتباط جزيئات السكر بمستقبلات التذوق",
        "clinical_finding": {
          "result": "تثبيط امتصاص الجلوكوز مع تحسين إفراز الإنسولين الداخلي",
          "source_name": "pubmed",
          "source_url": "https://pubmed.ncbi.nlm.nih.gov/11733079/"
        },
        "contraindications": [
          "الجراحة المخطط لها",
          "حالات هبوط السكر"
        ],
        "dosage": "200-400 ملجم مرتين يومياً",
        "family": "apocynaceae",
        "latin_name": "gymnema sylvestre",
        "main_compounds": [
          "gymnemic acids",
          "gurmarin"
        ],
        "other_names": [
          "جيدمار",
          "مدمرة السكر"
        ],
        "safety_warning": "خطر الهبوط الحاد في السكر عند دمجها مع الأدوية الكيميائية",
        "traditional_use": "تقليل الرغبة في الحلويات وعلاج السكري"
      },
      "الحبهان": {
        "arabic_name": "الهيل",
        "chemical_details": "4-8% زيوت طيارة في البذور",
        "clinical_finding": {
          "result": "تحسن في أعراض عسر الهضم مع مستخلص الهيل",
          "source_name": "pubmed",
          "source_url": "https://pubmed.ncbi.nlm.nih.gov/31573323/"
        },
        "contraindications": [
          "حصوات المرارة (قد يحفز إفراز الصفراء)",
          "حساسية للنباتات الزنجبيلية"
        ],
        "dosage": "1-2 جم بذور يومياً (تقريباً 5-10 ثمرات)",
        "family": "zingiberaceae",
        "latin_name": "elettaria cardamomum",
        "main_compounds": [
          "1,8-cineole",
          "alpha-terpinyl acetate",
          "limonene"
        ],
        "other_names": [
          "حبهان",
          "هيل أخضر"
        ],
        "safety_warning": "",
        "traditional_use": "تحسين الهضم وإزالة رائحة الفم"
      },
      "الحرمل": {
        "arabic_name": "الحرمل",
        "chemical_details": "2-4% قلويدات في البذور",
        "clinical_finding": {
          "result": "تأثيرات مثبطة لأنزيم MAO وتأثيرات هلوسة",
          "source_name": "pubmed",
          "source_url": "https://pubmed.ncbi.nlm.nih.gov/28644001/"
        },
        "contraindications": [
          "الاستخدام الداخلي ممنوع تماماً",
          "الحمل والرضاعة",
          "أمراض القلب والكبد والكلى",
          "الاضطرابات النفسية",
          "التفاعل مع أي أدوية أخرى (خاصة مضادات الاكتئاب)"
        ],
        "dosage": "غير موصى به داخلياً بأي جرعة",
        "family": "nitrariaceae",
        "latin_name": "peganum harmala",
        "main_compounds": [
          "harmaline",
          "harmine",
          "harmol"
        ],
        "other_names": [
          "حُرْمَل",
          "غلس"
        ],
        "safety_warning": "نبات سام، نطاق أمان ضيق جداً، استخدامه الداخلي قد يكون قاتلاً",
        "traditional_use": "استخدامات شعبية خطيرة وغير موصى بها"
      },
      "الحلبة": {
        "arabic_name": "الحلبة",
        "chemical_details": "20-30% ألياف ذائبة، 1-3% سابونينات حسب المصدر",
        "clinical_finding": {
          "result": "تحسن معتدل في سكر الدم",
          "source_name": "pubmed",
          "source_url": "https://pubmed.ncbi.nlm.nih.gov/24676415/"
        },
        "contraindications": [
          "الحمل بجرعات كبيرة (أكثر من 25 جم/يوم)"
        ],
        "dosage": "5-25 جم يومياً من البذور حسب التحمل",
        "family": "fabaceae",
        "latin_name": "trigonella foenum-graecum",
        "main_compounds": [
          "saponins",
          "4-hydroxyisoleucine"
        ],
        "other_names": [
          "حلبة بلدي"
        ],
        "safety_warning": "رائحة مميزة للعرق والبول",
        "traditional_use": "الدعم الغذائي وتنظيم سكر الدم"
      },
      "الحناء": {
        "arabic_name": "الحناء",
        "chemical_details": "1-2% لاوسون (الصبغة الطبيعية)",
        "clinical_finding": {
          "result": "فعالية في علاج القدم الرياضي (الفطريات)",
          "source_name": "pubmed",
          "source_url": "https://pubmed.ncbi.nlm.nih.gov/17323304/"
        },
        "contraindications": [
          "الحمل (على البطن - نظرياً)",
          "الأطفال تحت سنتين",
          "حساسية معروفة للحناء"
        ],
        "dosage": "الاستخدام الخارجي فقط",
        "family": "lythraceae",
        "latin_name": "lawsonia inermis",
        "main_compounds": [
          "lawsone",
          "gallic acid",
          "tannins"
        ],
        "other_names": [
          "الرقان",
          "اليرناء",
          "الهناء"
        ],
        "safety_warning": "",
        "traditional_use": "علاج فطريات الجلد والأظافر"
      },
      "الخرفيش": {
        "arabic_name": "الخرفيش",
        "chemical_details": "70-80% سليمارين في المستخلصات المعيارية",
        "clinical_finding": {
          "result": "تحسن في وظائف الكبد لدى مرضى الكبد الدهني غير الكحولي",
          "source_name": "pubmed",
          "source_url": "https://pubmed.ncbi.nlm.nih.gov/32308568/"
        },
        "contraindications": [
          "حساسية للنباتات النجمية",
          "سرطان الثدي الحساس للهرمونات (نظرياً)"
        ],
        "dosage": "420-600 مجم سليمارين يومياً مقسمة على 2-3 جرعات",
        "family": "asteraceae",
        "latin_name": "silybum marianum",
        "main_compounds": [
          "silymarin",
          "silybin",
          "silydianin"
        ],
        "other_names": [
          "شوك الحليب",
          "شوك مريم",
          "حرشف بري"
        ],
        "safety_warning": "",
        "traditional_use": "حماية الكبد ودعم وظائفه"
      },
      "الروديولا": {
        "arabic_name": "الروديولا",
        "chemical_details": "مركبات فينول جليكوسيدات تعمل كمكيفات عصبية (Adaptogens)",
        "clinical_finding": {
          "result": "تحسن ملحوظ في حالات الإرهاق الذهني والقدرة على التركيز تحت الضغط",
          "source_name": "pubmed",
          "source_url": "https://pubmed.ncbi.nlm.nih.gov/28367055/"
        },
        "contraindications": [
          "اضطراب ثنائي القطب",
          "تداخل مع مضادات الاكتئاب"
        ],
        "dosage": "200-600 ملجم يومياً",
        "family": "crassulaceae",
        "latin_name": "rhodiola rosea",
        "main_compounds": [
          "rosavins",
          "salidroside"
        ],
        "other_names": [
          "الجذر الذهبي",
          "جذر القطب الشمالي"
        ],
        "safety_warning": "قد تسبب الأرق إذا تم تناولها ليلاً",
        "traditional_use": "زيادة التحمل البدني ومقاومة الإجهاد"
      },
      "الريحان": {
        "arabic_name": "الريحان",
        "chemical_details": "0.5-1.5% زيوت طيارة، التركيب يختلف حسب الصنف",
        "clinical_finding": {
          "result": "تحسن في أعراض عسر الهضم مع مستخلص الريحان",
          "source_name": "pubmed",
          "source_url": "https://pubmed.ncbi.nlm.nih.gov/28349381/"
        },
        "contraindications": [
          "الحمل (الزيت المركز والإستراغول)",
          "اضطرابات النزيف (نظرياً)"
        ],
        "dosage": "الاستخدام الغذائي: حسب الرغبة، العلاجي: 1-2 جم أوراق جافة/كوب",
        "family": "lamiaceae",
        "latin_name": "ocimum basilicum",
        "main_compounds": [
          "linalool",
          "estragole",
          "eugenol"
        ],
        "other_names": [
          "حبق",
          "ريحان الملك"
        ],
        "safety_warning": "",
        "traditional_use": "دعم الهضم والتخلص من الغازات"
      },
      "الزعتر": {
        "arabic_name": "الزعتر الشائع",
        "chemical_details": "20-60% ثيمول في الزيت العطري",
        "clinical_finding": {
          "result": "تحسن أعراض التهاب الشعب الهوائية مع شراب يحتوي على الزعتر",
          "source_name": "pubmed",
          "source_url": "https://pubmed.ncbi.nlm.nih.gov/21785664/"
        },
        "contraindications": [
          "الحمل (الزيت المركز)",
          "الاستخدام الداخلي للزيت غير المخفف"
        ],
        "dosage": "1-2 جم أوراق/كوب، حتى 3 أكواب يومياً",
        "family": "lamiaceae",
        "latin_name": "thymus vulgaris",
        "main_compounds": [
          "thymol",
          "carvacrol"
        ],
        "other_names": [
          "زعتر",
          "صعتر"
        ],
        "safety_warning": "",
        "traditional_use": "دعم الجهاز التنفسي والسعال"
      },
      "الزعتر البري": {
        "arabic_name": "الزعتر البري",
        "chemical_details": "1-2% زيوت طيارة في الأوراق الجافة",
        "clinical_finding": {
          "result": "تأثير مضاد للبكتيريا والفطريات مشابه للزعتر الشائع",
          "source_name": "pubmed",
          "source_url": "https://pubmed.ncbi.nlm.nih.gov/30396628/"
        },
        "contraindications": [
          "الحمل (الزيت المركز)",
          "الاستخدام الداخلي للزيت غير المخفف"
        ],
        "dosage": "1-2 جم أوراق/كوب، حتى 3 أكواب يومياً",
        "family": "lamiaceae",
        "latin_name": "thymus serpyllum",
        "main_compounds": [
          "thymol",
          "carvacrol",
          "p-cymene"
        ],
        "other_names": [
          "زعتر بري",
          "زعتر الصخور"
        ],
        "safety_warning": "",
        "traditional_use": "دعم الجهاز التنفسي والهضمي"
      },
      "الزعفران": {
        "arabic_name": "الزعفران",
        "chemical_details": "2-4% كروسيتين في الزعفران الجاف",
        "clinical_finding": {
          "result": "تحسن في أعراض الاكتئاب الخفيف إلى المتوسط",
          "source_name": "pubmed",
          "source_url": "https://pubmed.ncbi.nlm.nih.gov/31006898/"
        },
        "contraindications": [
          "الحمل (جرعات عالية قد تحفز الإجهاض)",
          "اضطراب ثنائي القطب",
          "انخفاض ضغط الدم"
        ],
        "dosage": "30-50 مجم زعفران يومياً (5-10 خيوط)",
        "family": "iridaceae",
        "latin_name": "crocus sativus",
        "main_compounds": [
          "crocin",
          "safranal",
          "picrocrocin"
        ],
        "other_names": [
          "الذهب الأحمر",
          "الزعفران الحقيقي"
        ],
        "safety_warning": "",
        "traditional_use": "تحسين المزاج وتخفيف الاكتئاب الخفيف"
      },
      "الزنجبيل": {
        "arabic_name": "الزنجبيل",
        "chemical_details": "يحتوي الزنجبيل الطازج بشكل رئيسي على الـ Gingerols، وعند تجفيفه أو تعريضه للحرارة، يتحول الـ Gingerol إلى Shogaol وهو مركب أكثر حرارة وقوة في التأثير المضاد للالتهاب.",
        "clinical_finding": {
          "result": "فعالية عالية تضاهي بعض الأدوية الكيميائية في تقليل الغثيان الناتج عن الحمل، العلاج الكيميائي، والعمليات الجراحية، بالإضافة إلى تقليل آلام المفاصل (Osteoarthritis).",
          "source_name": "pubmed",
          "source_url": "https://pubmed.ncbi.nlm.nih.gov/24490949/"
        },
        "contraindications": [
          "قرحة المعدة النشطة",
          "حصوات المرارة (لأنه يحفز إفراز الصفراء)",
          "قبل العمليات الجراحية (يقلل تجمع الصفائح الدموية)"
        ],
        "dosage": "1-2 جم من المسحوق المجفف يومياً، أو ما يعادل 4-10 جم من الجذور الطازجة.",
        "family": "zingiberaceae",
        "latin_name": "zingiber officinale",
        "main_compounds": [
          "gingerols",
          "shogaols",
          "zingerone",
          "paradols"
        ],
        "other_names": [
          "زنجبيل طازج",
          "جنزبيل"
        ],
        "safety_warning": "الجرعات العالية جداً قد تسبب تهيجاً في الجهاز الهضمي أو حموضة (Heartburn).",
        "traditional_use": "علاج البرد، تنشيط الدورة الدموية، تخفيف آلام العضلات، وعلاج عسر الهضم."
      },
      "السمسم": {
        "arabic_name": "السمسم",
        "chemical_details": "45-55% زيت، 20-25% بروتين",
        "clinical_finding": {
          "result": "تحسن في مستوى مضادات الأكسدة في الدم مع استهلاك بذور السمسم",
          "source_name": "pubmed",
          "source_url": "https://pubmed.ncbi.nlm.nih.gov/30213690/"
        },
        "contraindications": [
          "حساسية السمسم",
          "حصوات أكسالات الكالسيوم (يحتوي على أوكسالات)"
        ],
        "dosage": "الاستخدام الغذائي آمن (15-50 جم يومياً)",
        "family": "pedaliaceae",
        "latin_name": "sesamum indicum",
        "main_compounds": [
          "sesamin",
          "sesamolin",
          "tocopherols"
        ],
        "other_names": [
          "جلجلان",
          "سِمْسِم"
        ],
        "safety_warning": "",
        "traditional_use": "غذاء داعم للصحة العامة"
      },
      "السنامكي": {
        "arabic_name": "السنامكي",
        "chemical_details": "2-5% سينوسيدات في الأوراق الجافة",
        "clinical_finding": {
          "result": "فعالية وأمان كملين للإمساك المزمن",
          "source_name": "pubmed",
          "source_url": "https://pubmed.ncbi.nlm.nih.gov/28295124/"
        },
        "contraindications": [
          "الاستخدام المزمن",
          "أمراض الأمعاء الالتهابية (كرون، قولون تقرحي)",
          "انسداد معوي",
          "الجفاف",
          "الحمل والرضاعة (إلا تحت إشراف طبي)",
          "أمراض الكلى والقلب"
        ],
        "dosage": "0.5-2 جم أوراق/كوب، مرة يومياً",
        "family": "fabaceae",
        "latin_name": "senna alexandrina",
        "main_compounds": [
          "sennosides"
        ],
        "other_names": [
          "سنا مكي",
          "عصا السنا"
        ],
        "safety_warning": "الاعتماد عليه يسبب كسل القولون",
        "traditional_use": "الإمساك المؤقت"
      },
      "الشبت": {
        "arabic_name": "الشبت",
        "chemical_details": "3-4% زيوت طيارة في البذور الجافة",
        "clinical_finding": {
          "result": "تقليل شدة مغص الرضع مع ماء غريب يحتوي على بذور الشبت",
          "source_name": "pubmed",
          "source_url": "https://pubmed.ncbi.nlm.nih.gov/24884967/"
        },
        "contraindications": [
          "الحمل (زيت بذور الشبت المركز)",
          "الأطفال تحت 6 أشهر (إلا تحت إشراف طبي)",
          "حساسية للنباتات الخيمية"
        ],
        "dosage": "الكبار: 1-2 جم بذور/كوب، الرضع: 0.5 جم/كوب (للأطفال فوق 6 أشهر)",
        "family": "apiaceae",
        "latin_name": "anethum graveolens",
        "main_compounds": [
          "carvone",
          "limonene",
          "apiol"
        ],
        "other_names": [
          "الشبت البستاني",
          "الشبت الأخضر (للأوراق)"
        ],
        "safety_warning": "",
        "traditional_use": "مغص الرضع والانتفاخ عند الكبار"
      },
      "الشمر": {
        "arabic_name": "الشمر",
        "chemical_details": "50-80% أنيثول في الزيت العطري",
        "clinical_finding": {
          "result": "تحسن مغص الرضع مع شاي الشمر",
          "source_name": "pubmed",
          "source_url": "https://pubmed.ncbi.nlm.nih.gov/24894907/"
        },
        "contraindications": [
          "الحمل (الزيت المركز)",
          "الأطفال تحت 6 أشهر (إلا تحت إشراف طبي)",
          "حساسية للنباتات الخيمية"
        ],
        "dosage": "1-2 جم بذور/كوب للكبار، 0.5 جم/كوب للأطفال فوق 6 أشهر",
        "family": "apiaceae",
        "latin_name": "foeniculum vulgare",
        "main_compounds": [
          "anethole",
          "fenchone",
          "estragole"
        ],
        "other_names": [
          "سنوت",
          "رازيانج"
        ],
        "safety_warning": "زيت الشمر المركز قد يكون ساماً",
        "traditional_use": "الانتفاخ ومغص الرضع"
      },
      "الشيزاندرا": {
        "arabic_name": "الشيزاندرا",
        "chemical_details": "الشيزاندرين B أهم مركب فعال",
        "clinical_finding": {
          "result": "تحسن في الوظائف الذهنية والإرهاق",
          "source_name": "pubmed",
          "source_url": "https://pubmed.ncbi.nlm.nih.gov/26055043/"
        },
        "contraindications": [
          "الصرع (قد يخفض عتبة النوبة)",
          "الحمل (قد يحفز انقباضات الرحم)"
        ],
        "dosage": "500-1500 مجم مستخلص أو 1.5-6 جم ثمار مجففة",
        "family": "schisandraceae",
        "latin_name": "schisandra chinensis",
        "main_compounds": [
          "schisandrins",
          "gomisin",
          "lignans"
        ],
        "other_names": [
          "عشبة الخمس نفضات",
          "وو وي زي (الصيني)"
        ],
        "safety_warning": "",
        "traditional_use": "حماية الكبد ودعم وظائفه"
      },
      "الصبار": {
        "arabic_name": "الصبار",
        "chemical_details": "يختلف حسب الجزء المستخدم",
        "clinical_finding": {
          "result": "تسريع التئام الحروق من الدرجة الثانية",
          "source_name": "pubmed",
          "source_url": "https://pubmed.ncbi.nlm.nih.gov/25237376/"
        },
        "contraindications": [
          "أمراض الأمعاء الالتهابية",
          "البواسير النازفة",
          "الحمل والرضاعة (اللاتكس)",
          "أمراض الكلى (اللاتكس)"
        ],
        "dosage": "الهلام الداخلي: 50-200 مل يومياً، اللاتكس: تجنب الاستخدام المنتظم",
        "family": "asphodelaceae",
        "latin_name": "aloe vera",
        "main_compounds": [
          "mannose polymers",
          "aloins",
          "barbaloin"
        ],
        "other_names": [
          "ألوفيرا",
          "صبر حقيقي",
          "ألوي"
        ],
        "safety_warning": "الهلام الداخلي (الشفاف) آمن، اللحاء الأصفر (اللاتكس) سام وملين قوي",
        "traditional_use": "علاج الحروق والجروح (خارجي)"
      },
      "العرقسوس": {
        "arabic_name": "العرقسوس",
        "chemical_details": "2-15% غليسيريزين في الجذور الجافة",
        "clinical_finding": {
          "result": "تحسن أعراض عسر الهضم والتهاب المعدة",
          "source_name": "pubmed",
          "source_url": "https://pubmed.ncbi.nlm.nih.gov/27134392/"
        },
        "contraindications": [
          "ارتفاع ضغط الدم",
          "أمراض القلب والكلى",
          "الحمل والرضاعة",
          "نقص بوتاسيوم الدم"
        ],
        "dosage": "أقل من 100 مجم غليسيريزين يومياً (تقريباً 1-2 جم من الجذور)",
        "family": "fabaceae",
        "latin_name": "glycyrrhiza glabra",
        "main_compounds": [
          "glycyrrhizin"
        ],
        "other_names": [
          "سوس"
        ],
        "safety_warning": "الجرعات العالية أو الاستخدام المطول مرتبط بآثار جانبية خطيرة (ارتفاع ضغط الدم، نقص بوتاسيوم)",
        "traditional_use": "تهدئة المعدة والجهاز التنفسي"
      },
      "العشرق": {
        "arabic_name": "العشرق",
        "chemical_details": "1-2% أنثراكينونات في القرون",
        "clinical_finding": {
          "result": "تأثير مُليّن خفيف إلى متوسط",
          "source_name": "pubmed",
          "source_url": "https://pubmed.ncbi.nlm.nih.gov/29291690/"
        },
        "contraindications": [
          "الاستخدام المتكرر أو المزمن",
          "أمراض الأمعاء الالتهابية",
          "الحمل والرضاعة",
          "الأطفال تحت 12 سنة"
        ],
        "dosage": "2-5 جم قرون/كوب، مرة يومياً",
        "family": "fabaceae",
        "latin_name": "cassia fistula",
        "main_compounds": [
          "anthraquinones"
        ],
        "other_names": [
          "خيار شنبر",
          "عصا الذهب"
        ],
        "safety_warning": "",
        "traditional_use": "إمساك خفيف"
      },
      "الفلفل": {
        "arabic_name": "الفلفل",
        "chemical_details": "2-4% زيوت طيارة",
        "clinical_finding": {
          "result": "تحسين امتصاص الكركمين عند تناوله مع البيبيرين",
          "source_name": "pubmed",
          "source_url": "https://pubmed.ncbi.nlm.nih.gov/32101246/"
        },
        "contraindications": [
          "قرحة المعدة النشطة",
          "ارتجاع مريئي شديد",
          "التفاعل مع بعض الأدوية (قد يزيد امتصاصها)"
        ],
        "dosage": "الاستخدام الغذائي آمن (حتى 5-10 جم يومياً)",
        "family": "piperaceae",
        "latin_name": "piper nigrum",
        "main_compounds": [
          "piperine",
          "piperettine",
          "sabinene"
        ],
        "other_names": [
          "فلفل أسود",
          "فلفل أبيض"
        ],
        "safety_warning": "",
        "traditional_use": "تحفيز الهضم وتحسين امتصاص العناصر الغذائية"
      },
      "القرفة": {
        "arabic_name": "القرفة",
        "chemical_details": "60-75% سينامالدهيد في الزيت العطري",
        "clinical_finding": {
          "result": "تحسن طفيف في سكر الدم",
          "source_name": "pubmed",
          "source_url": "https://pubmed.ncbi.nlm.nih.gov/24019277/"
        },
        "contraindications": [
          "أمراض الكبد",
          "الحمل بجرعات عالية"
        ],
        "dosage": "1-2 جم يومياً",
        "family": "lauraceae",
        "latin_name": "cinnamomum verum",
        "main_compounds": [
          "cinnamaldehyde",
          "eugenol"
        ],
        "other_names": [
          "دارسين"
        ],
        "safety_warning": "التأثير السريري محدود، القرفة الصينية (كاسيا) تحتوي كومارين قد يؤثر على الكبد",
        "traditional_use": "دعم الهضم وتنظيم السكر"
      },
      "القرنفل": {
        "arabic_name": "القرنفل",
        "chemical_details": "70-85% أوجينول في الزيت",
        "clinical_finding": {
          "result": "تأثير مسكن ومضاد للبكتيريا",
          "source_name": "pubmed",
          "source_url": "https://pubmed.ncbi.nlm.nih.gov/20383465/"
        },
        "contraindications": [
          "الأطفال",
          "الاستخدام الفموي المباشر للزيت المركز"
        ],
        "dosage": "استخدام موضعي مخفف فقط",
        "family": "myrtaceae",
        "latin_name": "syzygium aromaticum",
        "main_compounds": [
          "eugenol"
        ],
        "other_names": [
          "مسمار"
        ],
        "safety_warning": "زيت القرنفل المركز قد يسبب حروقاً للأغشية المخاطية",
        "traditional_use": "آلام الأسنان"
      },
      "القسط الهندي": {
        "arabic_name": "القسط الهندي",
        "chemical_details": "0.5-2% زيوت طيارة في الجذور",
        "clinical_finding": {
          "result": "نشاط مضاد للالتهاب ومضاد للسرطان (في المختبر)",
          "source_name": "pubmed",
          "source_url": "https://pubmed.ncbi.nlm.nih.gov/29023015/"
        },
        "contraindications": [
          "الحمل (قد يحفز انقباضات الرحم)",
          "حساسية للنباتات النجمية",
          "الأطفال"
        ],
        "dosage": "0.5-1 جم مسحوق يومياً، لفترة محدودة",
        "family": "asteraceae",
        "latin_name": "saussurea costus",
        "main_compounds": [
          "costunolide",
          "dehydrocostus lactone"
        ],
        "other_names": [
          "عود القسط",
          "كُشْت"
        ],
        "safety_warning": "",
        "traditional_use": "دعامة تقليدية للجهاز التنفسي والهضمي"
      },
      "القطب الأرضي": {
        "arabic_name": "القطب الأرضي",
        "chemical_details": "صابونين ستيرويدي يعزز مستويات أكسيد النيتريك الوعائي",
        "clinical_finding": {
          "result": "تحسين الوظيفة والرغبة الجنسية لدى الرجال والنساء المصابين بالسكري",
          "source_name": "pubmed",
          "source_url": "https://pubmed.ncbi.nlm.nih.gov/27255456/"
        },
        "contraindications": [
          "تضخم البروستاتا الحميد",
          "سرطان البروستاتا"
        ],
        "dosage": "250-1000 ملجم يومياً",
        "family": "zygophyllaceae",
        "latin_name": "tribulus terrestris",
        "main_compounds": [
          "protodioscin",
          "saponins"
        ],
        "other_names": [
          "الحسك",
          "الشرشر"
        ],
        "safety_warning": "قد تسبب حرقة معدة؛ يفضل تناولها مع وجبات دسمة",
        "traditional_use": "مدر للبول ومنشط بدني عام"
      },
      "الكافا كافا": {
        "arabic_name": "الكافا كافا",
        "chemical_details": "30-70% كافالاكتونات في المستخلصات",
        "clinical_finding": {
          "result": "فعالية عالية في علاج القلق مقارنة بالعلاج الوهمي",
          "source_name": "pubmed",
          "source_url": "https://pubmed.ncbi.nlm.nih.gov/12777199/"
        },
        "contraindications": [
          "أمراض الكبد أو تاريخ لها",
          "الحمل والرضاعة",
          "الاكتئاب الشديد",
          "مرض باركنسون",
          "مع أدوية أخرى للكبد"
        ],
        "dosage": "غير موصى به عموماً، إذا استخدم: 60-120 مجم كافالاكتونات يومياً",
        "family": "piperaceae",
        "latin_name": "piper methysticum",
        "main_compounds": [
          "kavalactones",
          "kavain",
          "dihydrokavain"
        ],
        "other_names": [
          "الكافا",
          "الفلفل المسكر",
          "عشبة الهدوء"
        ],
        "safety_warning": "مرتبطة بتلف الكبد في حالات عديدة، ممنوعة في عدة دول",
        "traditional_use": "علاج القلق والتوتر (بتحذيرات)"
      },
    "الكراوية": {
        "arabic_name": "الكراوية",
        "latin_name": "carum carvi",
        "other_names": ["كراويا", "الكمون الملكي"],
        "family": "apiaceae",
        "main_compounds": [
          "carvone",
          "limonene",
          "dihydrocarvone",
          "alpha-terpinyl acetate"
        ],
        "chemical_details": "تحتوي البذور على زيت طيار بنسبة 3-7%، يهيمن عليه مركب 'الكارفون' (Carvone) الذي يمنحها التأثير الطارد للغازات، مع وجود آثار لمركبات الإسترات التي تساعد في إرخاء العضلات الملساء.",
        "clinical_finding": {
          "result": "فعالية مثبتة في علاج متلازمة القولون العصبي (IBS) وعسر الهضم الوظيفي، خاصة عند دمجها مع زيت النعناع.",
          "source_name": "pubmed",
          "source_url": "https://pubmed.ncbi.nlm.nih.gov/26366755/"
        },
        "safety_warning": "الاستخدام المفرط للزيت المركز قد يسبب حكة جلدية أو طفحاً لدى ذوي البشرة الحساسة.",
        "traditional_use": "علاج المغص والانتفاخ لدى الرضع، تحسين الهضم، ومدرة للحليب لدى المرضعات.",
        "dosage": "الأطفال: 0.5-1 جم يومياً (كقوع)؛ الكبار: 1-3 جم يومياً من البذور المسحوقة.",
        "contraindications": [
          "حصوات المرارة",
          "أمراض الكبد الشديدة",
          "الحمل (الجرعات العلاجية المركزة فقط)"
        ]
      },
      "الكركديه": {
        "arabic_name": "الكركديه",
        "chemical_details": "1.5-2.5% أحماض عضوية",
        "clinical_finding": {
          "result": "انخفاض ملحوظ في ضغط الدم لدى مرضى ارتفاع الضغط",
          "source_name": "pubmed",
          "source_url": "https://pubmed.ncbi.nlm.nih.gov/25875025/"
        },
        "contraindications": [
          "انخفاض ضغط الدم",
          "الحمل (قد يحفز انقباضات الرحم)",
          "أمراض الكلى (نظرياً بسبب الأوكسالات)"
        ],
        "dosage": "3 أكواب يومياً (كل كوب 2-3 جم)",
        "family": "malvaceae",
        "latin_name": "hibiscus sabdariffa",
        "main_compounds": [
          "hibiscin",
          "citric_acid",
          "tartaric acid"
        ],
        "other_names": [
          "الكركديه الأحمر",
          "غجر",
          "الروزيل"
        ],
        "safety_warning": "",
        "traditional_use": "خفض ضغط الدم المرتفع"
      },
      "الكركم": {
        "arabic_name": "الكركم",
        "chemical_details": "3-6% كركمينويدات في المسحوق الجاف",
        "clinical_finding": {
          "result": "تحسن في أعراض التهاب المفاصل الروماتويدي",
          "source_name": "pubmed",
          "source_url": "https://pubmed.ncbi.nlm.nih.gov/27533649/"
        },
        "contraindications": [
          "حصوات المرارة أو انسداد القنوات الصفراوية",
          "قرحة المعدة النشطة",
          "اضطرابات النزيف",
          "قبل العمليات الجراحية (أسبوعين)"
        ],
        "dosage": "500-2000 مجم مسحوق يومياً أو 200-500 مجم مستخلص معياري",
        "family": "zingiberaceae",
        "latin_name": "curcuma longa",
        "main_compounds": [
          "curcuminoids",
          "curcumin",
          "demethoxycurcumin"
        ],
        "other_names": [
          "الكركم الطويل",
          "عقدة صفراء",
          "الزعفران الهندي"
        ],
        "safety_warning": "",
        "traditional_use": "تقليل الالتهاب وآلام المفاصل"
      },
      "الكزبرة": {
        "arabic_name": "الكزبرة",
        "chemical_details": "0.1-0.5% زيوت طيارة في البذور، أقل في الأوراق",
        "clinical_finding": {
          "result": "تحسن في أعراض القولون العصبي مع مستخلص الكزبرة",
          "source_name": "pubmed",
          "source_url": "https://pubmed.ncbi.nlm.nih.gov/31657600/"
        },
        "contraindications": [
          "حساسية للنباتات الخيمية",
          "الحمل (لا توجد أدلة كافية على السلامة العلاجية)"
        ],
        "dosage": "الاستخدام الغذائي: حسب الرغبة، العلاجي: 1-3 جم بذور يومياً",
        "family": "apiaceae",
        "latin_name": "coriandrum sativum",
        "main_compounds": [
          "linalool",
          "geraniol",
          "borneol"
        ],
        "other_names": [
          "القزبر",
          "كسبرة"
        ],
        "safety_warning": "",
        "traditional_use": "دعم الهضم وإزالة المعادن الثقيلة"
      },
      "الكمون": {
        "arabic_name": "الكمون",
        "chemical_details": "2-5% زيوت طيارة في البذور",
        "clinical_finding": {
          "result": "تحسن في مؤشرات السكري والدهون لدى مرضى السكري النوع الثاني",
          "source_name": "pubmed",
          "source_url": "https://pubmed.ncbi.nlm.nih.gov/28115032/"
        },
        "contraindications": [
          "الحمل (جرعات علاجية)",
          "حصوات المرارة",
          "نزيف طمثي غزير"
        ],
        "dosage": "1-5 جم بذور يومياً",
        "family": "apiaceae",
        "latin_name": "cuminum cyminum",
        "main_compounds": [
          "cuminaldehyde",
          "pinene",
          "terpinene"
        ],
        "other_names": [
          "كمون مطروح",
          "كمون أخضر"
        ],
        "safety_warning": "",
        "traditional_use": "تحسين الهضم وتقليل الانتفاخ"
      },
      "اللافندر": {
        "arabic_name": "اللافندر",
        "chemical_details": "2-3% زيوت طيارة في الأزهار المجففة",
        "clinical_finding": {
          "result": "انخفاض ملحوظ في القلق قبل العمليات الجراحية مع استنشاق زيت اللافندر",
          "source_name": "pubmed",
          "source_url": "https://pubmed.ncbi.nlm.nih.gov/31294917/"
        },
        "contraindications": [
          "الحمل (خاصة الأشهر الثلاثة الأولى)",
          "الأطفال الصغار (تحت سنتين)",
          "حساسية لللافندر"
        ],
        "dosage": "استنشاق فقط (لا ينصح بالفموي دون إشراف)",
        "family": "lamiaceae",
        "latin_name": "lavandula angustifolia",
        "main_compounds": [
          "linalool",
          "linalyl acetate",
          "camphor"
        ],
        "other_names": [
          "الخزامى",
          "الضرم",
          "اللافندر الإنجليزي"
        ],
        "safety_warning": "",
        "traditional_use": "تخفيف القلق والتوتر (استنشاق)"
      },
      "الماكا": {
        "arabic_name": "الماكا",
        "chemical_details": "تختلف حسب اللون (الأسود، الأحمر، الأصفر)",
        "clinical_finding": {
          "result": "تحسن في الرغبة الجنسية لدى الرجال والنساء",
          "source_name": "pubmed",
          "source_url": "https://pubmed.ncbi.nlm.nih.gov/32342855/"
        },
        "contraindications": [
          "سرطان حساس للهرمونات (نظرياً)",
          "اضطرابات الغدة الدرقية (يحتوي على جليكوسينولات)"
        ],
        "dosage": "1500-3000 مجم مسحوق الجذور يومياً",
        "family": "brassicaceae",
        "latin_name": "lepidium meyenii",
        "main_compounds": [
          "macamides",
          "macaenes",
          "glucosinolates"
        ],
        "other_names": [
          "جنسنج بيرو",
          "الماكا البيروفية"
        ],
        "safety_warning": "",
        "traditional_use": "تحسين الخصوبة والرغبة الجنسية"
      },
      "المتة": {
        "arabic_name": "المتة",
        "chemical_details": "1-2% كافيين، بالإضافة إلى تركيز عالٍ من البوليفينولات المضادة للأكسدة",
        "clinical_finding": {
          "result": "تعزيز الأداء البدني واليقظة الذهنية وتحسين استقلاب الدهون",
          "source_name": "pubmed",
          "source_url": "https://pubmed.ncbi.nlm.nih.gov/22417517/"
        },
        "contraindications": [
          "اضطرابات ضربات القلب",
          "الأرق المزمن",
          "القلق المرضي"
        ],
        "dosage": "3-10 جم من الأوراق الجافة (نقع في ماء ساخن)",
        "family": "aquifoliaceae",
        "latin_name": "ilex paraguariensis",
        "main_compounds": [
          "caffeine",
          "theobromine",
          "chlorogenic acid"
        ],
        "other_names": [
          "شاي الباراغواي",
          "الذهب الأخضر"
        ],
        "safety_warning": "يجب تجنب شربها بدرجات حرارة عالية جداً (أعلى من 65 درجة مئوية) لتقليل خطر الإصابة بسرطان المريء",
        "traditional_use": "منبه للجهاز العصبي، مدر للبول، ومساعد على الهضم"
      },
      "المريمية": {
        "arabic_name": "المريمية",
        "chemical_details": "0.5-2.5% ثوجون في الأوراق الجافة",
        "clinical_finding": {
          "result": "تحسن في أعراض التهاب الحلق مع غرغرة المريمية",
          "source_name": "pubmed",
          "source_url": "https://pubmed.ncbi.nlm.nih.gov/23484441/"
        },
        "contraindications": [
          "الحمل والرضاعة (ممنوعة تماماً)",
          "الصرع والاضطرابات العصبية",
          "أمراض الكلى"
        ],
        "dosage": "1-2 جم أوراق/كوب، لا يزيد عن 3 أكواب يومياً",
        "family": "lamiaceae",
        "latin_name": "salvia officinalis",
        "main_compounds": [
          "thujone",
          "rosmarinic acid",
          "1,8-cineole"
        ],
        "other_names": [
          "قصعين",
          "شجيرة مريم",
          "المرمية",
          "سالفي"
        ],
        "safety_warning": "الثوجون مادة سامة عصبية، تحدد الجرعة الآمنة",
        "traditional_use": "التهاب الحلق ومشاكل الفم"
      },
      "المليسا": {
        "arabic_name": "المليسا",
        "chemical_details": "0.1-0.2% زيوت طيارة في الأوراق المجففة",
        "clinical_finding": {
          "result": "تحسن في أعراض القلق والتوتر",
          "source_name": "pubmed",
          "source_url": "https://pubmed.ncbi.nlm.nih.gov/25110873/"
        },
        "contraindications": [
          "أمراض الغدة الدرقية (قد يؤثر على وظيفتها نظرياً)",
          "الحمل (لا توجد أدلة كافية)"
        ],
        "dosage": "300-600 مجم مستخلص أو 1.5-4.5 جم أوراق جافة يومياً",
        "family": "lamiaceae",
        "latin_name": "melissa officinalis",
        "main_compounds": [
          "citronellal",
          "geraniol",
          "linalool"
        ],
        "other_names": [
          "الترنجان",
          "بلسم الليمون",
          "حشيشة النحل"
        ],
        "safety_warning": "",
        "traditional_use": "تخفيف القلق والتوتر"
      },
      "المورينجا": {
        "arabic_name": "المورينجا",
        "chemical_details": "تحتوي على جليكوسيدات الخردل (Isothiocyanates) التي تمتلك خصائص قوية مضادة للالتهابات والسرطان، مع تركيز فائق للمعادن والفيتامينات.",
        "clinical_finding": {
          "result": "تقليل ملحوظ في مستويات الجلوكوز والدهون في الدم وتحسين نشاط مضادات الأكسدة الكبدية",
          "source_name": "pubmed",
          "source_url": "https://pubmed.ncbi.nlm.nih.gov/25651614/"
        },
        "contraindications": [
          "الحمل (قد تسبب انقباضات رحمية)",
          "الأدوية المسيلة للدم مثل الوارفارين"
        ],
        "dosage": "5-10 جم من مسحوق الأوراق يومياً",
        "family": "moringaceae",
        "latin_name": "moringa oleifera",
        "main_compounds": [
          "isothiocyanates",
          "quercetin",
          "chlorogenic acid"
        ],
        "other_names": [
          "شجرة اليسار",
          "غصن البان",
          "الشجرة المعجزة"
        ],
        "safety_warning": "الجذور والقشور قد تحتوي على مواد سامة؛ يجب استهلاك الأوراق والبذور فقط. قد تزيد من سيولة الدم.",
        "traditional_use": "علاج فقر الدم، دعم الرضاعة الطبيعية، وتنقية المياه ببذورها"
      },
      "الناردين": {
        "arabic_name": "الناردين",
        "chemical_details": "0.5% حمض الفاليرينيك في المستخلصات المعيارية",
        "clinical_finding": {
          "result": "تحسن في جودة النوم وزمن الدخول في النوم",
          "source_name": "pubmed",
          "source_url": "https://pubmed.ncbi.nlm.nih.gov/20347389/"
        },
        "contraindications": [
          "الحمل والرضاعة",
          "الأطفال تحت 12 سنة",
          "أمراض الكبد الشديدة"
        ],
        "dosage": "300-600 مجم مستخلص قبل النوم",
        "family": "caprifoliaceae",
        "latin_name": "valeriana officinalis",
        "main_compounds": [
          "valerenic acid",
          "valerenal",
          "isovalerates"
        ],
        "other_names": [
          "حشيشة الهر",
          "سنبل الطيب البري",
          "فاليريان"
        ],
        "safety_warning": "",
        "traditional_use": "علاج الأرق وصعوبة النوم"
      },
      "النعناع": {
        "arabic_name": "النعناع الفلفلي",
        "chemical_details": "30-55% منتول في الزيت العطري",
        "clinical_finding": {
          "result": "تحسن أعراض القولون العصبي (خاصة الألم والانتفاخ)",
          "source_name": "pubmed",
          "source_url": "https://pubmed.ncbi.nlm.nih.gov/24100754/"
        },
        "contraindications": [
          "الارتجاع المعدي المريئي الشديد",
          "حصوات المرارة (الزيت قد يحفز إفراز الصفراء)"
        ],
        "dosage": "الشاي: 2-3 أكواب يومياً (1-2 جم/كوب)، الزيت: 0.2-0.4 مل 3 مرات/يوم في كبسولات مغلفة",
        "family": "lamiaceae",
        "latin_name": "mentha piperita",
        "main_compounds": [
          "menthol",
          "menthone"
        ],
        "other_names": [
          "نعناع فلفلي"
        ],
        "safety_warning": "",
        "traditional_use": "اضطرابات الهضم والقولون العصبي"
      },
      "الهندباء": {
        "arabic_name": "الهندباء",
        "chemical_details": "2-3% أحماض فينولية في الجذور",
        "clinical_finding": {
          "result": "زيادة تكرار التبول في غضون 5 ساعات من الاستهلاك",
          "source_name": "pubmed",
          "source_url": "https://pubmed.ncbi.nlm.nih.gov/19678785/"
        },
        "contraindications": [
          "حصوات المرارة (قد يحفز انقباضات مؤلمة)",
          "انسداد القناة الصفراوية",
          "أمراض الكلى",
          "حساسية للأقحوان"
        ],
        "dosage": "4-10 جم جذور مجففة يومياً أو 2-3 جم أوراق مجففة",
        "family": "asteraceae",
        "latin_name": "taraxacum officinale",
        "main_compounds": [
          "sesquiterpene lactones",
          "phenolic acids",
          "taraxasterol"
        ],
        "other_names": [
          "طرخشقون",
          "سنان الجمل",
          "هندابا"
        ],
        "safety_warning": "",
        "traditional_use": "إدرار البول وتنقية الجسم"
      },
      "اليانسون": {
        "arabic_name": "اليانسون",
        "chemical_details": "80-90% أنيثول في الزيت العطري",
        "clinical_finding": {
          "result": "تأثير طارد للغازات ومضاد للتقلصات",
          "source_name": "pubmed",
          "source_url": "https://pubmed.ncbi.nlm.nih.gov/28980183/"
        },
        "contraindications": [
          "الحمل (الاستخدام الغذائي آمن، العلاجي غير مثبت السلامة)",
          "حساسية للنباتات الخيمية",
          "سرطان حساس للهرمونات (نظرياً)"
        ],
        "dosage": "1-2 جم بذور/كوب، حتى 3 أكواب يومياً",
        "family": "apiaceae",
        "latin_name": "pimpinella anisum",
        "main_compounds": [
          "anethole",
          "estragole"
        ],
        "other_names": [
          "أنيسون"
        ],
        "safety_warning": "",
        "traditional_use": "تهدئة الجهاز الهضمي ومغص الأطفال"
      },
      "اليوكاليبتوس": {
        "arabic_name": "اليوكاليبتوس",
        "chemical_details": "1.5-3.5% زيوت طيارة في الأوراق الجافة",
        "clinical_finding": {
          "result": "تحسن في أعراض التهاب الشعب الهوائية الحاد",
          "source_name": "pubmed",
          "source_url": "https://pubmed.ncbi.nlm.nih.gov/27070225/"
        },
        "contraindications": [
          "الابتلاع الداخلي (سام)",
          "الأطفال تحت سنتين",
          "الحمل والرضاعة",
          "الصرع"
        ],
        "dosage": "الاستنشاق فقط (2-3 قطرات مخففة)",
        "family": "myrtaceae",
        "latin_name": "eucalyptus globulus",
        "main_compounds": [
          "eucalyptol",
          "alpha-pinene",
          "limonene"
        ],
        "other_names": [
          "الكينا",
          "شجرة الكافور",
          "شجرة الحمى"
        ],
        "safety_warning": "يُستخدم أساساً للاستنشاق وليس للابتلاع (سام عند البلع)",
        "traditional_use": "تخفيف أعراض البرد والتهاب الشعب الهوائية (استنشاق)"
      },
      "باكوبا مونيري": {
        "arabic_name": "باكوبا مونيري",
        "chemical_details": "تحتوي على الباكوسيدات التي تساعد في إصلاح الخلايا العصبية المتضررة",
        "clinical_finding": {
          "result": "تحسين ملحوظ في سرعة معالجة المعلومات البصرية والذاكرة والتعلم",
          "source_name": "pubmed",
          "source_url": "https://pubmed.ncbi.nlm.nih.gov/11498727/"
        },
        "contraindications": [
          "قرحة المعدة",
          "انسداد الأمعاء",
          "اضطرابات الغدة الدرقية"
        ],
        "dosage": "300 ملجم يومياً (مستخلص معاير 55%)",
        "family": "plantaginaceae",
        "latin_name": "bacopa monnieri",
        "main_compounds": [
          "bacosides A and B"
        ],
        "other_names": [
          "براهمي",
          "زوفا الماء"
        ],
        "safety_warning": "قد تسبب بطء في ضربات القلب أو اضطرابات في القناة الهضمية",
        "traditional_use": "تعزيز الذكاء والتركيز في الطب الهندي القديم"
      },
      "بذور الكتان": {
        "arabic_name": "بذور الكتان",
        "chemical_details": "أوميغا-3: 22 جم/100 جم بذور",
        "clinical_finding": {
          "result": "انخفاض في ضغط الدم لدى مرضى ارتفاع الضغط",
          "source_name": "pubmed",
          "source_url": "https://pubmed.ncbi.nlm.nih.gov/25740909/"
        },
        "contraindications": [
          "انسداد معوي",
          "انسداد مريئي",
          "أمراض نزفية"
        ],
        "dosage": "10-50 جم بذور مطحونة يومياً",
        "family": "linaceae",
        "latin_name": "linum usitatissimum",
        "main_compounds": [
          "alpha-linolenic acid",
          "secoisolariciresinol",
          "matairesinol"
        ],
        "other_names": [
          "زريعة الكتان",
          "كتان مزروع"
        ],
        "safety_warning": "",
        "traditional_use": "تحسين صحة القلب والأوعية الدموية"
      },
      "تونغكات علي": {
        "arabic_name": "تونغكات علي",
        "chemical_details": "يحتوي على مركبات الكواسينويد التي ترفع مستويات التستوستيرون الحر عبر تحريره من البروتينات الرابطة له (SHBG)",
        "clinical_finding": {
          "result": "تحسن ملحوظ في جودة الحيوانات المنوية، زيادة كتلة العضلات، وتقليل مستويات الكورتيزول (هرمون الإجهاد)",
          "source_name": "pubmed",
          "source_url": "https://pubmed.ncbi.nlm.nih.gov/23754792/"
        },
        "contraindications": [
          "سرطان البروستاتا الحساس للهرمونات",
          "أمراض الكلى المتقدمة",
          "توقف التنفس أثناء النوم"
        ],
        "dosage": "200-400 ملجم يومياً من المستخلص المعاير (نسبة 1:200)",
        "family": "simaroubaceae",
        "latin_name": "eurycoma longifolia",
        "main_compounds": [
          "eurycomanone",
          "quassinoids"
        ],
        "other_names": [
          "عكازة علي",
          "جيك",
          "لونج جاك"
        ],
        "safety_warning": "قد يسبب الأرق، والعدوانية البسيطة، أو ارتفاع درجة حرارة الجسم بسبب زيادة التمثيل الغذائي",
        "traditional_use": "منشط عام للجسم، زيادة الخصوبة، وعلاج الحمى والملاريا قديماً"
      },
      "جوزة الطيب": {
        "arabic_name": "جوزة الطيب",
        "chemical_details": "تحتوي على مركبات فينايل بروبانويد (Phenylpropanoids) مثل الميريستيسين، وهي مادة لها تأثيرات نفسية وعصبية قوية وتعمل كمثبط لإنزيم مونوأمين أكسيداز (MAO) بجرعات معينة.",
        "clinical_finding": {
          "result": "تمتلك خصائص مضادة للاكتئاب، ومسكنة للألم، ومضادة للميكروبات، كما أظهرت دراسات قدرتها على تحسين جودة النوم وتقليل القلق بجرعات منضبطة.",
          "source_name": "pubmed",
          "source_url": "https://pubmed.ncbi.nlm.nih.gov/17079314/"
        },
        "contraindications": [
          "الحمل (قد تسبب الإجهاض)",
          "مرضى الكبد",
          "الأطفال (حساسية مفرطة للميريستيسين)"
        ],
        "dosage": "كمية ضئيلة جداً (رشة بسيطة)؛ الجرعة الطبية العلاجية يجب أن تكون تحت إشراف متخصص ولا تتجاوز 250-500 ملجم.",
        "family": "myristicaceae",
        "latin_name": "myristica fragrans",
        "main_compounds": [
          "myristicin",
          "elemicin",
          "safrole",
          "trimyristin"
        ],
        "other_names": [
          "جوز الطيب",
          "نواة الطيب"
        ],
        "safety_warning": "الجرعات العالية (أكثر من 5-10 جم) قد تسبب تسمماً يسمى 'ذهان جوزة الطيب'، ويشمل الهلوسة، الغثيان، وتسارع ضربات القلب.",
        "traditional_use": "علاج اضطرابات الجهاز الهضمي، الأرق، وآلام المفاصل (دهان موضعي)."
      },
      "حبة البركة": {
        "arabic_name": "حبة البركة",
        "chemical_details": "0.1-0.5% ثيموكينون في البذور، 30-50% في الزيت",
        "clinical_finding": {
          "result": "تحسن في أعراض التهاب المفاصل الروماتويدي",
          "source_name": "pubmed",
          "source_url": "https://pubmed.ncbi.nlm.nih.gov/27070963/"
        },
        "contraindications": [
          "الحمل (لا توجد أدلة كافية على السلامة)",
          "اضطرابات النزيف"
        ],
        "dosage": "1-2 جم بذور يومياً أو 1-2 مل زيت",
        "family": "ranunculaceae",
        "latin_name": "nigella sativa",
        "main_compounds": [
          "thymoquinone"
        ],
        "other_names": [
          "الحبة السوداء",
          "الكمون الأسود"
        ],
        "safety_warning": "",
        "traditional_use": "دعم عام ومناعة"
      },
      "حشيشة الليمون": {
        "arabic_name": "حشيشة الليمون",
        "chemical_details": "65-85% سيترال في الزيت العطري",
        "clinical_finding": {
          "result": "تقليل ألم التهاب المفاصل مع زيت حشيشة الليمون الموضعي",
          "source_name": "pubmed",
          "source_url": "https://pubmed.ncbi.nlm.nih.gov/25824430/"
        },
        "contraindications": [
          "الحمل (لا توجد أدلة كافية على السلامة)",
          "حساسية للنباتات النجيلية"
        ],
        "dosage": "1-2 جم أوراق/كوب، حتى 3 أكواب يومياً",
        "family": "poaceae",
        "latin_name": "cymbopogon citratus",
        "main_compounds": [
          "citral"
        ],
        "other_names": [
          "ليمون جراس",
          "عشبة الليمون"
        ],
        "safety_warning": "",
        "traditional_use": "التهدئة الخفيفة ومشروب منعش"
      },
      "ذنب الخيل": {
        "arabic_name": "ذنب الخيل",
        "chemical_details": "السيليكا في صورة قابلة للامتصاص",
        "clinical_finding": {
          "result": "تأثير مدر للبول خفيف إلى متوسط",
          "source_name": "pubmed",
          "source_url": "https://pubmed.ncbi.nlm.nih.gov/24554524/"
        },
        "contraindications": [
          "أمراض الكلى",
          "أمراض القلب (نقص البوتاسيوم)",
          "الحمل والرضاعة"
        ],
        "dosage": "2-3 جم أعشاب مجففة/كوب، حتى 3 أكواب يومياً",
        "family": "equisetaceae",
        "latin_name": "equisetum arvense",
        "main_compounds": [
          "silica",
          "quercetin",
          "kaempferol"
        ],
        "other_names": [
          "كعيب",
          "حشيشة الكبد",
          "ذيل الحصان"
        ],
        "safety_warning": "",
        "traditional_use": "إدرار البول وتنقية المسالك البولية"
      },
      "زهرة الآلام": {
        "arabic_name": "زهرة الآلام",
        "chemical_details": "0.05-0.1% قلويدات إندولية",
        "clinical_finding": {
          "result": "فعالية في علاج القلق المعمم",
          "source_name": "pubmed",
          "source_url": "https://pubmed.ncbi.nlm.nih.gov/11679026/"
        },
        "contraindications": [
          "الحمل (قد يحفز انقباضات الرحم)",
          "أمراض الكلى أو الكبد",
          "التفاعل مع مثبطات MAO (نظرياً)"
        ],
        "dosage": "90-360 مجم مستخلص يومياً أو 0.5-2 جم عشبة جافة",
        "family": "passifloraceae",
        "latin_name": "passiflora incarnata",
        "main_compounds": [
          "kaempferol",
          "quercetin",
          "apigenin"
        ],
        "other_names": [
          "باسيفلورا",
          "زهرة العاطفة",
          "ماراكويا برية"
        ],
        "safety_warning": "",
        "traditional_use": "تخفيف القلق والتوتر"
      },
      "سبيرولينا": {
        "arabic_name": "سبيرولينا",
        "chemical_details": "فيكوسيانين: 100-150 مجم/جم في المنتجات الجيدة",
        "clinical_finding": {
          "result": "تحسن في ضغط الدم والدهون لدى مرضى ارتفاع الضغط",
          "source_name": "pubmed",
          "source_url": "https://pubmed.ncbi.nlm.nih.gov/26433766/"
        },
        "contraindications": [
          "البوالة الكيتونية (PKU) - تحتوي على فينيل ألانين",
          "أمراض المناعة الذاتية (قد يحفز المناعة)",
          "النساء الحوامل (يجب اختيار منتجات خالية من التلوث)"
        ],
        "dosage": "3-10 جم يومياً",
        "family": "cyanobacteria",
        "latin_name": "arthrospira platensis",
        "main_compounds": [
          "protein",
          "phycocyanin",
          "gamma-linolenic acid"
        ],
        "other_names": [
          "طحلب سبيرولينا",
          "الطحلب الأزرق المخضر"
        ],
        "safety_warning": "",
        "traditional_use": "مكمل غذائي متكامل"
      },
      "عشبة الطيور": {
        "arabic_name": "عشبة الطيور",
        "chemical_details": "تحتوي على صابونين ثلاثي التربين وفلافونيدات ومعادن مرتفعة",
        "clinical_finding": {
          "result": "خصائص مضادة للسمنة عبر تثبيط امتصاص الدهون والسكريات في الأمعاء",
          "source_name": "pubmed",
          "source_url": "https://pubmed.ncbi.nlm.nih.gov/21808544/"
        },
        "contraindications": [
          "الحمل والرضاعة",
          "حساسية تجاه الفصيلة القرنفلية"
        ],
        "dosage": "2-4 جم من العشبة المجففة كشاي",
        "family": "caryophyllaceae",
        "latin_name": "stellaria media",
        "main_compounds": [
          "saponins",
          "flavonoids",
          "vitamin C"
        ],
        "other_names": [
          "حشيشة القزاز",
          "نجمية"
        ],
        "safety_warning": "الاستهلاك المفرط قد يسبب اضطرابات هضمية بسبب الصابونين",
        "traditional_use": "علاج موضعي للحكة وتلطيف الالتهابات الجلدية"
      },
      "عشبة القمح": {
        "arabic_name": "عشبة القمح",
        "chemical_details": "كلوروفيل: 1% من الوزن الطازج",
        "clinical_finding": {
          "result": "تحسن في أعراض التهاب القولون التقرحي",
          "source_name": "pubmed",
          "source_url": "https://pubmed.ncbi.nlm.nih.gov/26150029/"
        },
        "contraindications": [
          "حساسية للغلوتين (رغم أن العشب خالٍ منه نظرياً)",
          "أمراض المناعة الذاتية"
        ],
        "dosage": "30-100 مل عصير يومياً أو 3-5 جم مسحوق",
        "family": "poaceae",
        "latin_name": "triticum aestivum (juvenile)",
        "main_compounds": [
          "chlorophyll",
          "amino acids",
          "superoxide dismutase"
        ],
        "other_names": [
          "عصير القمح الأخضر",
          "جراس ويت"
        ],
        "safety_warning": "",
        "traditional_use": "تنقية الدم وإزالة السموم"
      },
      "فطر ريشي": {
        "arabic_name": "فطر ريشي",
        "chemical_details": "يختلف حسب نوع الزراعة والعمر",
        "clinical_finding": {
          "result": "تحسن في جودة النوم والشعور بالراحة",
          "source_name": "pubmed",
          "source_url": "https://pubmed.ncbi.nlm.nih.gov/27547193/"
        },
        "contraindications": [
          "أمراض المناعة الذاتية النشطة",
          "بعد زراعة الأعضاء",
          "الحمل والرضاعة (لا توجد دراسات كافية)"
        ],
        "dosage": "1-3 جم مسحوق أو 500-1500 مجم مستخلص",
        "family": "ganodermataceae",
        "latin_name": "ganoderma lucidum",
        "main_compounds": [
          "beta-glucans",
          "ganoderic acids"
        ],
        "other_names": [
          "فطر الخلود",
          "فطر الروح",
          "لينج زي (الصيني)"
        ],
        "safety_warning": "",
        "traditional_use": "تقوية المناعة والصحة العامة"
      },
      "قشر البرتقال": {
        "arabic_name": "قشر البرتقال",
        "chemical_details": "1.5-2% زيوت طيارة في القشر الطازج",
        "clinical_finding": {
          "result": "تحسن في مستوى الكوليسترول الكلي مع مستخلص قشر البرتقال",
          "source_name": "pubmed",
          "source_url": "https://pubmed.ncbi.nlm.nih.gov/28471729/"
        },
        "contraindications": [
          "حساسية الحمضيات",
          "أمراض الكبد المتقدمة (نظرياً بسبب تفاعلات إنزيمات الكبد)"
        ],
        "dosage": "1-3 جم يومياً من المسحوق المجفف",
        "family": "rutaceae",
        "latin_name": "citrus sinensis (peel)",
        "main_compounds": [
          "limonene",
          "myrcene",
          "alpha-pinene"
        ],
        "other_names": [
          "قشر البرتقال المجفف",
          "لُب البرتقال"
        ],
        "safety_warning": "",
        "traditional_use": "تحسين الهضم وإضافة نكهة حلوة-مرة"
      },
      "قشر البصل": {
        "arabic_name": "قشر البصل",
        "chemical_details": "الكيرسيتين في القشر أكثر بـ50 مرة منه في اللب",
        "clinical_finding": {
          "result": "نشاط مضاد للأكسدة قوي، مضاد للالتهاب، مضاد للسكري في النماذج الحيوانية",
          "source_name": "pubmed",
          "source_url": "https://pubmed.ncbi.nlm.nih.gov/31265794/"
        },
        "contraindications": [
          "اضطرابات النزيف (الكيرسيتين قد يزيد سيولة الدم)"
        ],
        "dosage": "غير مخصص للأكل عادة (يُستخلص منه الكيرسيتين)",
        "family": "amaryllidaceae",
        "latin_name": "allium cepa (peel)",
        "main_compounds": [
          "quercetin",
          "anthocyanins"
        ],
        "other_names": [
          "قشر البصل المجفف"
        ],
        "safety_warning": "",
        "traditional_use": "صبغ طبيعي للطعام والنسيج"
      },
      "قشر البطاطس": {
        "arabic_name": "قشر البطاطس",
        "chemical_details": "الألياف: 2-3% في القشر الطازج، مضادات الأكسدة أعلى في القشر من اللب",
        "clinical_finding": {
          "result": "نشاط مضاد للأكسدة، مضاد للسكري في الحيوانات، لكن السولانين سام عصبي",
          "source_name": "pubmed",
          "source_url": "https://pubmed.ncbi.nlm.nih.gov/30599934/"
        },
        "contraindications": [
          "البطاطس الخضراء أو المنبتة (ممنوعة تماماً)",
          "الحمل والأطفال",
          "أمراض الكلى والكبد"
        ],
        "dosage": "غير موصى به للأكل عموماً",
        "family": "solanaceae",
        "latin_name": "solanum tuberosum (peel)",
        "main_compounds": [
          "chlorogenic acid",
          "solanine",
          "chaconine"
        ],
        "other_names": [
          "قشر البطاطا"
        ],
        "safety_warning": "الفوائد محتملة لكن الخطر السمي حقيقي، خاصة في البطاطس الخضراء أو المنبتة",
        "traditional_use": "استخدامات غذائية محدودة (مع التحذير)"
      },
      "قشر البطيخ (اللب الأبيض)": {
        "arabic_name": "قشر البطيخ (الجزء الأبيض)",
        "chemical_details": "السيترولين أعلى في القشر الأبيض منه في اللب الأحمر",
        "clinical_finding": {
          "result": "تحسن في ضغط الدم وتصلب الشرايين مع مكملات السيترولين من البطيخ",
          "source_name": "pubmed",
          "source_url": "https://pubmed.ncbi.nlm.nih.gov/26168147/"
        },
        "contraindications": [
          "أمراض الكلى المتقدمة (بسبب البوتاسيوم)"
        ],
        "dosage": "الاستخدام الغذائي آمن (حتى 2-3 أكواب يومياً)",
        "family": "cucurbitaceae",
        "latin_name": "citrullus lanatus (rind)",
        "main_compounds": [
          "citrulline",
          "arginine"
        ],
        "other_names": [
          "لب البطيخ الأبيض",
          "قلب البطيخ"
        ],
        "safety_warning": "",
        "traditional_use": "مخلل أو مطبوخ كخضار"
      },
      "قشر التفاح": {
        "arabic_name": "قشر التفاح",
        "chemical_details": "مضادات الأكسدة في القشر 2-6 مرات أعلى منها في اللب",
        "clinical_finding": {
          "result": "حمض أورسوليك له نشاط مضاد للسرطان، مضاد للالتهاب، مضاد للسمنة في النماذج الحيوانية",
          "source_name": "pubmed",
          "source_url": "https://pubmed.ncbi.nlm.nih.gov/30130635/"
        },
        "contraindications": [
          "حساسية التفاح (نادرة)"
        ],
        "dosage": "الاستخدام الغذائي آمن (1-3 تفاحات يومياً بقشورها)",
        "family": "rosaceae",
        "latin_name": "malus domestica (peel)",
        "main_compounds": [
          "quercetin",
          "ursolic acid",
          "pectin"
        ],
        "other_names": [
          "قشر التفاح المجفف"
        ],
        "safety_warning": "",
        "traditional_use": "تناول التفاح كاملاً بقشره"
      },
      "قشر الرمان": {
        "arabic_name": "قشر الرمان",
        "chemical_details": "إيلاجيتانينات أعلى في القشر من اللب أو البذور",
        "clinical_finding": {
          "result": "تحسن في التهاب اللثة مع غسول الفم من مستخلص قشر الرمان",
          "source_name": "pubmed",
          "source_url": "https://pubmed.ncbi.nlm.nih.gov/32856723/"
        },
        "contraindications": [
          "الإمساك المزمن",
          "أمراض الكلى (نظرياً بسبب محتوى الأوكسالات)"
        ],
        "dosage": "0.5-2 جم مسحوق يومياً",
        "family": "lythraceae",
        "latin_name": "punica granatum (peel)",
        "main_compounds": [
          "ellagitannins",
          "ellagic acid",
          "anthocyanins"
        ],
        "other_names": [
          "قشر الرمان المجفف"
        ],
        "safety_warning": "",
        "traditional_use": "علاج الإسهال والتهابات الحلق"
      },
      "قشر الليمون": {
        "arabic_name": "قشر الليمون",
        "chemical_details": "2-3% زيوت طيارة في القشر الطازج",
        "clinical_finding": {
          "result": "تحسن في مؤشرات مضادات الأكسدة في الدم مع استهلاك مسحوق قشر الليمون",
          "source_name": "pubmed",
          "source_url": "https://pubmed.ncbi.nlm.nih.gov/31115278/"
        },
        "contraindications": [
          "حصوات الكلى (الأوكسالات)",
          "ارتجاع معدي مريئي شديد"
        ],
        "dosage": "1-3 جم يومياً من المسحوق المجفف",
        "family": "rutaceae",
        "latin_name": "citrus limon (peel)",
        "main_compounds": [
          "limonene",
          "beta-pinene",
          "gamma-terpinene"
        ],
        "other_names": [
          "لُب الليمون المجفف",
          "قشر الليمون المجفف"
        ],
        "safety_warning": "",
        "traditional_use": "تحسين الهضم وإضافة نكهة"
      },
      "قشر المانجو": {
        "arabic_name": "قشر المانجو",
        "chemical_details": "مانجيفيرين: 0.1-0.5% في القشر المجفف",
        "clinical_finding": {
          "result": "المانجيفيرين له نشاط مضاد للسكري، مضاد للالتهاب، مضاد للسمنة، مضاد للسرطان في النماذج الحيوانية",
          "source_name": "pubmed",
          "source_url": "https://pubmed.ncbi.nlm.nih.gov/32438298/"
        },
        "contraindications": [
          "حساسية المانجو (قد تكون مرتبطة بحساسية اللاتكس)",
          "أمراض الكلى (نظرياً بسبب الأوكسالات)"
        ],
        "dosage": "غير مخصص للأكل عادة (قاسي ومر الطعم)",
        "family": "anacardiaceae",
        "latin_name": "mangifera indica (peel)",
        "main_compounds": [
          "mangiferin",
          "gallic acid",
          "anthocyanins"
        ],
        "other_names": [
          "قشر المانجو المجفف"
        ],
        "safety_warning": "",
        "traditional_use": "استخدامات محدودة (عادة لا يؤكل)"
      },
      "قشر الموز": {
        "arabic_name": "قشر الموز",
        "chemical_details": "ألياف: 30-40% في القشر المجفف",
        "clinical_finding": {
          "result": "نشاط مضاد للأكسدة، مضاد للفطريات (خاصة ضد Candida)، علاج الجروح في النماذج الحيوانية",
          "source_name": "pubmed",
          "source_url": "https://pubmed.ncbi.nlm.nih.gov/30599094/"
        },
        "contraindications": [
          "الحساسية من الموز أو اللاتكس"
        ],
        "dosage": "الاستخدام الخارجي فقط (غير مخصص للأكل عادة)",
        "family": "musaceae",
        "latin_name": "musa spp. (peel)",
        "main_compounds": [
          "lutein",
          "catechin",
          "pectin"
        ],
        "other_names": [
          "قشر الموز المجفف"
        ],
        "safety_warning": "",
        "traditional_use": "تطبيقات جلدية (تسريع التئام الجروح، تقليل التورم)"
      },
      "قشر اليوسفي": {
        "arabic_name": "قشر اليوسفي",
        "chemical_details": "1-1.5% زيوت طيارة، نوبيلتين 0.1-0.3%",
        "clinical_finding": {
          "result": "النوبيلتين له نشاط مضاد للالتهاب، مضاد للسمنة، ومضاد للسرطان في النماذج الحيوانية",
          "source_name": "pubmed",
          "source_url": "https://pubmed.ncbi.nlm.nih.gov/31264570/"
        },
        "contraindications": [
          "نقص سوائل الجسم (الجفاف)",
          "السعال الجاف"
        ],
        "dosage": "1-3 جم يومياً (الاستخدام الغذائي)، حتى 10 جم يومياً في الاستخدامات التقليدية",
        "family": "rutaceae",
        "latin_name": "citrus reticulata (peel)",
        "main_compounds": [
          "limonene",
          "gamma-terpinene",
          "nobiletin"
        ],
        "other_names": [
          "قشر المندرين",
          "قشر اليوسفي المجفف"
        ],
        "safety_warning": "",
        "traditional_use": "الطب الصيني التقليدي (تشين بي)"
      },
      "كف مريم": {
        "arabic_name": "كف مريم",
        "chemical_details": "مركبات تؤثر على مستقبلات الدوبامين لضبط مستويات البرولاكتين",
        "clinical_finding": {
          "result": "فعالية في تقليل آلام الثدي الدورية وأعراض ما قبل الطمث",
          "source_name": "pubmed",
          "source_url": "https://pubmed.ncbi.nlm.nih.gov/12809367/"
        },
        "contraindications": [
          "سرطان الثدي",
          "الحمل والرضاعة"
        ],
        "dosage": "20-40 ملجم يومياً",
        "family": "lamiaceae",
        "latin_name": "vitex agnus-castus",
        "main_compounds": [
          "agnuside",
          "casticin"
        ],
        "other_names": [
          "شجيرة الراهب",
          "فايتكس"
        ],
        "safety_warning": "قد تتداخل مع فعالية وسائل منع الحمل الهرمونية",
        "traditional_use": "تنظيم الدورة الشهرية وعلاج العقم الهرموني"
      },
      "كورداليس": {
        "arabic_name": "كورداليس",
        "chemical_details": "تحتوي على قلويدات فريدة تعمل على مستقبلات الدوبامين والأفيون في الجسم لتسكين الألم دون إدمان",
        "clinical_finding": {
          "result": "فعالية عالية في تقليل الآلام المزمنة والالتهابية وآلام الأعصاب دون ظهور علامات تحمل (Tolerance)",
          "source_name": "pubmed",
          "source_url": "https://pubmed.ncbi.nlm.nih.gov/24388651/"
        },
        "contraindications": [
          "أمراض الكبد",
          "الحمل",
          "اضطرابات نظم القلب"
        ],
        "dosage": "3-9 جم من الجذور المجففة (تغلى لفترة طويلة)",
        "family": "papaveraceae",
        "latin_name": "corydalis yanhusuo",
        "main_compounds": [
          "dehydrocorybulbine (DHCB)",
          "tetrahydropalmatine"
        ],
        "other_names": [
          "يان هوسو",
          "سحلب الجبل"
        ],
        "safety_warning": "قد تسبب النعاس الشديد، ويجب عدم خلطها مع الكحول أو المهدئات",
        "traditional_use": "علاج آلام الظهر الحادة، وتشنجات الدورة الشهرية، والصداع النصفي"
      },
      "كورديسيبس": {
        "arabic_name": "كورديسيبس",
        "chemical_details": "يحتوي على الكورديسيبين (نظير نيوكليوسيد) الذي يثبط فسفرة البروتينات المسؤولة عن الالتهاب، بالإضافة إلى الإرغوستيرول والبوليسيكاريدات.",
        "clinical_finding": {
          "result": "تحسين كفاءة استخدام الأكسجين (VO2 max) وزيادة إنتاج طاقة ATP الخلوية مما يقلل الإرهاق.",
          "source_name": "pubmed",
          "source_url": "https://pubmed.ncbi.nlm.nih.gov/20804368/"
        },
        "contraindications": [
          "سرطانات الدم (Leukemia)",
          "أمراض المناعة الذاتية",
          "قبل العمليات الجراحية بأسبوعين"
        ],
        "dosage": "1-3 جم يومياً من المسحوق أو المستخلص المعاير.",
        "family": "ophiocordycipitaceae",
        "latin_name": "cordyceps sinensis",
        "main_compounds": [
          "cordycepin",
          "adenosine",
          "polysaccharides",
          "ergosterol"
        ],
        "other_names": [
          "فطر اليرقة",
          "ذهب التبت"
        ],
        "safety_warning": "بسبب خصائصه المحفزة للمناعة، قد يتعارض مع الأدوية المثبطة للمناعة أو يفاقم الحالات الذاتية المناعية.",
        "traditional_use": "علاج الوهن العام، دعم وظائف الكلى والرئتين، وتعزيز القدرة على التحمل."
      },
      "مخلب القط": {
        "arabic_name": "مخلب القط",
        "chemical_details": "تعمل قلويدات الأوكسيندول كمحفزات قوية لخلايا الدم البيضاء (المناعة)",
        "clinical_finding": {
          "result": "فعالية ملحوظة في تقليل آلام المفاصل لدى مرضى التهاب المفاصل الروماتويدي وهشاشة العظام",
          "source_name": "pubmed",
          "source_url": "https://pubmed.ncbi.nlm.nih.gov/11950137/"
        },
        "contraindications": [
          "قبل العمليات الجراحية (يمنع التجلط)",
          "زراعة الأعضاء (لأنه ينشط المناعة ضد العضو المزروع)"
        ],
        "dosage": "20-60 ملجم من المستخلص الجاف يومياً",
        "family": "rubiaceae",
        "latin_name": "uncaria tomentosa",
        "main_compounds": [
          "oxindole alkaloids",
          "quinovic acid glycosides"
        ],
        "other_names": [
          "أونا دي غاتو"
        ],
        "safety_warning": "قد يؤدي إلى خفض ضغط الدم بشكل كبير؛ يجب الحذر لمستخدمي أدوية الضغط",
        "traditional_use": "علاج الالتهابات الفيروسية، قرحة المعدة، والتهابات المفاصل"
      },
      "نبات الأرقطيون": {
        "arabic_name": "نبات الأرقطيون",
        "chemical_details": "الإينولين: 45-50% في الجذور المجففة",
        "clinical_finding": {
          "result": "مضاد للالتهاب، مضاد للميكروبات، محفز للجهاز المناعي، خافض للسكر في الحيوانات",
          "source_name": "pubmed",
          "source_url": "https://pubmed.ncbi.nlm.nih.gov/21942448/"
        },
        "contraindications": [
          "حساسية للنباتات النجمية",
          "انسداد معوي",
          "الحمل (لا توجد أدلة كافية)"
        ],
        "dosage": "2-6 جم جذور مجففة يومياً",
        "family": "asteraceae",
        "latin_name": "arctium lappa",
        "main_compounds": [
          "inulin",
          "polyynes",
          "arctigenin"
        ],
        "other_names": [
          "الأرقطيون الكبير",
          "البذرة القطبية",
          "اللصاق"
        ],
        "safety_warning": "",
        "traditional_use": "تنقية الدم والجلد (حب الشباب، الأكزيما)"
      },
      "نبات القتاد": {
        "arabic_name": "نبات القتاد",
        "chemical_details": "البوليساكاريدات أهم المركبات المناعية",
        "clinical_finding": {
          "result": "تحسن في وظائف القلب لدى مرضى قصور القلب",
          "source_name": "pubmed",
          "source_url": "https://pubmed.ncbi.nlm.nih.gov/27841992/"
        },
        "contraindications": [
          "أمراض المناعة الذاتية النشطة",
          "بعد زراعة الأعضاء (يحفز المناعة)"
        ],
        "dosage": "9-15 جم جذور مجففة أو 250-500 مجم مستخلص",
        "family": "fabaceae",
        "latin_name": "astragalus membranaceus",
        "main_compounds": [
          "astragalans",
          "astragalosides",
          "formononetin"
        ],
        "other_names": [
          "هوانغ كي",
          "جذور الحليب",
          "قاتل النمر"
        ],
        "safety_warning": "",
        "traditional_use": "تقوية المناعة ومنع نزلات البرد"
      },
      "نبات القراص": {
        "arabic_name": "نبات القراص",
        "chemical_details": "تختلف حسب الجزء المستخدم والوقت",
        "clinical_finding": {
          "result": "تحسن في أعراض تضخم البروستاتا الحميد مع جذور القراص",
          "source_name": "pubmed",
          "source_url": "https://pubmed.ncbi.nlm.nih.gov/24074644/"
        },
        "contraindications": [
          "الحمل (قد يحفز انقباضات الرحم)",
          "أمراض الكلى",
          "تناول مدرات البول"
        ],
        "dosage": "الأوراق: 8-12 جم مجفف يومياً، الجذور: 4-6 جم يومياً",
        "family": "urticaceae",
        "latin_name": "urtica dioica",
        "main_compounds": [
          "histamine",
          "acetylcholine",
          "quercetin"
        ],
        "other_names": [
          "الحريق",
          "القريص",
          "أنجرة"
        ],
        "safety_warning": "",
        "traditional_use": "تخفيف حساسية الأنف (الأوراق)"
      },
      "نبات سانت جون": {
        "arabic_name": "نبات سانت جون",
        "chemical_details": "مستخلصات معيارية: 0.3% هيبيريسين",
        "clinical_finding": {
          "result": "فعالية مماثلة لمضادات الاكتئاب التقليدية في الاكتئاب الخفيف",
          "source_name": "pubmed",
          "source_url": "https://pubmed.ncbi.nlm.nih.gov/27670475/"
        },
        "contraindications": [
          "الاكتئاب الشديد أو الأفكار الانتحارية",
          "اضطراب ثنائي القطب (قد يحفز الهوس)",
          "الحمل والرضاعة",
          "زراعة الأعضاء"
        ],
        "dosage": "900 مجم يومياً مقسمة على 3 جرعات (300 مجم × 3)",
        "family": "hypericaceae",
        "latin_name": "hypericum perforatum",
        "main_compounds": [
          "hypericin",
          "hyperforin",
          "flavonoids"
        ],
        "other_names": [
          "عصفران",
          "هيبريكوم",
          "عشبة القديس يوحنا"
        ],
        "safety_warning": "له تفاعلات دوائية خطيرة مع العديد من الأدوية",
        "traditional_use": "الاكتئاب الخفيف إلى المتوسط"
      },
      "ورق الغار": {
        "arabic_name": "ورق الغار",
        "chemical_details": "1-3% زيوت طيارة في الأوراق الجافة",
        "clinical_finding": {
          "result": "نشاط مضاد للأكسدة ومضاد للبكتيريا",
          "source_name": "pubmed",
          "source_url": "https://pubmed.ncbi.nlm.nih.gov/29793466/"
        },
        "contraindications": [
          "لا توجد موانع في الاستخدام الغذائي المعتدل"
        ],
        "dosage": "الاستخدام الغذائي فقط (1-2 ورقة لكل طبق)",
        "family": "lauraceae",
        "latin_name": "laurus nobilis",
        "main_compounds": [
          "1,8-cineole",
          "eugenol",
          "linalool"
        ],
        "other_names": [
          "رند",
          "ورق موسى"
        ],
        "safety_warning": "",
        "traditional_use": "تحسين الهضم والنكهة"
      }
    
    // ... أضف بقية الأعشاب هنا
};
