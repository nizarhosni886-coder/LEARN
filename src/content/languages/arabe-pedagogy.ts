/** Auto-generated — npm run pdf:pedagogy -- arabe. Edit seeds or re-extract PDF. */
import type { ConceptDef } from '../types';

type PartialPedagogy = Partial<ConceptDef['pedagogy']>;

export const ARABE_PEDAGOGY: Record<string, PartialPedagogy> = {
  "comprehension-bases": {
    intro: "فهم المقروء يتطلب تحديد الفكرة الرئيسية والاستنتاج من النص.",
    conceptual: "اقرأ العنوان والمقدمة والخاتمة، ثم حدد نوع النص (argumentatif, narratif).",
    formal: "أسئلة مباشرة + ملخص أو تحليل.",
    synthesis: [
      "قراءة نشطة",
      "تحديد الفكرة",
      "استخدام أسلوبك",
      "اقتباس قصير"
    ],
    sourceDocument: "الكتاب المدرسي الرسمي — arabe.pdf",
    sourcePages: "ص 1–25",
    verificationState: "manual",
    readingPassage: {
      title: "أهمية القراءة",
      text: "القراءة ليست مجرد ترفيه؛ إنها بناء للشخصية والتفكير. عندما يقرأ التلميذ نصاً argumentatif، يتعلم تمييز الرأي من الحقيقة وربط الأفكار ب connecteurs logiques. في عصر الشاشات، يبقى الكتاب فضاءً للتأمل والتركيز، وهما مهارتان يختبرهما البكالوريا في فهم المقروء والتعبير الكتابي.",
    },
    vocabulary: [
      {
        term: "الفكرة الرئيسية",
        definition: "الفكرة التي يدافع عنها الكاتب",
      },
      {
        term: "استنتاج",
        definition: "نتيجة منطقية من النص",
      },
      {
        term: "رابط منطقي",
        definition: "أداة ربط بين الجمل (لذلك، غير أن)",
      }
    ],
    prediction: {
      question: "ما موقف الكاتب من القراءة؟",
      hint: "اقرأ الفقرة الثانية.",
      explanation: "القراءة ضرورية للتفكير رغم الشاشات.",
    },
    workedExample: {
      title: "تحديد الفكرة",
      steps: [
        "اقرأ العنوان",
        "حدد الرأي",
        "لخص في جملة"
      ],
    },
    practice: {
      question: "نوع النص الأرجح:",
      questionType: "multiple_choice",
      options: [
        "وصفي فقط",
        "argumentatif",
        "شعري"
      ],
      correctIndex: 1,
      explanation: "الكاتب يدافع عن فكرة.",
    },
    checkpoint: {
      question: "الملخص يسمح بنسخ الجمل حرفياً.",
      questionType: "true_false",
      answer: false,
      explanation: "يجب إعادة الصياغة.",
    },
    commonMistakes: [
      "نسخ من النص",
      "خلط الموضوع بالفكرة"
    ],
    recognition: "نص + أسئلة فهم.",
    bacApplication: "ملخص أو تحليل.",
  },
  "comprehension-exercices": {
    intro: "تمارين فهم.",
    conceptual: "بأسلوبك.",
    formal: "",
    synthesis: [
      "فكرة",
      "استنتاج"
    ],
    sourceDocument: "الكتاب المدرسي الرسمي — arabe.pdf",
    sourcePages: "ص 1–25",
    verificationState: "manual",
    practice: {
      question: "الملخص:",
      questionType: "multiple_choice",
      options: [
        "نسخ",
        "إعادة صياغة",
        "رأي حر"
      ],
      correctIndex: 1,
      explanation: "بأسلوبك.",
    },
    checkpoint: {
      question: "الفكرة دائماً في السطر الأول.",
      questionType: "true_false",
      answer: false,
      explanation: "قد تكون ضمنية.",
    },
    workedExample: {
      title: "",
      steps: [],
    },
    commonMistakes: [
      "نسخ"
    ],
    recognition: "فصل الفهم.",
    bacApplication: "تدريب.",
    prediction: {
      question: "",
      hint: "",
      explanation: "",
    },
  },
  "grammaire-bases": {
    intro: "القواعد تركز على الجملة الاسمية والفعلية والإعراب.",
    conceptual: "حدد نوع الجملة واعرب الكلمات المطلوبة.",
    formal: "إعراب أو تصحيح أو تحويل.",
    synthesis: [
      "تحديد نوع الجملة",
      "تطبيق القاعدة",
      "التبرير"
    ],
    sourceDocument: "الكتاب المدرسي الرسمي — arabe.pdf",
    sourcePages: "ص 26–50",
    verificationState: "manual",
    vocabulary: [
      {
        term: "جملة اسمية",
        definition: "تبدأ باسم وخبر",
      },
      {
        term: "جملة فعلية",
        definition: "تبدأ بفعل",
      },
      {
        term: "فاعل",
        definition: "من قام بالفعل",
      }
    ],
    grammarRule: {
      title: "الجملة الاسمية",
      rule: "تتكون من مبتدأ وخبر، ويجب أن يكونا متطابقين في التعريف والنكرة حسب السياق.",
      examples: [
        "العلمُ نورٌ",
        "التلميذُ مجتهدٌ"
      ],
    },
    prediction: {
      question: "« التلاميذُ ___ (نجح) » — ما الإعراب؟",
      hint: "فعل ماضٍ.",
      explanation: "نجحوا: فعل ماضٍ مبني على الضم.",
    },
    workedExample: {
      title: "إعراب جملة",
      steps: [
        "حدد المبتدأ",
        "حدد الخبر",
        "اعرب"
      ],
    },
    practice: {
      question: "« الكتابُ مفيدٌ » جملة:",
      questionType: "multiple_choice",
      options: [
        "فعلية",
        "اسمية",
        "شرطية"
      ],
      correctIndex: 1,
      explanation: "مبتدأ + خبر.",
    },
    checkpoint: {
      question: "الفاعل مرفوع دائماً.",
      questionType: "true_false",
      answer: true,
      explanation: "قاعدة إعرابية أساسية.",
    },
    commonMistakes: [
      "خلط الجملة الاسمية والفعلية"
    ],
    recognition: "إعراب أو تصحيح.",
    bacApplication: "تبرير القاعدة.",
  },
  "grammaire-exercices": {
    intro: "تمارين قواعد.",
    conceptual: "برر.",
    formal: "",
    synthesis: [
      "إعراب"
    ],
    sourceDocument: "الكتاب المدرسي الرسمي — arabe.pdf",
    sourcePages: "ص 26–50",
    verificationState: "manual",
    practice: {
      question: "« الماءُ ___ »:",
      questionType: "multiple_choice",
      options: [
        "ضروري",
        "ضرورية",
        "ضروريون"
      ],
      correctIndex: 0,
      explanation: "خبر مرفوع.",
    },
    checkpoint: {
      question: "المبتدأ مرفوع.",
      questionType: "true_false",
      answer: true,
      explanation: "قاعدة.",
    },
    workedExample: {
      title: "",
      steps: [],
    },
    commonMistakes: [
      "بدون تبرير"
    ],
    recognition: "فصل القواعد.",
    bacApplication: "تدريب.",
    prediction: {
      question: "",
      hint: "",
      explanation: "",
    },
  },
  "expression-bases": {
    intro: "التعبير الكتابي يتطلب خطة واضحة وفقرات مترابطة.",
    conceptual: "مقدمة + عرض + خاتمة؛ كل فقرة فكرة واحدة.",
    formal: "موضوع تعبير 250–300 كلمة.",
    synthesis: [
      "خطة واضحة",
      "روابط بين الفقرات",
      "خاتمة"
    ],
    sourceDocument: "الكتاب المدرسي الرسمي — arabe.pdf",
    sourcePages: "ص 51–75",
    verificationState: "manual",
    vocabulary: [
      {
        term: "مقدمة",
        definition: "عرض الموضوع",
      },
      {
        term: "عرض",
        definition: "تطوير الأفكار",
      },
      {
        term: "خاتمة",
        definition: "تلخيص أو فتح أفق",
      }
    ],
    writingPrompt: {
      title: "موضوع تعبير",
      prompt: "« هل لا تزال القراءة مفيدة للتلميذ اليوم؟ » اكتب نصاً argumentatif في حدود 250 كلمة.",
      rubric: [
        "مقدمة",
        "حجتان",
        "أمثلة",
        "خاتمة"
      ],
    },
    modelAnswer: {
      title: "مقدمة نموذجية",
      text: "في زمن الوسائط الرقمية، قد يبدو الكتاب قديماً. غير أن السؤال عن فائدة القراءة هو سؤال عن بناء العقل والضمير. سأحاول إثبات أن القراءة لا تزال ضرورية إذا مارسها التلميذ بانتظام.",
    },
    prediction: {
      question: "ما أدوات الربط للعرض؟",
      hint: "إضافة وت contrast.",
      explanation: "أولاً، كما أن، لكن، في الختام.",
    },
    workedExample: {
      title: "خطة النص",
      steps: [
        "مقدمة",
        "فقرتان",
        "خاتمة"
      ],
    },
    practice: {
      question: "كل فقرة فكرة واحدة.",
      questionType: "true_false",
      answer: true,
      explanation: "وحدة الفقرة.",
    },
    checkpoint: {
      question: "المقدمة تتضمن:",
      questionType: "multiple_choice",
      options: [
        "الخاتمة",
        "عرض الموضوع",
        "الإعراب"
      ],
      correctIndex: 1,
      explanation: "تقديم الموضوع.",
    },
    commonMistakes: [
      "خطة غير واضحة",
      "أخطاء إملائية"
    ],
    recognition: "موضوع تعبير.",
    bacApplication: "إنتاج كتابي.",
  },
  "expression-exercices": {
    intro: "تمارين تعبير.",
    conceptual: "خطط.",
    formal: "",
    synthesis: [
      "خطة"
    ],
    sourceDocument: "الكتاب المدرسي الرسمي — arabe.pdf",
    sourcePages: "ص 51–75",
    verificationState: "manual",
    practice: {
      question: "الخطة ضرورية.",
      questionType: "true_false",
      answer: true,
      explanation: "تنظيم.",
    },
    checkpoint: {
      question: "الخاتمة تكرر المقدمة حرفياً.",
      questionType: "true_false",
      answer: false,
      explanation: "تلخيص.",
    },
    workedExample: {
      title: "",
      steps: [],
    },
    commonMistakes: [
      "بدون خطة"
    ],
    recognition: "فصل التعبير.",
    bacApplication: "تدريب.",
    prediction: {
      question: "",
      hint: "",
      explanation: "",
    },
  },
  "bac-bases": {
    intro: "التحضير للبكالوريا يجمع الفهم والقواعد والتعبير.",
    conceptual: "وزع الوقت: ثلث للقراءة وثلثان للكتابة.",
    formal: "اختبار مركب: نص + أسئلة + إنتاج كتابي.",
    synthesis: [
      "إدارة الوقت",
      "مراجعة الإملاء"
    ],
    sourceDocument: "الكتاب المدرسي الرسمي — arabe.pdf",
    sourcePages: "ص 76–100",
    verificationState: "manual",
    readingPassage: {
      title: "أهمية القراءة",
      text: "القراءة ليست مجرد ترفيه؛ إنها بناء للشخصية والتفكير. عندما يقرأ التلميذ نصاً argumentatif، يتعلم تمييز الرأي من الحقيقة وربط الأفكار ب connecteurs logiques. في عصر الشاشات، يبقى الكتاب فضاءً للتأمل والتركيز، وهما مهارتان يختبرهما البكالوريا في فهم المقروء والتعبير الكتابي.",
    },
    vocabulary: [
      {
        term: "الفكرة الرئيسية",
        definition: "الفكرة التي يدافع عنها الكاتب",
      },
      {
        term: "استنتاج",
        definition: "نتيجة منطقية من النص",
      },
      {
        term: "رابط منطقي",
        definition: "أداة ربط بين الجمل (لذلك، غير أن)",
      }
    ],
    grammarRule: {
      title: "الجملة الاسمية",
      rule: "تتكون من مبتدأ وخبر، ويجب أن يكونا متطابقين في التعريف والنكرة حسب السياق.",
      examples: [
        "العلمُ نورٌ",
        "التلميذُ مجتهدٌ"
      ],
    },
    writingPrompt: {
      title: "موضوع تعبير",
      prompt: "« هل لا تزال القراءة مفيدة للتلميذ اليوم؟ » اكتب نصاً argumentatif في حدود 250 كلمة.",
      rubric: [
        "مقدمة",
        "حجتان",
        "أمثلة",
        "خاتمة"
      ],
    },
    modelAnswer: {
      title: "مقدمة نموذجية",
      text: "في زمن الوسائط الرقمية، قد يبدو الكتاب قديماً. غير أن السؤال عن فائدة القراءة هو سؤال عن بناء العقل والضمير. سأحاول إثبات أن القراءة لا تزال ضرورية إذا مارسها التلميذ بانتظام.",
    },
    prediction: {
      question: "كم من الوقت للقراءة؟",
      hint: "ثلث الوقت.",
      explanation: "حوالي ثلث الوقت الكلي.",
    },
    workedExample: {
      title: "تنظيم الوقت",
      steps: [
        "قراءة",
        "كتابة",
        "مراجعة"
      ],
    },
    practice: {
      question: "الخطوة الأولى:",
      questionType: "multiple_choice",
      options: [
        "الكتابة",
        "قراءة النص",
        "النسخ"
      ],
      correctIndex: 1,
      explanation: "قراءة أولاً.",
    },
    checkpoint: {
      question: "المراجعة اختيارية.",
      questionType: "true_false",
      answer: false,
      explanation: "تجنب فقدان النقاط.",
    },
    commonMistakes: [
      "سوء إدارة الوقت"
    ],
    recognition: "اختبار مركب.",
    bacApplication: "محاكاة البكالوريا.",
  },
  "bac-exercices": {
    intro: "مواضيع تجريبية.",
    conceptual: "احترم الوقت.",
    formal: "",
    synthesis: [
      "وقت"
    ],
    sourceDocument: "الكتاب المدرسي الرسمي — arabe.pdf",
    sourcePages: "ص 76–100",
    verificationState: "manual",
    practice: {
      question: "التعليق على النص مفيد.",
      questionType: "true_false",
      answer: true,
      explanation: "قراءة نشطة.",
    },
    checkpoint: {
      question: "الكتابة قبل القراءة.",
      questionType: "true_false",
      answer: false,
      explanation: "خطأ.",
    },
    workedExample: {
      title: "",
      steps: [],
    },
    commonMistakes: [
      "تأخر"
    ],
    recognition: "امتحانات.",
    bacApplication: "محاكاة.",
    prediction: {
      question: "",
      hint: "",
      explanation: "",
    },
  },
};
