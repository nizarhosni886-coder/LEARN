/** Auto-generated — npm run pdf:pedagogy -- russian. Edit seeds or re-extract PDF. */
import type { ConceptDef } from '../types';

type PartialPedagogy = Partial<ConceptDef['pedagogy']>;

export const RUSSIAN_PEDAGOGY: Record<string, PartialPedagogy> = {
  "comprehension-bases": {
    intro: "Понимание текста: главная мысль, детали и выводы.",
    conceptual: "Прочитайте заголовок и заключение, отметьте ключевые слова.",
    formal: "Вопросы + краткое изложение.",
    synthesis: [
      "Активное чтение",
      "Главная мысль",
      "Своими словами"
    ],
    sourceDocument: "Официальный учебник — структура вручную (PDF в ожидании)",
    sourcePages: "стр. 1–25",
    verificationState: "manual",
    readingPassage: {
      title: "Ценность чтения",
      text: "Чтение — не просто развлечение: оно развивает внимание и способность к аргументации. Учащийся, который регулярно читает художественную литературу, лучше понимает чужую точку зрения и яснее пишет сочинения. В эпоху экранов книга остаётся пространством для размышления — навыка, который проверяет BAC.",
    },
    vocabulary: [
      {
        term: "главная мысль",
        definition: "Основная идея автора",
      },
      {
        term: "вывод",
        definition: "Логическое заключение из текста",
      },
      {
        term: "деталь",
        definition: "Пример или доказательство",
      }
    ],
    prediction: {
      question: "Какова позиция автора?",
      hint: "Первый абзац.",
      explanation: "Чтение необходимо несмотря на экраны.",
    },
    workedExample: {
      title: "Найти главную мысль",
      steps: [
        "Заголовок",
        "Мнение автора",
        "Одно предложение"
      ],
    },
    practice: {
      question: "Тип текста:",
      questionType: "multiple_choice",
      options: [
        "Только описание",
        "Аргументативный",
        "Справочный"
      ],
      correctIndex: 1,
      explanation: "Автор защищает тезис.",
    },
    checkpoint: {
      question: "Изложение = дословное копирование.",
      questionType: "true_false",
      answer: false,
      explanation: "Своими словами.",
    },
    commonMistakes: [
      "Копирование",
      "Путаница темы и тезиса"
    ],
    recognition: "Текст + вопросы.",
    bacApplication: "Изложение или анализ.",
  },
  "comprehension-exercices": {
    intro: "Упражнения на понимание.",
    conceptual: "Своими словами.",
    formal: "",
    synthesis: [
      "Мысль"
    ],
    sourceDocument: "Официальный учебник — структура вручную (PDF в ожидании)",
    sourcePages: "стр. 1–25",
    verificationState: "manual",
    practice: {
      question: "Изложение:",
      questionType: "multiple_choice",
      options: [
        "Копировать",
        "Пересказать",
        "Мнение"
      ],
      correctIndex: 1,
      explanation: "Своими словами.",
    },
    checkpoint: {
      question: "Мысль всегда в первой строке.",
      questionType: "true_false",
      answer: false,
      explanation: "Может быть неявной.",
    },
    workedExample: {
      title: "",
      steps: [],
    },
    commonMistakes: [
      "Копирование"
    ],
    recognition: "Раздел чтения.",
    bacApplication: "Практика.",
    prediction: {
      question: "",
      hint: "",
      explanation: "",
    },
  },
  "grammaire-bases": {
    intro: "Грамматика: спряжение, вид глагола, причастия.",
    conceptual: "Определите время и вид глагола; согласование.",
    formal: "Преобразование или исправление с правилом.",
    synthesis: [
      "Вид глагола",
      "Спряжение",
      "Правило"
    ],
    sourceDocument: "Официальный учебник — структура вручную (PDF в ожидании)",
    sourcePages: "стр. 26–50",
    verificationState: "manual",
    vocabulary: [
      {
        term: "вид глагола",
        definition: "Совершенный / несовершенный",
      },
      {
        term: "спряжение",
        definition: "Изменение глагола по лицам и числам",
      },
      {
        term: "причастие",
        definition: "Форма глагола с признаками прилагательного",
      }
    ],
    grammarRule: {
      title: "Вид глагола",
      rule: "Совершенный вид — завершённое действие; несовершенный — процесс или повторение.",
      examples: [
        "прочитать (сов.) vs читать (несов.)",
        "написать vs писать"
      ],
    },
    prediction: {
      question: "« Он ___ (читать) книгу вчера » — какой вид?",
      hint: "Завершённость.",
      explanation: "Прочитал — совершенный вид.",
    },
    workedExample: {
      title: "Выбор вида",
      steps: [
        "Контекст",
        "Завершённость",
        "Форма"
      ],
    },
    practice: {
      question: "Пара:",
      questionType: "multiple_choice",
      options: [
        "читать — прочитать",
        "писать — писал",
        "идти — иду"
      ],
      correctIndex: 0,
      explanation: "Несов./сов. пара.",
    },
    checkpoint: {
      question: "Причастие сочетается с существительным.",
      questionType: "true_false",
      answer: true,
      explanation: "Согласование.",
    },
    commonMistakes: [
      "Путаница видов"
    ],
    recognition: "Грамматическое задание.",
    bacApplication: "Назвать правило.",
  },
  "grammaire-exercices": {
    intro: "Грамматика.",
    conceptual: "Обоснуйте.",
    formal: "",
    synthesis: [
      "Вид"
    ],
    sourceDocument: "Официальный учебник — структура вручную (PDF в ожидании)",
    sourcePages: "стр. 26–50",
    verificationState: "manual",
    practice: {
      question: "Он ___ (писать) письмо.",
      questionType: "multiple_choice",
      options: [
        "писал",
        "написал",
        "пишет"
      ],
      correctIndex: 1,
      explanation: "Завершённое — написал.",
    },
    checkpoint: {
      question: "Вид глагола важен в BAC.",
      questionType: "true_false",
      answer: true,
      explanation: "Да.",
    },
    workedExample: {
      title: "",
      steps: [],
    },
    commonMistakes: [
      "Без правила"
    ],
    recognition: "Раздел грамматики.",
    bacApplication: "Практика.",
    prediction: {
      question: "",
      hint: "",
      explanation: "",
    },
  },
  "expression-bases": {
    intro: "Письменное выражение: план, абзацы, связки.",
    conceptual: "Введение + аргументы + заключение.",
    formal: "Сочинение 250–300 слов.",
    synthesis: [
      "План",
      "Связки",
      "Заключение"
    ],
    sourceDocument: "Официальный учебник — структура вручную (PDF в ожидании)",
    sourcePages: "стр. 51–75",
    verificationState: "manual",
    vocabulary: [
      {
        term: "введение",
        definition: "Представление темы",
      },
      {
        term: "аргумент",
        definition: "Обоснованная мысль",
      },
      {
        term: "связка",
        definition: "Слово-связка между абзацами",
      }
    ],
    writingPrompt: {
      title: "Тема сочинения",
      prompt: "« Нужно ли подростку читать художественную литературу сегодня? » Напишите аргументативный текст (~250 слов).",
      rubric: [
        "Введение",
        "Два аргумента",
        "Примеры",
        "Заключение"
      ],
    },
    modelAnswer: {
      title: "Образец введения",
      text: "В эпоху коротких видео книга кажется старомодной. Однако вопрос о пользе чтения — это вопрос о внимании и эмпатии. Я постараюсь показать, что чтение остаётся необходимым при регулярной практике.",
    },
    prediction: {
      question: "Союз противопоставления?",
      hint: "Но, однако.",
      explanation: "но / однако / зато.",
    },
    workedExample: {
      title: "План",
      steps: [
        "Тезис",
        "Аргументы",
        "Вывод"
      ],
    },
    practice: {
      question: "Один абзац — одна мысль.",
      questionType: "true_false",
      answer: true,
      explanation: "Единство абзаца.",
    },
    checkpoint: {
      question: "Тезис в:",
      questionType: "multiple_choice",
      options: [
        "Заключении",
        "Введении",
        "Сноске"
      ],
      correctIndex: 1,
      explanation: "Введение.",
    },
    commonMistakes: [
      "Без плана",
      "Разговорный стиль"
    ],
    recognition: "Сочинение.",
    bacApplication: "Письменная работа.",
  },
  "expression-exercices": {
    intro: "Письмо.",
    conceptual: "План.",
    formal: "",
    synthesis: [
      "План"
    ],
    sourceDocument: "Официальный учебник — структура вручную (PDF в ожидании)",
    sourcePages: "стр. 51–75",
    verificationState: "manual",
    practice: {
      question: "Связки улучшают текст.",
      questionType: "true_false",
      answer: true,
      explanation: "Связность.",
    },
    checkpoint: {
      question: "Заключение = новые аргументы.",
      questionType: "true_false",
      answer: false,
      explanation: "Синтез.",
    },
    workedExample: {
      title: "",
      steps: [],
    },
    commonMistakes: [
      "Без плана"
    ],
    recognition: "Раздел письма.",
    bacApplication: "Практика.",
    prediction: {
      question: "",
      hint: "",
      explanation: "",
    },
  },
  "bac-bases": {
    intro: "Подготовка к BAC: чтение, грамматика, сочинение.",
    conceptual: "Распределите время: чтение, письмо, проверка.",
    formal: "Комбинированный экзамен.",
    synthesis: [
      "Время",
      "Проверка"
    ],
    sourceDocument: "Официальный учебник — структура вручную (PDF в ожидании)",
    sourcePages: "стр. 76–100",
    verificationState: "manual",
    readingPassage: {
      title: "Ценность чтения",
      text: "Чтение — не просто развлечение: оно развивает внимание и способность к аргументации. Учащийся, который регулярно читает художественную литературу, лучше понимает чужую точку зрения и яснее пишет сочинения. В эпоху экранов книга остаётся пространством для размышления — навыка, который проверяет BAC.",
    },
    vocabulary: [
      {
        term: "главная мысль",
        definition: "Основная идея автора",
      },
      {
        term: "вывод",
        definition: "Логическое заключение из текста",
      },
      {
        term: "деталь",
        definition: "Пример или доказательство",
      }
    ],
    grammarRule: {
      title: "Вид глагола",
      rule: "Совершенный вид — завершённое действие; несовершенный — процесс или повторение.",
      examples: [
        "прочитать (сов.) vs читать (несов.)",
        "написать vs писать"
      ],
    },
    writingPrompt: {
      title: "Тема сочинения",
      prompt: "« Нужно ли подростку читать художественную литературу сегодня? » Напишите аргументативный текст (~250 слов).",
      rubric: [
        "Введение",
        "Два аргумента",
        "Примеры",
        "Заключение"
      ],
    },
    modelAnswer: {
      title: "Образец введения",
      text: "В эпоху коротких видео книга кажется старомодной. Однако вопрос о пользе чтения — это вопрос о внимании и эмпатии. Я постараюсь показать, что чтение остаётся необходимым при регулярной практике.",
    },
    prediction: {
      question: "Сколько времени на чтение?",
      hint: "Треть.",
      explanation: "Около трети.",
    },
    workedExample: {
      title: "Тайминг",
      steps: [
        "Чтение",
        "Письмо",
        "Проверка"
      ],
    },
    practice: {
      question: "Первый шаг:",
      questionType: "multiple_choice",
      options: [
        "Писать",
        "Читать текст",
        "Копировать"
      ],
      correctIndex: 1,
      explanation: "Чтение.",
    },
    checkpoint: {
      question: "Проверка необязательна.",
      questionType: "true_false",
      answer: false,
      explanation: "Ошибки снижают балл.",
    },
    commonMistakes: [
      "Нехватка времени"
    ],
    recognition: "Экзамен BAC.",
    bacApplication: "Пробный экзамен.",
  },
  "bac-exercices": {
    intro: "Пробные темы.",
    conceptual: "Время.",
    formal: "",
    synthesis: [
      "Время"
    ],
    sourceDocument: "Официальный учебник — структура вручную (PDF в ожидании)",
    sourcePages: "стр. 76–100",
    verificationState: "manual",
    practice: {
      question: "Пометки при чтении полезны.",
      questionType: "true_false",
      answer: true,
      explanation: "Активное чтение.",
    },
    checkpoint: {
      question: "Писать до чтения.",
      questionType: "true_false",
      answer: false,
      explanation: "Ошибка.",
    },
    workedExample: {
      title: "",
      steps: [],
    },
    commonMistakes: [
      "Спешка"
    ],
    recognition: "Экзамены.",
    bacApplication: "Симуляция.",
    prediction: {
      question: "",
      hint: "",
      explanation: "",
    },
  },
};
