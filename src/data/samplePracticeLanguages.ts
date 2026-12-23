/**
 * Free sample-practice questions for the three languages.
 * Somali grammar in Somali, English in English, Arabic in Arabic.
 * These are general textbook-level questions only, not past papers.
 */

import type { PredictQuestion } from "./schoolForm4Data";

export const samplePracticeLanguages: Record<string, PredictQuestion[]> = {
  so: [
    {
      id: "so_s1",
      topic: "Magacyada (Nouns)",
      prompt: "Magac (noun) waa maxay?",
      options: [
        "Erey muujiya qof, shay ama meel",
        "Erey muujiya fal",
        "Erey muujiya waqti",
        "Erey muujiya xaalad",
      ],
      correctIndex: 0,
      explanation: "Magac waa erey muujiya qof, shay, meel, ama fikrad. Tusaale: Axmed, buug, Muqdisho.",
    },
    {
      id: "so_s2",
      topic: "Falasha (Verbs)",
      prompt: "Fal (verb) waa maxay?",
      options: [
        "Erey muujiya magac",
        "Erey muujiya fal ama xaalad",
        "Erey muujiya tirada",
        "Erey muujiya meel",
      ],
      correctIndex: 1,
      explanation: "Fal waa erey muujiya fal, dhaqaaq ama xaalad. Tusaale: baro, soco, jiho.",
    },
    {
      id: "so_s3",
      topic: "Waqtiyada",
      prompt: "Jumlada 'Axmed wuxuu imanayaa berri' waa wakhtiye noocee?",
      options: ["Hadda jira (present)", "Tagay (past)", "Mustaqbal (future)", "Jumlada su'aasha"],
      correctIndex: 2,
      explanation: "'Berri' waxay muujinaysaa wakhtiga mustaqbalka (future).",
    },
    {
      id: "so_s4",
      topic: "Falasha Isku Xidhaya",
      prompt: "Ereyga 'waa' ee jumlada 'Axmed waa arday' waa noocee?",
      options: ["Magac", "Fal isku xidhaya (copula)", "Sifat", "Hirsi (adverb)"],
      correctIndex: 1,
      explanation: "'Waa' waa fal isku xidhaya (copula) oo isku xira magaca iyo sifat-ka jumlada.",
    },
    {
      id: "so_s5",
      topic: "Sifatka (Adjectives)",
      prompt: "Ereyga 'weyn' ee jumlada 'Dukan weyn' waa noocee?",
      options: ["Magac", "Fal", "Sifat (adjective)", "Hirsi"],
      correctIndex: 2,
      explanation: "'Weyn' waa sifat oo sharraxaya magaca 'dukan'.",
    },
  ],
  en: [
    {
      id: "en_s1",
      topic: "Past Tense",
      prompt: "What is the past tense of 'go'?",
      options: ["goed", "went", "gone", "goes"],
      correctIndex: 1,
      explanation: "'Go' is an irregular verb. Its past tense is 'went' and its past participle is 'gone'.",
    },
    {
      id: "en_s2",
      topic: "Subject-Verb Agreement",
      prompt: "She ___ to school every day.",
      options: ["go", "goes", "going", "went"],
      correctIndex: 1,
      explanation: "With the third person singular (she), the verb takes -es in the present simple: 'goes'.",
    },
    {
      id: "en_s3",
      topic: "Synonyms",
      prompt: "Which word is a synonym of 'rapid'?",
      options: ["slow", "quick", "gentle", "weak"],
      correctIndex: 1,
      explanation: "'Rapid' and 'quick' both mean moving or happening very fast.",
    },
    {
      id: "en_s4",
      topic: "Antonyms",
      prompt: "Which word is the opposite of 'ancient'?",
      options: ["old", "modern", "historical", "ancestral"],
      correctIndex: 1,
      explanation: "'Ancient' means very old, so its opposite is 'modern' (belonging to the present time).",
    },
    {
      id: "en_s5",
      topic: "Verb Forms",
      prompt: "The teacher asked the students to ___ quiet.",
      options: ["keep", "kept", "keeping", "keeps"],
      correctIndex: 0,
      explanation: "After 'to', use the base form of the verb: 'to keep'.",
    },
  ],
  ar: [
    {
      id: "ar_s1",
      topic: "الجمع",
      prompt: "ما جمع كلمة «معلم»؟",
      options: ["معلمون", "معلمين", "معلّمة", "معلومات"],
      correctIndex: 0,
      explanation: "جمع «معلم» هو «معلمون» في حالة الرفع.",
    },
    {
      id: "ar_s2",
      topic: "المعاني",
      prompt: "ما معنى كلمة «المدرسة»؟",
      options: ["مكان العمل", "مكان التعليم", "مكان السوق", "مكان اللعب"],
      correctIndex: 1,
      explanation: "المدرسة هي مكان التعليم والتعلم.",
    },
    {
      id: "ar_s3",
      topic: "الجمع",
      prompt: "ما جمع كلمة «قلم»؟",
      options: ["أقلام", "قلمون", "قلمة", "قلام"],
      correctIndex: 0,
      explanation: "جمع «قلم» هو «أقلام» على وزن أفعال.",
    },
    {
      id: "ar_s4",
      topic: "الفاعل",
      prompt: "في جملة «ذهب الطالب إلى المدرسة»، الفاعل هو:",
      options: ["ذهب", "الطالب", "إلى", "المدرسة"],
      correctIndex: 1,
      explanation: "الفاعل هو «الطالب» لأنه من فعل الفعل «ذهب».",
    },
    {
      id: "ar_s5",
      topic: "الأفعال",
      prompt: "ما الفعل الماضي من «يكتب»؟",
      options: ["يكتب", "كتب", "اكتب", "كتاب"],
      correctIndex: 1,
      explanation: "الفعل الماضي من «يكتب» هو «كتب».",
    },
  ],
};
