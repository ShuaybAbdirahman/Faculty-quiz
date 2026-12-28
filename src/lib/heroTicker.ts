import type { LocalizedString } from "../data/quizData";

export type TickerAccent = "emerald" | "gold" | "sky" | "violet" | "rose";

export interface HeroTickerSlide {
  id: string;
  tag: LocalizedString;
  text: LocalizedString;
  arabicLine?: string;
  accent: TickerAccent;
}

/**
 * Automatic Friday Eve / Friday Day Salawat reminder:
 * - Thursday >= 18:00 through Friday < 07:00 => Friday Night
 * - Friday >= 07:00 through Friday < 18:00   => Friday Day
 * - All other times                          => null
 */
export function getFridaySalawatSlide(now: Date = new Date()): HeroTickerSlide | null {
  const day = now.getDay();
  const hour = now.getHours();

  const isFridayNight = (day === 4 && hour >= 18) || (day === 5 && hour < 7);
  const isFridayDay = day === 5 && hour >= 7 && hour < 18;

  if (isFridayNight) {
    return {
      id: "friday_night_salawat",
      tag: { so: "Habeenka Jimcaha", en: "Friday Night", ar: "ليلة الجمعة" },
      text: {
        so: "Caawa waa habeen Jimce ah, ku salli Nabiga (SCW)",
        en: "Tonight is Friday night, send blessings upon the Prophet (PBUH)",
        ar: "الليلة ليلة الجمعة، صلّوا على النبي ﷺ",
      },
      arabicLine: "اللَّهُمَّ صَلِّ وَسَلِّمْ وَبَارِكْ عَلَى نَبِيِّنَا مُحَمَّدٍ ﷺ",
      accent: "emerald",
    };
  }

  if (isFridayDay) {
    return {
      id: "friday_day_salawat",
      tag: { so: "Maalinta Jimcaha", en: "Blessed Friday", ar: "يوم الجمعة" },
      text: {
        so: "Maanta waa maalin Jimce ah, ku salli Nabiga (SCW)",
        en: "Today is Friday, send blessings upon the Prophet (PBUH)",
        ar: "اليوم يوم الجمعة، أكثروا من الصلاة على النبي ﷺ",
      },
      arabicLine: "اللَّهُمَّ صَلِّ وَسَلِّمْ وَبَارِكْ عَلَى نَبِيِّنَا مُحَمَّدٍ ﷺ",
      accent: "emerald",
    };
  }

  return null;
}

export const baseHeroSlides: HeroTickerSlide[] = [
  {
    id: "faculty_guide_brand",
    tag: { so: "Hagaha Kulliyadda", en: "Faculty Guide", ar: "دليل الكليات" },
    text: {
      so: "Hel Kulliyadda Kugu Habboon: 14 Kulliyadood (RIASEC)",
      en: "Find Your Best-Fit University Faculty: 14 Faculties",
      ar: "اكتشف الكلية الأنسب لك: ١٤ كلية جامعية",
    },
    accent: "gold",
  },
  {
    id: "somali_free",
    tag: { so: "Af-Soomaali", en: "Somali Free", ar: "الصومالية مجاناً" },
    text: {
      so: "Af-Soomaali Bilaash: Imtixaanka iyo Natiijada oo dhan",
      en: "Somali Language: 100% Free Quiz & Results",
      ar: "اللغة الصومالية مجانية ١٠٠٪",
    },
    accent: "emerald",
  },
  {
    id: "quick_8_min",
    tag: { so: "8 Daqiiqo", en: "8 Minutes", ar: "٨ دقائق" },
    text: {
      so: "25-30 Su'aalood oo kooban, natiijada Top 3 isla markiiba",
      en: "25-30 focused questions with instant Top 3 faculty matches",
      ar: "٢٥-٣٠ سؤالاً مركزاً مع أفضل ٣ كليات فوراً",
    },
    accent: "sky",
  },
  {
    id: "pro_roadmaps",
    tag: { so: "Khariidadaha", en: "Roadmaps", ar: "خارطة الطريق" },
    text: {
      so: "Khariidadaha AI, Injineernimada & 14-ka Kulliyadood",
      en: "AI, Engineering & All 14 Faculty Career Roadmaps",
      ar: "خارطة طريق الذكاء الاصطناعي والهندسة والكليات",
    },
    accent: "gold",
  },
  {
    id: "pro_70_questions",
    tag: { so: "Hagaha Waaxda", en: "Pro Guide", ar: "دليل الأقسام" },
    text: {
      so: "70 Su'aalood oo ku saabsan doorashada waaxdaada saxda ah",
      en: "70 Precision Questions to Pick Your Exact Department",
      ar: "٧٠ سؤالاً دقيقاً لاختيار تخصصك الجامعي",
    },
    accent: "violet",
  },
  {
    id: "checklist_90_days",
    tag: { so: "90-Maalmood", en: "90-Day Plan", ar: "خطة ٩٠ يوماً" },
    text: {
      so: "Qorshaha 90-ka Maalmood ee diyaarinta jaamacaddaada",
      en: "90-Day Checklist to Launch Your University Journey",
      ar: "قائمة ٩٠ يوماً للانطلاق في رحلتك الجامعية",
    },
    accent: "emerald",
  },
  {
    id: "somalia_universities",
    tag: { so: "Jaamacadaha", en: "Universities", ar: "الجامعات" },
    text: {
      so: "Isbarbar dhig Jaamacadaha Soomaaliya & Deeqaha Caalamiga ah",
      en: "Compare Somalia Universities & Global Scholarships",
      ar: "قارن بين جامعات الصومال والمنح الدولية",
    },
    accent: "sky",
  },
  {
    id: "future_skills",
    tag: { so: "Suuqa Shaqada", en: "Career Market", ar: "سوق العمل" },
    text: {
      so: "Xirfadaha mustaqbalka & warbixinta suuqa shaqada 2030",
      en: "High-income skills & 2030 future jobs outlook",
      ar: "المهارات المطلوبة وتوقعات سوق العمل ٢٠٣٠",
    },
    accent: "rose",
  },
  {
    id: "student_tools",
    tag: { so: "Qalabka Ardayga", en: "Student Tools", ar: "أدوات الطالب" },
    text: {
      so: "Xisaabiyaha GPA, jadwalka waxbarashada & diyaarinta wareysiga",
      en: "GPA Calculator, Study Planner & Interview Prep",
      ar: "حاسبة المعدل وجدول الدراسة والاستعداد للمقابلات",
    },
    accent: "violet",
  },
  {
    id: "founder",
    tag: { so: "Aasaasaha", en: "Founder", ar: "المؤسس" },
    text: {
      so: "Aasaasaha Hagaha Kulliyadda: ShuaybAbdirahman",
      en: "Founded by ShuaybAbdirahman for Somali students",
      ar: "مؤسس دليل الكليات: ShuaybAbdirahman",
    },
    accent: "gold",
  },
];

export function buildHeroTickerSlides(now: Date = new Date()): HeroTickerSlide[] {
  const fridaySlide = getFridaySalawatSlide(now);
  return fridaySlide ? [fridaySlide, ...baseHeroSlides] : [...baseHeroSlides];
}
