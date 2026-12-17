export const WHATSAPP_NUMBER = (
  import.meta.env?.VITE_ACADEMY_WHATSAPP || "2348100723836"
).replace(/\D/g, "");
export const WHATSAPP_DISPLAY = "+234 810 072 3836";
export const ACADEMY_EMAIL = "info@quranhorizonacademy.com";

export const THEMES = [
  { id: "bright", label: "Bright", dot: "#064E3B" },
  { id: "dark", label: "Dark", dot: "#041D15" },
  { id: "sand", label: "Warm sand", dot: "#3F2E1E" }
];

export { MEDIA_ASSETS, IMAGE_CREDITS } from "./media-assets";
export { PROGRAMMES, findProgrammeBySlug } from "./programme-data";
export {
  HADITH_REFLECTIONS,
  PHOTOGRAPHIC_QUOTE,
  QURAN_REFLECTIONS
} from "./arabic-content";
export {
  FAQS,
  LEARNER_OPTIONS,
  PACE_OPTIONS,
  WHY_CHOOSE_ITEMS
} from "./site-content";
