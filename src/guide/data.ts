export type FacultyId =
  | "elec"
  | "civil"
  | "soft"
  | "mech"
  | "med"
  | "nurs"
  | "pharm"
  | "it"
  | "biz"
  | "econ"
  | "law"
  | "edu"
  | "agri"
  | "pol";

export interface Faculty {
  id: FacultyId;
  nameSo: string;
  tagEn: string;
  short: string;
  subjects: string[];
  careers: string[];
  skills: string[];
  duration: string;
  icon: string;
}

export const FACULTIES: Faculty[] = [
  {
    id: "elec",
    nameSo: "Injineernimada Korontada",
    tagEn: "Electrical Engineering",
    short: "Koronto, wareegyo, iyo nidaamyada tamarta.",
    subjects: ["Xisaab sare", "Fiisigis", "Wareegyo elektaroonig", "Tamarta"],
    careers: ["Injineer koronto", "Nidaamyo tamarta", "Automation"],
    skills: ["Xisaab", "Fiisigis", "Laboratoori"],
    duration: "4–5 sano",
    icon: "⚡",
  },
  {
    id: "civil",
    nameSo: "Injineernimada Dhismaha",
    tagEn: "Civil Engineering",
    short: "Waddooyin, dhismooyin, iyo kaabayaasha dalka.",
    subjects: ["Xisaab", "Qalabka dhismaha", "Naqshad", "Goobta shaqada"],
    careers: ["Injineer dhismo", "Maamul mashruuc", "Naqshadeeye waddooyin"],
    skills: ["Xisaab", "Goobta", "Qorsheyn"],
    duration: "4–5 sano",
    icon: "🏗️",
  },
  {
    id: "soft",
    nameSo: "Injineernimada Software",
    tagEn: "Software / Computer Eng.",
    short: "Barnaamijyada, nidaamyada, iyo xalalka dijitaalka.",
    subjects: ["Barnaamij", "Xisaab", "Xogta", "Nidaamyo"],
    careers: ["Horumariye software", "Injineer nidaam", "AI junior"],
    skills: ["Codayn", "Caqli-xisaabeed", "Mashruuc"],
    duration: "4 sano",
    icon: "💻",
  },
  {
    id: "mech",
    nameSo: "Injineernimada Makiinadaha",
    tagEn: "Mechanical Engineering",
    short: "Makiinado, kulayl, iyo nidaamyada dhaqdhaqaaqa.",
    subjects: ["Fiisigis", "Xisaab", "Naqshad makiinad", "Kulayl"],
    careers: ["Injineer makiinad", "Dayactir warshad", "Naqshad qalab"],
    skills: ["Gacmeed", "Fiisigis", "Warshad"],
    duration: "4–5 sano",
    icon: "⚙️",
  },
  {
    id: "med",
    nameSo: "Kulliyadda Caafimaadka",
    tagEn: "Medicine",
    short: "Daaweynta bukaanka, baaritaanka, iyo daryeelka caafimaad.",
    subjects: ["Bayoloji", "Kimistari", "Jidhka aadanaha", "Cilmi-caafimaad"],
    careers: ["Dhakhtar", "Cilmi-baarid caafimaad", "Isbitaal"],
    skills: ["Daryeel", "Xusuus dheer", "Shaqo culus"],
    duration: "6+ sano",
    icon: "🩺",
  },
  {
    id: "nurs",
    nameSo: "Kalkaalinta iyo Caafimaadka",
    tagEn: "Nursing / Health",
    short: "Daryeel bukaaneed, isbitaal, iyo caafimaad bulsho.",
    subjects: ["Bayoloji", "Daryeel", "Caafimaad bulsho"],
    careers: ["Kalkaaliso", "Caafimaad bulsho", "Isbitaal"],
    skills: ["Dadka", "Daryeel", "Iskaashi"],
    duration: "3–4 sano",
    icon: "💉",
  },
  {
    id: "pharm",
    nameSo: "Farmashiyaha",
    tagEn: "Pharmacy",
    short: "Daawooyinka, kimistari, iyo amniga dawada.",
    subjects: ["Kimistari", "Bayoloji", "Dawooyin"],
    careers: ["Farmashiiste", "Warshad dawo", "Talo dawo"],
    skills: ["Kimistari", "Saxnaan", "Dadka"],
    duration: "4–5 sano",
    icon: "💊",
  },
  {
    id: "it",
    nameSo: "Teknoolajiyada Macluumaadka",
    tagEn: "IT",
    short: "Shabakadaha, xogta, iyo taageerada nidaamyada.",
    subjects: ["Shabakad", "Nidaamyo", "Amniga xogta"],
    careers: ["IT support", "Maamul shabakad", "Cyber junior"],
    skills: ["Codayn fudud", "Dhibaato-xalin", "Nidaam"],
    duration: "3–4 sano",
    icon: "🖥️",
  },
  {
    id: "biz",
    nameSo: "Ganacsiga iyo Maamulka",
    tagEn: "Business",
    short: "Maamul, suuq-geyn, iyo hoggaaminta ururada.",
    subjects: ["Maamul", "Xisaabaad", "Suuq-geyn"],
    careers: ["Maamule", "Suuq-geeye", "Ganacsade"],
    skills: ["Dadka", "Qorshe", "Hadalka"],
    duration: "3–4 sano",
    icon: "📈",
  },
  {
    id: "econ",
    nameSo: "Dhaqaalaha",
    tagEn: "Economics",
    short: "Suuqyada, siyaasadda dhaqaale, iyo xogta.",
    subjects: ["Xisaab", "Dhaqaale", "Tirakoob"],
    careers: ["Falanqeeye dhaqaale", "Bangiyo", "Siyaasad"],
    skills: ["Xisaab", "Falanqayn", "Qoraal"],
    duration: "4 sano",
    icon: "📊",
  },
  {
    id: "law",
    nameSo: "Shari’ada iyo Sharciga",
    tagEn: "Law",
    short: "Cadaalad, dood, iyo nidaamka sharciga.",
    subjects: ["Sharci", "Shareeco", "Dood"],
    careers: ["Qareen", "Garsoore", "La-taliye"],
    skills: ["Hadalka", "Akhris", "Cadaalad"],
    duration: "4 sano",
    icon: "⚖️",
  },
  {
    id: "edu",
    nameSo: "Waxbarashada",
    tagEn: "Education",
    short: "Baridda, horumarinta ardayda, iyo manhajka.",
    subjects: ["Cilmi-nafsi", "Habbarid", "Manhaj"],
    careers: ["Macallin", "Maamul dugsi", "Tababare"],
    skills: ["Dadka", "Sabir", "Qoraal"],
    duration: "3–4 sano",
    icon: "📚",
  },
  {
    id: "agri",
    nameSo: "Beeraha iyo Deegaanka",
    tagEn: "Agriculture",
    short: "Beeraha, xoolaha, iyo ilaalinta deegaanka.",
    subjects: ["Bayoloji", "Ciidda", "Xoolaha"],
    careers: ["Khabiir beereed", "Deegaan", "Cunto-soo-saar"],
    skills: ["Goobta", "Bayoloji", "Qorshe"],
    duration: "4 sano",
    icon: "🌾",
  },
  {
    id: "pol",
    nameSo: "Siyaasadda iyo Maamulka Dadweynaha",
    tagEn: "Political Science",
    short: "Siyaasad, maamul dawladeed, iyo xuquuqda.",
    subjects: ["Siyaasad", "Taariikh", "Maamul"],
    careers: ["Maamul dawladeed", "NGO", "Diblomaasi"],
    skills: ["Hadalka", "Qoraal", "Dadka"],
    duration: "3–4 sano",
    icon: "🏛️",
  },
];

export type QType = "likert" | "scenario" | "tradeoff";

export interface Question {
  id: string;
  stage: "A" | "B" | "C";
  type: QType;
  prompt: string;
  hint?: string;
  options?: { label: string; weights: Partial<Record<FacultyId, number>> }[];
  /** Likert 1–5: low vs high weights interpolated */
  likertLow?: Partial<Record<FacultyId, number>>;
  likertHigh?: Partial<Record<FacultyId, number>>;
}

export const QUESTIONS: Question[] = [
  {
    id: "a1",
    stage: "A",
    type: "likert",
    prompt: "Waxaan jeclahay inaan wax ku sameeyo gacanta (qalab, tijaabo, dhismo) halkii aan kaliya akhriyi lahaa.",
    hint: "1 = ma ogoli, 5 = aad u ogol",
    likertLow: { law: 2, econ: 2, pol: 2, edu: 1, biz: 1 },
    likertHigh: { elec: 3, civil: 3, mech: 3, agri: 2, med: 1, pharm: 1 },
  },
  {
    id: "a2",
    stage: "A",
    type: "scenario",
    prompt: "Haddii aad dooran lahayd maalinta shaqada, maxaad samayn lahayd?",
    options: [
      {
        label: "Laboratoori ama goob dhismaha",
        weights: { elec: 3, civil: 3, mech: 3, med: 2, pharm: 2, agri: 2 },
      },
      {
        label: "Xafiis, kulan dad, iyo qorsheyn",
        weights: { biz: 3, law: 2, pol: 3, edu: 2, econ: 2 },
      },
      {
        label: "Kombiyuutar iyo xalal dijitaal ah",
        weights: { soft: 4, it: 4, elec: 1, econ: 1 },
      },
      {
        label: "Isbitaal ama daryeel dad",
        weights: { med: 4, nurs: 4, pharm: 2, edu: 1 },
      },
    ],
  },
  {
    id: "a3",
    stage: "A",
    type: "likert",
    prompt: "Waxaan ku raaxaystaa inaan dadka la shaqeeyo oo aan caawiyo, ka badan inaan keligay mashruuc farsamo qabto.",
    likertLow: { soft: 2, elec: 2, mech: 2, it: 2, econ: 1 },
    likertHigh: { nurs: 4, edu: 3, med: 3, law: 2, biz: 2, pol: 2 },
  },
  {
    id: "a4",
    stage: "A",
    type: "tradeoff",
    prompt: "Doorasho: deegaanka aad jeceshahay?",
    options: [
      {
        label: "Goobta / dibadda / warshad",
        weights: { civil: 4, agri: 4, mech: 3, elec: 1 },
      },
      {
        label: "Qol nadiif ah, xafiis ama lab",
        weights: { soft: 3, it: 3, pharm: 2, econ: 2, law: 2, med: 1 },
      },
    ],
  },
  {
    id: "b1",
    stage: "B",
    type: "likert",
    prompt: "Xisaabta, fiisigiska, iyo elektarooniga waa xooggayga.",
    likertLow: { law: 1, edu: 1, nurs: 1, pol: 1 },
    likertHigh: { elec: 4, mech: 4, civil: 3, soft: 2, econ: 2 },
  },
  {
    id: "b2",
    stage: "B",
    type: "likert",
    prompt: "Codaynta, caqli-xisaabeedka, iyo xalinta dhibaatooyinka kombiyuutarka waa xiisaha ugu weyn.",
    likertLow: { agri: 1, nurs: 1, law: 1, edu: 1 },
    likertHigh: { soft: 5, it: 4, elec: 2, econ: 1 },
  },
  {
    id: "b3",
    stage: "B",
    type: "likert",
    prompt: "Bayooloji, daryeelka jidhka, iyo caafimaadka ayaan aad u fahmaa.",
    likertLow: { soft: 1, civil: 1, law: 1, biz: 1 },
    likertHigh: { med: 5, nurs: 4, pharm: 4, agri: 2 },
  },
  {
    id: "b4",
    stage: "B",
    type: "scenario",
    prompt: "Imtixaanka aad ugu fiicnayd wuxuu ahaa…",
    options: [
      { label: "Xisaab iyo fiisigis", weights: { elec: 3, civil: 3, mech: 3, econ: 2, soft: 1 } },
      { label: "Qoraal, dood, iyo luuqad", weights: { law: 4, pol: 3, edu: 3, biz: 1 } },
      { label: "Tijaabo saynis / kimistari", weights: { pharm: 4, med: 3, agri: 2, elec: 1 } },
      { label: "Mashruuc kombiyuutar ama naqshad", weights: { soft: 4, it: 3, civil: 1 } },
    ],
  },
  {
    id: "b5",
    stage: "B",
    type: "tradeoff",
    prompt: "Xooggaaga ugu weyn?",
    options: [
      { label: "Hoggaamin, suuq, iyo wada-hadal", weights: { biz: 4, pol: 3, edu: 2, law: 2 } },
      { label: "Farsamo sax ah iyo nidaam", weights: { elec: 3, soft: 3, it: 2, pharm: 2, econ: 2 } },
    ],
  },
  {
    id: "c1",
    stage: "C",
    type: "likert",
    prompt: "Waan u diyaar ahay shaqo-barasho culus (habeen iyo maalmeed) sannado badan.",
    likertLow: { it: 1, biz: 1, edu: 1, agri: 1 },
    likertHigh: { med: 5, elec: 3, civil: 3, law: 2, pharm: 3 },
  },
  {
    id: "c2",
    stage: "C",
    type: "tradeoff",
    prompt: "Muddo waxbarasho?",
    options: [
      { label: "3–4 sano, dhaqso shaqo", weights: { it: 3, biz: 3, edu: 3, nurs: 2, pol: 2 } },
      { label: "5–6+ sano, khibrad qoto dheer", weights: { med: 5, elec: 2, civil: 2, pharm: 2, law: 1 } },
    ],
  },
  {
    id: "c3",
    stage: "C",
    type: "tradeoff",
    prompt: "Maxaad door bidaa mustaqbalka?",
    options: [
      { label: "Mushaar sare, xitaa haddii shaqadu adag tahay", weights: { med: 3, elec: 3, soft: 3, law: 2, econ: 2 } },
      { label: "Dheellitir nolosha iyo waqti dabacsan", weights: { edu: 3, it: 2, agri: 2, nurs: 2, biz: 1 } },
    ],
  },
  {
    id: "c4",
    stage: "C",
    type: "scenario",
    prompt: "Haddii mashruuc adag ku fashilmo, maxaad samayn lahayd?",
    options: [
      { label: "Dib u xisaabi oo tijaabi mar kale (farsamo)", weights: { soft: 3, elec: 3, mech: 3, civil: 2 } },
      { label: "La tasho kooxda oo qorshe cusub samee", weights: { biz: 3, pol: 3, edu: 2, nurs: 2 } },
      { label: "Akhri xeer / caddayn ka hor intaadan dhaqaaqin", weights: { law: 4, pharm: 2, med: 2, econ: 1 } },
    ],
  },
  {
    id: "t1",
    stage: "C",
    type: "tradeoff",
    prompt: "Haddii labada kulliyadood ay isku dhow yihiin: ma door bidaa caafimaad mise injineernimo?",
    options: [
      { label: "Caafimaad iyo daryeel dad", weights: { med: 4, nurs: 3, pharm: 3 } },
      { label: "Injineernimo iyo tignoolajiyad", weights: { elec: 3, civil: 3, soft: 3, mech: 3, it: 2 } },
    ],
  },
  {
    id: "t2",
    stage: "C",
    type: "tradeoff",
    prompt: "Haddii weli isku dhow yihiin: ma door bidaa dadka iyo doodda, mise nidaam iyo xog?",
    options: [
      { label: "Dad, dood, iyo maamul", weights: { law: 3, pol: 3, edu: 3, biz: 2 } },
      { label: "Xog, nidaam, iyo farsamo", weights: { econ: 3, it: 3, soft: 2, pharm: 1 } },
    ],
  },
];

export const CORE_QUESTION_IDS = QUESTIONS.filter((q) => !q.id.startsWith("t")).map((q) => q.id);
export const TIE_QUESTION_IDS = ["t1", "t2"];

export const ROADMAPS: Record<FacultyId, { weeks: string[]; topics: string[]; prompt: string }> = {
  elec: {
    weeks: [
      "Toddobaadyada 1–2: dib u eeg xisaabta (algebra, vectors)",
      "3–4: fiisigis koronto (Ohm, Kirchhoff)",
      "5–8: wareegyo fudud + tijaabo guri",
      "9–12: MATLAB/Python aasaasi + mashruuc yar",
    ],
    topics: ["Ohm’s law", "DC circuits", "Transformers aasaas", "Safety koronto"],
    prompt: "Sharax 3 tallaabo oo aad ku xallin lahayd wareeg DC fudud.",
  },
  civil: {
    weeks: [
      "1–2: joomatari iyo xisaab dhismaha",
      "3–4: noocyada qalabka (sibidh, bir, alwaax)",
      "5–8: akhri naqshad fudud + cabbir",
      "9–12: mashruuc: qorshe guri yar / waddo",
    ],
    topics: ["Statics aasaas", "Qalabka dhismaha", "Safety goobta"],
    prompt: "Maxay yihiin 3 khatar oo goob dhismo ah iyo sida looga fogaado?",
  },
  soft: {
    weeks: [
      "1–2: Python ama JavaScript aasaas",
      "3–4: loops, arrays, functions",
      "5–8: mashruuc yar (calculator / to-do)",
      "9–12: Git + HTML/CSS + fikradda algorithms",
    ],
    topics: ["Variables", "Git", "Problem solving", "Web aasaas"],
    prompt: "Qor tillaabooyin aad ku dhisaysid app to-do fudud.",
  },
  mech: {
    weeks: [
      "1–2: fiisigis dhaqdhaqaaq",
      "3–4: xoogag iyo wareegyo",
      "5–8: naqshad qalab fudud",
      "9–12: kulayl iyo makiinado aasaasi",
    ],
    topics: ["Newton", "CAD aasaas", "Maintenance"],
    prompt: "Sidee u sharxi lahayd sida makiinad fudud u shaqeyso?",
  },
  med: {
    weeks: [
      "1–2: bayoloji unugga",
      "3–4: jidhka aadanaha — nidaamyada",
      "5–8: kimistari fudud + ereyada caafimaad",
      "9–12: anshax dhakhtar + akhris case",
    ],
    topics: ["Anatomy aasaas", "Ethics", "Study stamina"],
    prompt: "Maxay tahay mas'uuliyadda dhakhtarka marka bukaan uu diido daaweyn?",
  },
  nurs: {
    weeks: [
      "1–2: daryeel aasaasi iyo nadaafad",
      "3–4: calaamadaha vital",
      "5–8: isgaarsiin bukaan",
      "9–12: caafimaad bulsho",
    ],
    topics: ["Vitals", "Empathy", "Infection control"],
    prompt: "Sidee u dejin lahayd bukaan cabsi qaba ka hor daaweyn?",
  },
  pharm: {
    weeks: [
      "1–2: kimistari aasaas",
      "3–4: noocyada dawooyinka",
      "5–8: qiyaasta (dosage) fudud",
      "9–12: amniga dawada",
    ],
    topics: ["Organic aasaas", "Dosage", "Counseling"],
    prompt: "Maxaad u sheegi lahayd qof qalad u isticmaalaya antibiyootik?",
  },
  it: {
    weeks: [
      "1–2: hardware vs software",
      "3–4: shabakad guri",
      "5–8: Linux aasaas + troubleshooting",
      "9–12: amniga password iyo backup",
    ],
    topics: ["Networking", "OS", "Cyber hygiene"],
    prompt: "Tusaha 5 tallaabo oo aad ku xallin lahayd internet ka ma shaqeynayo.",
  },
  biz: {
    weeks: [
      "1–2: fikradda ganacsi yar",
      "3–4: miisaaniyad fudud",
      "5–8: suuq-geyn iyo macaamiil",
      "9–12: qorshe 90-maalmood",
    ],
    topics: ["Cash flow", "Marketing", "Leadership"],
    prompt: "Qor qorshe 1 bog ah ganacsi yar oo Muqdisho.",
  },
  econ: {
    weeks: [
      "1–2: sahay iyo baahida",
      "3–4: sicir-barar iyo lacag",
      "5–8: Excel / tirakoob fudud",
      "9–12: akhri warbixin dhaqaale",
    ],
    topics: ["Supply-demand", "Inflation", "Data"],
    prompt: "Sharax sida sicir-bararku u saameeyo qoys Muqdisho.",
  },
  law: {
    weeks: [
      "1–2: farqiga shareeco iyo sharci madaniga",
      "3–4: akhris xeer fudud",
      "5–8: dood iyo qoraal kiis",
      "9–12: anshax qareen",
    ],
    topics: ["Legal reading", "Argument", "Ethics"],
    prompt: "Dood 5 qodob ah: maxay tahay cadaalad maxkamad dhexdhexaad ah?",
  },
  edu: {
    weeks: [
      "1–2: sida ardaygu u barto",
      "3–4: qorshe cashar",
      "5–8: maamul fasal",
      "9–12: qiimeyn fudud",
    ],
    topics: ["Lesson plan", "Classroom", "Assessment"],
    prompt: "Samee qorshe cashar 40 daqiiqo xisaab fasalka 8aad.",
  },
  agri: {
    weeks: [
      "1–2: ciidda iyo biyo",
      "3–4: dalagyada Soomaaliya",
      "5–8: xoolaha iyo caafimaadkooda",
      "9–12: deegaan iyo cunto",
    ],
    topics: ["Soil", "Crops", "Climate"],
    prompt: "3 hab oo beer fudud loogu waraabin karo biyo yar.",
  },
  pol: {
    weeks: [
      "1–2: nidaamka dawladda",
      "3–4: xuquuqda muwaadin",
      "5–8: qoraal siyaasadeed fudud",
      "9–12: NGO iyo maamul",
    ],
    topics: ["Civics", "Policy", "Writing"],
    prompt: "Qor talo 1 bog ah sidii loo horumarin lahaa dugsiga xaafadda.",
  },
};

export const CHECKLIST_90: Record<FacultyId, string[]> = Object.fromEntries(
  FACULTIES.map((f) => [
    f.id,
    [
      `Akhriso 3 buug / maqaal aasaasi oo ku saabsan ${f.nameSo}`,
      "Samee jadwal waxbarasho toddobaadle ah (5 maalmood × 45 daqiiqo)",
      "Hel macallin ama saaxiib aad kula xisaabtanto",
      "Dhammaystir 1 mashruuc yar oo gacantaada ah",
      "Qor xusuus-qor xirfadaha aad u baahan tahay",
      "Baadh 2 jaamacadood oo Soomaaliya ah oo kulliyaddan bixiya",
      "Tababar hadalka Ingiriisiga xirfadeed (30 daqiiqo/maalintii)",
      "Samee liis su'aalo aad weydiiso arday hore",
      "Dib u eeg xisaabta ama qoraalka aasaasiga ah toddobaad kasta",
      "Dhammaystir is-hubinta Pro ee 90-ka maalmood",
    ],
  ])
) as Record<FacultyId, string[]>;
