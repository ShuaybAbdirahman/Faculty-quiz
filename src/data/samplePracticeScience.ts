/**
 * Free sample-practice questions (Somali, textbook level).
 *
 * These are general-knowledge practice questions only. They are NOT past
 * papers and NOT the locked Predict exam banks (those stay empty until real
 * Form 4 / JUS papers are uploaded). They exist so every student can try the
 * exam experience for free, and so Smart Revision and the Dashboard have
 * real local data to work with.
 */

import type { PredictQuestion } from "./schoolForm4Data";

export const SAMPLE_PRACTICE_NOTE =
  "Su'aalo tijaabiyeed bilaash ah (sample) - ma aha imtixaannadii hore ee dhabta ah.";

export const samplePracticeScience: Record<string, PredictQuestion[]> = {
  bio: [
    {
      id: "bio_s1",
      topic: "Sawir-qaadashada",
      prompt: "Waa maxay midab-samaynta (pigment) ee dhirtu isticmaalaan sawir-qaadashada (photosynthesis)?",
      options: ["Klorofill (chlorophyll)", "Xumbo", "Qorraxda oo keliya", "Ubadka"],
      correctIndex: 0,
      explanation:
        "Klorofill waa midab-samayntu ku jira gudaha unugyada dhirta, wuxuuna nuugaa iftiinka qorraxda si sawir-qaadashadu u dhacdo.",
    },
    {
      id: "bio_s2",
      topic: "Unugyada",
      prompt: "Waa maxay unugga (cell)?",
      options: [
        "Qaybta ugu yar ee noolaha",
        "Nooca dhirta",
        "Qaybta ugu weyn ee jirka",
        "Nooca khudaarta",
      ],
      correctIndex: 0,
      explanation: "Unugga waa unugga aasaasiga ah ee dhammaan noolaha. Dhammaan noolaha waxaa ka kooban unugo.",
    },
    {
      id: "bio_s3",
      topic: "DNA",
      prompt: "Waa maxay macluumaadka noolaha ee ku jira DNA-ga?",
      options: ["Heerarka hidda (genetic information)", "Qorraxda", "Biyaha jirka", "Hawada neefsashada"],
      correctIndex: 0,
      explanation: "DNA-ga wuxuu ku jiraa macluumaadka hiddo-geniga (genes) ee go'aamiya sifooyinka noolaha.",
    },
    {
      id: "bio_s4",
      topic: "Jirka Bini-aadanka",
      prompt: "Qalbiga bini-aadanka wuxuu leeyahay imisa qolal (chambers)?",
      options: ["2 qol", "3 qol", "4 qol", "5 qol"],
      correctIndex: 2,
      explanation: "Qalbiga bini-aadanka wuxuu leeyahay 4 qol: laba atrium iyo laba ventricle.",
    },
    {
      id: "bio_s5",
      topic: "Neefsashada",
      prompt: "Neefsashada (respiration) waxay soo saartaa maxay?",
      options: [
        "Oxygen iyo tamar",
        "Carbon dioxide, biyo iyo tamar",
        "Nitrogen iyo tamar",
        "Biyo iyo oxygen",
      ],
      correctIndex: 1,
      explanation: "Neefsashada waxay isticmaalaa glucose iyo oxygen, waxayna soo saartaa carbon dioxide, biyo iyo tamar.",
    },
  ],
  chem: [
    {
      id: "chem_s1",
      topic: "Dhex-dhigay Atamka",
      prompt: "Lambarka atamka (atomic number) wuxuu muujiyaa maxay?",
      options: [
        "Tirada brotanka (protons)",
        "Tirada neutron-ka",
        "Miisaanka atamka",
        "Tirada dufcadaha",
      ],
      correctIndex: 0,
      explanation: "Lambarka atamka wuxuu muujiyaa tirada brotanka ee ku jira unugga atamka, wuxuuna go'aamiyaa asalka element-ka.",
    },
    {
      id: "chem_s2",
      topic: "Aashito iyo Aalad",
      prompt: "Xal leh pH 7 waa noocee?",
      options: ["Aashito (acid)", "Aalad (alkali)", "Dhexdhexaad (neutral)", "Mid xoog badan"],
      correctIndex: 2,
      explanation: "pH 7 waa dhexdhexaad. pH ka hooseeya 7 waa aashito, pH ka sarreeya 7 waa aalad.",
    },
    {
      id: "chem_s3",
      topic: "Molekulaalka",
      prompt: "Molekoolka bisha (water) wuxuu ka kooban yahay maxay?",
      options: [
        "2 hydrogen iyo 1 oxygen",
        "1 hydrogen iyo 2 oxygen",
        "2 hydrogen iyo 2 oxygen",
        "1 hydrogen iyo 1 oxygen",
      ],
      correctIndex: 0,
      explanation: "Foomalka bisha waa H2O: labo atom hydrogen iyo hal atom oxygen.",
    },
    {
      id: "chem_s4",
      topic: "Gubashada",
      prompt: "Marka shaydu gubto, wuxuu u baahan yahay maxay?",
      options: ["Nitrogen", "Oxygen", "Hydrogen", "Carbon dioxide"],
      correctIndex: 1,
      explanation: "Gubashadu waa fal kiimikaal ah oo isticmaalaya oxygen, wuxuuna soo saaraa carbon dioxide iyo kulayl.",
    },
    {
      id: "chem_s5",
      topic: "Dhex-dhexaadka Walxaha",
      prompt: "Waa maxay isbeddelka qaraarka (solid) ee u noqda dareere (liquid)?",
      options: ["Qaboojin (freezing)", "Dhalaal (melting)", "Qaab-dhismeed", "Uumiyaan (evaporation)"],
      correctIndex: 1,
      explanation: "Dhalaalku waa marka walax qaraar ah ay kulayl ka helto oo ay u noqoto dareere.",
    },
  ],
  phys: [
    {
      id: "phys_s1",
      topic: "Xawaaraha",
      prompt: "Xawaaraha (speed) waxaa lagu xisaabiyaa siduu yahay?",
      options: [
        "Waqtiga ÷ masaafta",
        "Masaafta ÷ waqtiga",
        "Masaafta × waqtiga",
        "Waqtiga - masaafta",
      ],
      correctIndex: 1,
      explanation: "Xawaaraha = masaafta ÷ waqtiga. Tusaale: 60 km ÷ 1 saac = 60 km/h.",
    },
    {
      id: "phys_s2",
      topic: "Graviteedka",
      prompt: "Xawaaraha graviteedka ee Dhulka waa qiyaastii imisa?",
      options: ["9.8 m/s", "9.8 m/s²", "98 m/s²", "1.6 m/s²"],
      correctIndex: 1,
      explanation: "Graviteedka Dhulka wuxuu soo jiidaa walxaha qiyaastii 9.8 mitir labaadicdood (m/s²) ee dhoofinta.",
    },
    {
      id: "phys_s3",
      topic: "Iftiinka",
      prompt: "Iftiinku wuxuu u socdaa xawaare qiyaastii imisa?",
      options: ["300,000 km/s", "30,000 km/s", "3,000 km/s", "300 km/s"],
      correctIndex: 0,
      explanation: "Iftiinku wuxuu u socdaa qiyaastii 300,000 km/s, waa xawaaraha ugu sarreeya ee la og yahay.",
    },
    {
      id: "phys_s4",
      topic: "Culayska",
      prompt: "Sharciga Newton ee 2aad: F = ma. Halkan 'm' waa maxay?",
      options: ["Mass (miisaanka)", "Masaafada", "Mugga", "Xawaaraha"],
      correctIndex: 0,
      explanation: "F = mass × acceleration. Culaysku (force) wuxuu ku xiran yahay miisaanka iyo dardarta (acceleration).",
    },
    {
      id: "phys_s5",
      topic: "Tamarta",
      prompt: "Tamarta kinetic (tamarta dhaqdhaqaaqa) waxaa lagu qeexaa siduu yahay?",
      options: ["½mv²", "mv²", "ma", "½ma"],
      correctIndex: 0,
      explanation: "Tamarta kinetic = ½ × mass × (xawaaraha squared). Tusaale: ½mv².",
    },
  ],
  math: [
    {
      id: "math_s1",
      topic: "Dhex-dhigay (Algebra)",
      prompt: "Haddii x² - 5x + 6 = 0, x waa?",
      options: ["x = 1 ama x = 6", "x = 2 ama x = 3", "x = -2 ama x = -3", "x = 5 oo keliya"],
      correctIndex: 1,
      explanation: "x² - 5x + 6 = (x - 2)(x - 3). Markaa x = 2 ama x = 3.",
    },
    {
      id: "math_s2",
      topic: "Boqolkiiba",
      prompt: "35% ka mid ah 200 waa?",
      options: ["35", "55", "70", "85"],
      correctIndex: 2,
      explanation: "35% × 200 = 0.35 × 200 = 70.",
    },
    {
      id: "math_s3",
      topic: "Joomatiriga",
      prompt: "Dhammaan xaglaha saddexagal (triangle) waxay isu geelan?",
      options: ["90°", "180°", "270°", "360°"],
      correctIndex: 1,
      explanation: "Dhammaan xaglaha gudaha saddexagal waxay isu geelan 180°.",
    },
    {
      id: "math_s4",
      topic: "Pythagoras",
      prompt: "Saddexagal leh labada dhinac 3 iyo 4, dhinaca ugu dheer (hypotenuse) waa?",
      options: ["5", "7", "25", "9"],
      correctIndex: 0,
      explanation: "3² + 4² = 9 + 16 = 25, markaa hypotenuse = √25 = 5.",
    },
    {
      id: "math_s5",
      topic: "Qaybinta (Fractions)",
      prompt: "1/2 + 1/3 = ?",
      options: ["2/5", "1/5", "5/6", "2/6"],
      correctIndex: 2,
      explanation: "1/2 = 3/6 iyo 1/3 = 2/6. Markaa 3/6 + 2/6 = 5/6.",
    },
  ],
};
