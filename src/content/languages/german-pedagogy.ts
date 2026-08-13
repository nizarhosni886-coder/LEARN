/** Auto-generated — npm run pdf:pedagogy -- german. Edit seeds or re-extract PDF. */
import type { ConceptDef } from '../types';

type PartialPedagogy = Partial<ConceptDef['pedagogy']>;

export const GERMAN_PEDAGOGY: Record<string, PartialPedagogy> = {
  "comprehension-bases": {
    intro: "Leseverstehen: Hauptgedanke, Details und Schlussfolgerungen aus dem Text sichern.",
    conceptual: "Titel und Schluss lesen, Schlüsselwörter markieren, Meinung vom Fakt trennen.",
    formal: "Teil A: Fragen; Teil B: Zusammenfassung oder Analyse.",
    synthesis: [
      "Vorlesen",
      "Hauptgedanke",
      "Eigene Worte",
      "Kurzes Zitat"
    ],
    sourceDocument: "Offizielles Lehrbuch — german.pdf + germanPart2.pdf",
    sourcePages: "S. 1–32",
    verificationState: "manual",
    readingPassage: {
      title: "Lesen in der digitalen Zeit",
      text: "Lesen ist mehr als Unterhaltung: Es trainiert Konzentration und Empathie. Wer regelmäßig Romane liest, versteht fremde Perspektiven besser und formuliert in Aufsätzen klarer. Bildschirme konkurrieren um jede freie Minute — doch gerade Prüfungen verlangen langsames, genaues Lesen. Ein Buch bleibt ein Raum für Reflexion, den kein Feed ersetzen kann.",
    },
    vocabulary: [
      {
        term: "Hauptgedanke",
        definition: "Zentrale Aussage des Textes",
      },
      {
        term: "Schlussfolgerung",
        definition: "Logische Folgerung aus dem Text",
      },
      {
        term: "Detail",
        definition: "Beleg oder Beispiel",
      }
    ],
    prediction: {
      question: "Was ist die Hauptaussage?",
      hint: "Erster Absatz.",
      explanation: "Lesen bleibt wichtig trotz Digitalisierung.",
    },
    workedExample: {
      title: "Hauptgedanke finden",
      steps: [
        "Titel lesen",
        "Meinung markieren",
        "Ein Satz"
      ],
    },
    practice: {
      question: "Textsorte:",
      questionType: "multiple_choice",
      options: [
        "Nur Erzählung",
        "Argumentativ",
        "Rezept"
      ],
      correctIndex: 1,
      explanation: "Autor verteidigt Lesen.",
    },
    checkpoint: {
      question: "Zusammenfassung = wörtliches Abschreiben.",
      questionType: "true_false",
      answer: false,
      explanation: "Eigene Formulierung.",
    },
    commonMistakes: [
      "Abschreiben",
      "Thema vs. These verwechseln"
    ],
    recognition: "Text + Verständnisfragen.",
    bacApplication: "Zusammenfassung oder Analyse.",
  },
  "comprehension-exercices": {
    intro: "Leseverstehen Übungen.",
    conceptual: "Eigene Worte.",
    formal: "",
    synthesis: [
      "Hauptgedanke"
    ],
    sourceDocument: "Offizielles Lehrbuch — german.pdf + germanPart2.pdf",
    sourcePages: "S. 1–32",
    verificationState: "manual",
    practice: {
      question: "Zusammenfassung:",
      questionType: "multiple_choice",
      options: [
        "Abschreiben",
        "Paraphrasieren",
        "Meinung"
      ],
      correctIndex: 1,
      explanation: "Eigene Formulierung.",
    },
    checkpoint: {
      question: "Hauptgedanke immer Satz 1.",
      questionType: "true_false",
      answer: false,
      explanation: "Kann implizit sein.",
    },
    workedExample: {
      title: "",
      steps: [],
    },
    commonMistakes: [
      "Abschreiben"
    ],
    recognition: "Kapitel LV.",
    bacApplication: "Training.",
    prediction: {
      question: "",
      hint: "",
      explanation: "",
    },
  },
  "grammaire-bases": {
    intro: "Grammatik: Konjugation, Nebensätze, Perfekt und Passiv.",
    conceptual: "Zeitform am Kontext erkennen; Verb an Subjekt anpassen.",
    formal: "Umformung, Lückentext oder Korrektur mit Begründung.",
    synthesis: [
      "Zeitform",
      "Kongruenz",
      "Regel benennen"
    ],
    sourceDocument: "Offizielles Lehrbuch — german.pdf + germanPart2.pdf",
    sourcePages: "S. 33–60",
    verificationState: "manual",
    vocabulary: [
      {
        term: "Perfekt",
        definition: "haben/sein + Partizip II",
      },
      {
        term: "Nebensatz",
        definition: "Nebengeordnete/untergeordnete Satzstruktur",
      },
      {
        term: "Passiv",
        definition: "werden + Partizip II",
      }
    ],
    grammarRule: {
      title: "Perfekt mit haben oder sein",
      rule: "Bewegungsverben und sein/zustandsverändernde Verben bilden Perfekt mit sein; die meisten anderen mit haben.",
      examples: [
        "Ich bin gegangen.",
        "Ich habe gelesen.",
        "Sie ist angekommen."
      ],
    },
    prediction: {
      question: "« Er ___ (fahren) nach Berlin » — Perfekt?",
      hint: "Bewegung.",
      explanation: "Er ist nach Berlin gefahren.",
    },
    workedExample: {
      title: "haben oder sein",
      steps: [
        "Verbtyp prüfen",
        "Partizip II bilden",
        "Auxiliar wählen"
      ],
    },
    practice: {
      question: "Perfekt korrekt:",
      questionType: "multiple_choice",
      options: [
        "Ich habe gegangen",
        "Ich bin gegangen",
        "Ich bin gehen"
      ],
      correctIndex: 1,
      explanation: "Bewegung → sein.",
    },
    checkpoint: {
      question: "Passiv: Das Buch wurde gelesen.",
      questionType: "true_false",
      answer: true,
      explanation: "werden + Partizip II.",
    },
    commonMistakes: [
      "Falsches Hilfsverb im Perfekt"
    ],
    recognition: "Grammatikübung aus dem Lehrbuch.",
    bacApplication: "Regel benennen.",
  },
  "grammaire-exercices": {
    intro: "Grammatikübungen.",
    conceptual: "Begründen.",
    formal: "",
    synthesis: [
      "Perfekt"
    ],
    sourceDocument: "Offizielles Lehrbuch — german.pdf + germanPart2.pdf",
    sourcePages: "S. 33–60",
    verificationState: "manual",
    practice: {
      question: "Sie ___ (lesen) das Buch.",
      questionType: "multiple_choice",
      options: [
        "hat gelesen",
        "ist gelesen",
        "hat lesen"
      ],
      correctIndex: 0,
      explanation: "haben + Partizip II.",
    },
    checkpoint: {
      question: "Nebensatz kann mit weil beginnen.",
      questionType: "true_false",
      answer: true,
      explanation: "Kausal.",
    },
    workedExample: {
      title: "",
      steps: [],
    },
    commonMistakes: [
      "Ohne Regel"
    ],
    recognition: "Kapitel Grammatik.",
    bacApplication: "Training.",
    prediction: {
      question: "",
      hint: "",
      explanation: "",
    },
  },
  "expression-bases": {
    intro: "Schriftlicher Ausdruck: strukturierter Aufsatz mit Einleitung und Schluss.",
    conceptual: "Absatz = ein Gedanke + Beispiel + Übergang.",
    formal: "Erörterung ca. 250 Wörter, formeller Stil.",
    synthesis: [
      "Einleitung",
      "Argumente",
      "Schluss"
    ],
    sourceDocument: "Offizielles Lehrbuch — german.pdf + germanPart2.pdf",
    sourcePages: "S. 61–88",
    verificationState: "manual",
    vocabulary: [
      {
        term: "Einleitung",
        definition: "Thema einführen",
      },
      {
        term: "Argument",
        definition: "Begründeter Gedanke",
      },
      {
        term: "Übergang",
        definition: "Verbindung zwischen Absätzen",
      }
    ],
    writingPrompt: {
      title: "Erörterung",
      prompt: "« Ist Lesen für Jugendliche heute noch nützlich? » Schreiben Sie ca. 250 Wörter.",
      rubric: [
        "Einleitung",
        "Zwei Argumente",
        "Beispiele",
        "Schluss"
      ],
    },
    modelAnswer: {
      title: "Muster-Einleitung",
      text: "In einer Welt voller Kurzvideos wirkt das Buch manchmal altmodisch. Doch die Frage nach dem Nutzen des Lesens ist zugleich eine Frage nach Aufmerksamkeit und Empathie. Ich werde zeigen, dass Lesen für Jugendliche unverzichtbar bleibt, wenn sie es bewusst praktizieren.",
    },
    prediction: {
      question: "Welcher Konnektor zeigt Gegensatz?",
      hint: "Opposition.",
      explanation: "jedoch / aber / dagegen.",
    },
    workedExample: {
      title: "Aufsatzplan",
      steps: [
        "These",
        "Argument 1+2",
        "Schluss"
      ],
    },
    practice: {
      question: "Jeder Absatz ein Hauptgedanke.",
      questionType: "true_false",
      answer: true,
      explanation: "Einheit.",
    },
    checkpoint: {
      question: "These steht in:",
      questionType: "multiple_choice",
      options: [
        "Schluss",
        "Einleitung",
        "Fußnote"
      ],
      correctIndex: 1,
      explanation: "Position der These.",
    },
    commonMistakes: [
      "Kein Plan",
      "Umgangssprache"
    ],
    recognition: "Schriftliche Erörterung.",
    bacApplication: "Bewertung Inhalt + Sprache.",
  },
  "expression-exercices": {
    intro: "Schreibtraining.",
    conceptual: "Plan.",
    formal: "",
    synthesis: [
      "Plan"
    ],
    sourceDocument: "Offizielles Lehrbuch — german.pdf + germanPart2.pdf",
    sourcePages: "S. 61–88",
    verificationState: "manual",
    practice: {
      question: "Konnektoren helfen.",
      questionType: "true_false",
      answer: true,
      explanation: "Kohärenz.",
    },
    checkpoint: {
      question: "Schluss = neue Argumente.",
      questionType: "true_false",
      answer: false,
      explanation: "Synthese.",
    },
    workedExample: {
      title: "",
      steps: [],
    },
    commonMistakes: [
      "Ohne Plan"
    ],
    recognition: "Kapitel Schreiben.",
    bacApplication: "Training.",
    prediction: {
      question: "",
      hint: "",
      explanation: "",
    },
  },
  "bac-bases": {
    intro: "BAC-Vorbereitung kombiniert Lesen, Grammatik und Schreiben.",
    conceptual: "Zeitplan: 1/3 Lesen, 2/3 Schreiben, kurze Korrektur.",
    formal: "Kombinierte Prüfung: Text + Aufgaben + Aufsatz.",
    synthesis: [
      "Zeitmanagement",
      "Korrektur"
    ],
    sourceDocument: "Offizielles Lehrbuch — german.pdf + germanPart2.pdf",
    sourcePages: "S. 89–115",
    verificationState: "manual",
    readingPassage: {
      title: "Lesen in der digitalen Zeit",
      text: "Lesen ist mehr als Unterhaltung: Es trainiert Konzentration und Empathie. Wer regelmäßig Romane liest, versteht fremde Perspektiven besser und formuliert in Aufsätzen klarer. Bildschirme konkurrieren um jede freie Minute — doch gerade Prüfungen verlangen langsames, genaues Lesen. Ein Buch bleibt ein Raum für Reflexion, den kein Feed ersetzen kann.",
    },
    vocabulary: [
      {
        term: "Hauptgedanke",
        definition: "Zentrale Aussage des Textes",
      },
      {
        term: "Schlussfolgerung",
        definition: "Logische Folgerung aus dem Text",
      },
      {
        term: "Detail",
        definition: "Beleg oder Beispiel",
      }
    ],
    grammarRule: {
      title: "Perfekt mit haben oder sein",
      rule: "Bewegungsverben und sein/zustandsverändernde Verben bilden Perfekt mit sein; die meisten anderen mit haben.",
      examples: [
        "Ich bin gegangen.",
        "Ich habe gelesen.",
        "Sie ist angekommen."
      ],
    },
    writingPrompt: {
      title: "Erörterung",
      prompt: "« Ist Lesen für Jugendliche heute noch nützlich? » Schreiben Sie ca. 250 Wörter.",
      rubric: [
        "Einleitung",
        "Zwei Argumente",
        "Beispiele",
        "Schluss"
      ],
    },
    modelAnswer: {
      title: "Muster-Einleitung",
      text: "In einer Welt voller Kurzvideos wirkt das Buch manchmal altmodisch. Doch die Frage nach dem Nutzen des Lesens ist zugleich eine Frage nach Aufmerksamkeit und Empathie. Ich werde zeigen, dass Lesen für Jugendliche unverzichtbar bleibt, wenn sie es bewusst praktizieren.",
    },
    prediction: {
      question: "Zeit für Lesetext?",
      hint: "Drittel.",
      explanation: "Etwa ein Drittel.",
    },
    workedExample: {
      title: "Zeitplan",
      steps: [
        "Lesen",
        "Schreiben",
        "Korrektur"
      ],
    },
    practice: {
      question: "Erster Schritt:",
      questionType: "multiple_choice",
      options: [
        "Aufsatz",
        "Text lesen",
        "Abschreiben"
      ],
      correctIndex: 1,
      explanation: "Lesen zuerst.",
    },
    checkpoint: {
      question: "Korrektur optional.",
      questionType: "true_false",
      answer: false,
      explanation: "Punkte für Sprache.",
    },
    commonMistakes: [
      "Zeitdruck"
    ],
    recognition: "BAC-Aufgabe.",
    bacApplication: "Probeklausur.",
  },
  "bac-exercices": {
    intro: "Probeklausuren.",
    conceptual: "Zeit einhalten.",
    formal: "",
    synthesis: [
      "Zeit"
    ],
    sourceDocument: "Offizielles Lehrbuch — german.pdf + germanPart2.pdf",
    sourcePages: "S. 89–115",
    verificationState: "manual",
    practice: {
      question: "Markieren beim Lesen sinnvoll.",
      questionType: "true_false",
      answer: true,
      explanation: "Aktives Lesen.",
    },
    checkpoint: {
      question: "Schreiben vor Lesen spart Zeit.",
      questionType: "true_false",
      answer: false,
      explanation: "Falsch.",
    },
    workedExample: {
      title: "",
      steps: [],
    },
    commonMistakes: [
      "Stress"
    ],
    recognition: "Klausuren.",
    bacApplication: "Simulation.",
    prediction: {
      question: "",
      hint: "",
      explanation: "",
    },
  },
};
