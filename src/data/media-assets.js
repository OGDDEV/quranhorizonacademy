export const MEDIA_ASSETS = {
  heroClass: {
    src: "/assets/media/hero-class-800.jpg",
    avifSrcSet: "/assets/media/hero-class-480.avif 480w, /assets/media/hero-class-800.avif 800w, /assets/media/hero-class-1000.avif 1000w",
    webpSrcSet: "/assets/media/hero-class-480.webp 480w, /assets/media/hero-class-800.webp 800w, /assets/media/hero-class-1000.webp 1000w",
    fallbackSrcSet: "/assets/media/hero-class-480.jpg 480w, /assets/media/hero-class-800.jpg 800w, /assets/media/hero-class-1000.jpg 1000w",
    width: 1e3,
    height: 665,
    credit: {
      label: "Quran lesson at Lala Mustafa Paşa Mosque, Erzurum",
      author: "Dosseman",
      license: "CC BY-SA 4.0",
      url: "https://commons.wikimedia.org/wiki/File:Erzurum_Lala_Mustafa_Pa%C5%9Fa_mosque_Quran_lesson_in_2011_8562.jpg"
    }
  },
  quoteMosque: {
    src: "/assets/media/quote-mosque-600.jpg",
    avifSrcSet: "/assets/media/quote-mosque-480.avif 480w, /assets/media/quote-mosque-600.avif 600w",
    webpSrcSet: "/assets/media/quote-mosque-480.webp 480w, /assets/media/quote-mosque-600.webp 600w",
    fallbackSrcSet: "/assets/media/quote-mosque-480.jpg 480w, /assets/media/quote-mosque-600.jpg 600w",
    width: 600,
    height: 400
  },
  reading: {
    src: "/assets/media/reading-lesson-800.jpg",
    avifSrcSet: "/assets/media/reading-lesson-480.avif 480w, /assets/media/reading-lesson-800.avif 800w",
    webpSrcSet: "/assets/media/reading-lesson-480.webp 480w, /assets/media/reading-lesson-800.webp 800w",
    fallbackSrcSet: "/assets/media/reading-lesson-480.jpg 480w, /assets/media/reading-lesson-800.jpg 800w",
    width: 800,
    height: 533,
    credit: {
      label: "Berbagi ilmu dibulan Ramadhan (Quran reading guidance)",
      author: "Dikyedarling",
      license: "CC BY-SA 4.0",
      url: "https://commons.wikimedia.org/wiki/File:Berbagi_ilmu_dibulan_Ramadhan.jpg"
    }
  },
  hifz: {
    src: "/assets/media/hifz-study-800.jpg",
    avifSrcSet: "/assets/media/hifz-study-480.avif 480w, /assets/media/hifz-study-800.avif 800w",
    webpSrcSet: "/assets/media/hifz-study-480.webp 480w, /assets/media/hifz-study-800.webp 800w",
    fallbackSrcSet: "/assets/media/hifz-study-480.jpg 480w, /assets/media/hifz-study-800.jpg 800w",
    width: 800,
    height: 450
  },
  tajweed: {
    src: "/assets/media/tajweed-recitation-800.jpg",
    avifSrcSet: "/assets/media/tajweed-recitation-480.avif 480w, /assets/media/tajweed-recitation-800.avif 800w",
    webpSrcSet: "/assets/media/tajweed-recitation-480.webp 480w, /assets/media/tajweed-recitation-800.webp 800w",
    fallbackSrcSet: "/assets/media/tajweed-recitation-480.jpg 480w, /assets/media/tajweed-recitation-800.jpg 800w",
    width: 800,
    height: 533
  },
  arabic: {
    src: "/assets/media/arabic-study-500.jpg",
    avifSrcSet: "/assets/media/arabic-study-400.avif 400w, /assets/media/arabic-study-500.avif 500w",
    webpSrcSet: "/assets/media/arabic-study-400.webp 400w, /assets/media/arabic-study-500.webp 500w",
    fallbackSrcSet: "/assets/media/arabic-study-400.jpg 400w, /assets/media/arabic-study-500.jpg 500w",
    width: 500,
    height: 750
  },
  calligraphy: {
    src: "/assets/media/calligraphy-banner-400.jpg",
    avifSrcSet: "/assets/media/calligraphy-banner-400.avif 400w",
    webpSrcSet: "/assets/media/calligraphy-banner-400.webp 400w",
    fallbackSrcSet: "/assets/media/calligraphy-banner-400.jpg 400w",
    width: 400,
    height: 308
  },
  founder: {
    src: "/assets/media/founder-portrait-720.webp",
    avifSrcSet: "/assets/media/founder-portrait-480.avif 480w, /assets/media/founder-portrait-720.avif 720w",
    webpSrcSet: "/assets/media/founder-portrait-480.webp 480w, /assets/media/founder-portrait-720.webp 720w",
    fallbackSrcSet: "/assets/media/founder-portrait-720.webp 720w",
    width: 720,
    height: 1080
  }
};

export const IMAGE_CREDITS = [
  MEDIA_ASSETS.heroClass.credit,
  MEDIA_ASSETS.reading.credit
];
