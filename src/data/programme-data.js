import { MEDIA_ASSETS } from "./media-assets";

export const PROGRAMMES = [
  {
    id: "reading",
    slug: "quran-reading",
    path: "/programmes/quran-reading",
    category: "quran",
    title: "Quran Reading",
    shortTitle: "Quran Reading",
    copy: "Learn to read the Quran correctly with proper pronunciation.",
    overview: "Designed for learners building a strong foundation from the Arabic alphabet through fluent, accurate Mushaf reading. Lessons progress patiently at your pace so every sound and vowel mark becomes second nature.",
    asset: MEDIA_ASSETS.reading,
    imageClassName: "programme-image--reading",
    alt: "Experienced Quran teacher guiding a student reading together from an open Mushaf",
    bestFor: "Complete beginners & foundational readers",
    start: "Start with letter sounds and joinings, then progress steadily to short words and verses.",
    focus: [
      "Arabic letter recognition",
      "Accurate vowel & pronunciation drills",
      "Fluent verse-by-verse reading"
    ],
    whoItIsFor: [
      "Complete beginners learning the Arabic alphabet for the first time",
      "Adults and children who know some letters and want confident reading fluency",
      "Learners returning to Quran recitation who want to strengthen foundational pronunciation"
    ],
    curriculumModules: [
      {
        title: "01. Letter Forms & Articulation",
        detail: "Master isolated and connected letter shapes alongside clear basic pronunciation."
      },
      {
        title: "02. Vowels, Sukoon & Shaddah",
        detail: "Read harakat, tanween, and doubled letters accurately in guided drills."
      },
      {
        title: "03. Connecting Words & Flowing Verses",
        detail: "Transition smoothly from short word combinations into full Quranic verses."
      }
    ]
  },
  {
    id: "hifz",
    slug: "hifz",
    path: "/programmes/hifz",
    category: "quran",
    title: "Quran Memorisation (Hifz)",
    shortTitle: "Hifz",
    copy: "A structured Hifz programme with guidance, revision and continuous support.",
    overview: "Memorising the Book of Allah requires consistency, realistic daily goals, and faithful revision. Our Hifz track pairs attentive teacher listening with a clear three-part rhythm covering new memorisation, recent consolidation, and long-term review.",
    asset: MEDIA_ASSETS.hifz,
    imageClassName: "programme-image--hifz",
    alt: "Young student memorising from an open Quran at a study desk",
    bestFor: "Learners committed to structured memorisation",
    start: "Begin with manageable daily portions paired with a consistent revision schedule.",
    focus: [
      "Measured daily memorisation targets",
      "Structured new & past revision",
      "Continuous teacher accountability"
    ],
    whoItIsFor: [
      "Children, teens, and adults ready for consistent memorisation",
      "Students aiming to memorise Juz Amma, selected Surahs, or longer portions",
      "Learners who have memorised previously and want structured revision support"
    ],
    curriculumModules: [
      {
        title: "01. Readiness & Goal Calibration",
        detail: "Confirm reading fluency and set a sustainable weekly memorisation pace."
      },
      {
        title: "02. New Memorisation (Sabaq)",
        detail: "Guided verse-by-verse memorisation checking pronunciation and flow."
      },
      {
        title: "03. Recent & Long-Term Revision",
        detail: "Structured review cycles so previously memorised Surahs remain firm."
      }
    ]
  },
  {
    id: "tajweed",
    slug: "tajweed",
    path: "/programmes/tajweed",
    category: "quran",
    title: "Tajweed",
    shortTitle: "Tajweed",
    copy: "Master the rules of Tajweed and recite the Quran with accuracy and beauty.",
    overview: "Tajweed gives every letter its rightful articulation and characteristic. Students move beyond memorising theoretical rules into calm, accurate, and measured application directly during live Quran recitation.",
    asset: MEDIA_ASSETS.tajweed,
    imageClassName: "programme-image--center",
    alt: "Close-up of a reciter reading carefully from an open Mushaf",
    bestFor: "Readers seeking rhythmic & articulation mastery",
    start: "Assess your current recitation, then refine articulation points and rules one by one.",
    focus: [
      "Makharij (articulation points)",
      "Applied Tajweed rules in recitation",
      "Clear, confident delivery"
    ],
    whoItIsFor: [
      "Students who can already read the Mushaf and want to refine accuracy",
      "Learners wanting clear guidance on Makharij, Sifaat, and Noon/Meem rules",
      "Hifz students aiming to pair memorisation with sound Tajweed application"
    ],
    curriculumModules: [
      {
        title: "01. Makharij & Sifaat al-Huruf",
        detail: "Refine the exact origin and qualities of each Arabic letter during recitation."
      },
      {
        title: "02. Noon Sakinah, Tanween & Meem Rules",
        detail: "Practise Izhar, Idgham, Iqlab, and Ikhfa directly within verses."
      },
      {
        title: "03. Madd, Stopping & Applied Recitation",
        detail: "Apply elongation timings and natural pauses with calm, measured flow."
      }
    ]
  },
  {
    id: "arabic",
    slug: "arabic",
    path: "/programmes/arabic",
    category: "arabic",
    title: "Arabic Language",
    shortTitle: "Arabic",
    copy: "Learn Arabic reading, writing, grammar and comprehension with a practical approach.",
    overview: "This programme builds practical fluency across reading, writing, vocabulary, and grammar, helping students understand both everyday Arabic and Quranic expressions.",
    asset: MEDIA_ASSETS.arabic,
    imageClassName: "programme-image--center",
    alt: "Open Arabic study book and notebook beside a laptop",
    bestFor: "Students building everyday & Quranic Arabic fluency",
    start: "Build practical vocabulary and sentence patterns alongside clear grammatical foundations.",
    focus: [
      "Reading & Arabic script writing",
      "Grammar taught in living context",
      "Speaking & text comprehension"
    ],
    whoItIsFor: [
      "Beginners starting Arabic reading, writing, and core vocabulary",
      "Students wanting to understand Quranic phrases and classical texts directly",
      "Learners seeking structured grammar explained with clarity and patience"
    ],
    curriculumModules: [
      {
        title: "01. Script, Vocabulary & Core Expressions",
        detail: "Build comfort reading and writing Arabic while using essential daily vocabulary."
      },
      {
        title: "02. Practical Grammar (Nahw & Sarf)",
        detail: "Understand sentence structure and word patterns through clear examples."
      },
      {
        title: "03. Comprehension & Guided Conversation",
        detail: "Strengthen listening, reading comprehension, and confident expression."
      }
    ]
  }
];

export function findProgrammeBySlug(slug) {
  const normalized = slug.toLowerCase();
  if (normalized === "reading") {
    return PROGRAMMES.find((programme) => programme.id === "reading");
  }
  return PROGRAMMES.find(
    (programme) =>
      programme.slug === normalized || programme.id === normalized
  );
}
