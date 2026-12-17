import { useState } from "react";
import { BookOpen, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import {
  HADITH_REFLECTIONS,
  PHOTOGRAPHIC_QUOTE,
  QURAN_REFLECTIONS
} from "../../data/academyData";
import { ResponsivePicture } from "../ResponsivePicture/ResponsivePicture";
import "./ReflectionSection.css";
export function ReflectionSection() {
  const [activeTab, setActiveTab] = useState("quran");
  const [quranIndex, setQuranIndex] = useState(0);
  const [hadithIndex, setHadithIndex] = useState(0);
  const collection = activeTab === "quran" ? QURAN_REFLECTIONS : HADITH_REFLECTIONS;
  const activeIndex = activeTab === "quran" ? quranIndex : hadithIndex;
  const current = collection[activeIndex] ?? collection[0];
  const setCurrentIndex = (next) => {
    const wrapped = (next + collection.length) % collection.length;
    if (activeTab === "quran") {
      setQuranIndex(wrapped);
    } else {
      setHadithIndex(wrapped);
    }
  };
  const handleTabKeyDown = (e) => {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      setActiveTab((prev) => prev === "quran" ? "hadith" : "quran");
    }
  };
  return <section
    id="reflections"
    aria-labelledby="reflections-heading"
    className="reflectionsection__utility-001 pattern-dots"
  >
      <div className="reflectionsection__utility-002">
        <div className="reflectionsection__utility-003">
          <div>
            <p className="reflectionsection__utility-004">
              Daily Inspiration
            </p>
            <h2
    id="reflections-heading"
    className="reflectionsection__utility-005 font-display"
  >
              Reflections from Quran &amp; Sunnah
            </h2>
          </div>

          <div
    role="tablist"
    aria-label="Reflection category"
    onKeyDown={handleTabKeyDown}
    className="reflectionsection__utility-006"
  >
            <button
    id="tab-quran"
    type="button"
    role="tab"
    aria-selected={activeTab === "quran"}
    aria-controls="reflection-panel"
    onClick={() => setActiveTab("quran")}
    className={`reflectionsection__utility-031 ${activeTab === "quran" ? "reflectionsection__utility-033" : "reflectionsection__utility-034"} `}
  >
              <BookOpen size={15} aria-hidden="true" />
              Quranic Verse
            </button>
            <button
    id="tab-hadith"
    type="button"
    role="tab"
    aria-selected={activeTab === "hadith"}
    aria-controls="reflection-panel"
    onClick={() => setActiveTab("hadith")}
    className={`reflectionsection__utility-031 ${activeTab === "hadith" ? "reflectionsection__utility-033" : "reflectionsection__utility-034"} `}
  >
              <Sparkles size={15} aria-hidden="true" />
              Hadith
            </button>
          </div>
        </div>

        <div
    id="reflection-panel"
    role="tabpanel"
    aria-labelledby={activeTab === "quran" ? "tab-quran" : "tab-hadith"}
    className="reflectionsection__utility-007"
  >
          <div className="reflectionsection__utility-008">
            <div
    className="reflectionsection__utility-009 pattern-lattice"
    aria-hidden="true"
  />

            <div className="reflectionsection__utility-010">
              <div className="reflectionsection__utility-011">
                <span>
                  {activeTab === "quran" ? "Quranic Verse" : "Authentic Hadith"}
                </span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">
                  {activeIndex + 1} of {collection.length}
                </span>
              </div>

              <div
    key={current.id}
    aria-live="polite"
    className="reflectionsection__utility-012 qha-fade-in"
  >
                <p
    lang="ar"
    dir="rtl"
    className="reflectionsection__utility-013 font-arabic"
  >
                  {current.arabic}
                </p>

                <p className="reflectionsection__utility-014 font-display">
                  “{current.translation}”
                </p>

                <p className="reflectionsection__utility-015">
                  {current.source}
                </p>

                <p className="reflectionsection__utility-016">
                  {current.reflection}
                </p>
              </div>
            </div>

            <div className="reflectionsection__utility-017">
              <button
    type="button"
    onClick={() => setCurrentIndex(activeIndex - 1)}
    aria-label="Previous reflection"
    className="reflectionsection__utility-018"
  >
                <ChevronLeft size={15} aria-hidden="true" />
                Previous
              </button>

              <div
    className="reflectionsection__utility-019"
    role="group"
    aria-label="Select reflection"
  >
                {collection.map((item, idx) => {
    const selected = idx === activeIndex;
    return <button
      key={item.id}
      type="button"
      onClick={() => setCurrentIndex(idx)}
      aria-label={`View ${activeTab === "quran" ? "verse" : "hadith"} ${idx + 1} of ${collection.length}`}
      aria-pressed={selected}
      className={`reflectionsection__utility-036 tabular-nums ${selected ? "reflectionsection__utility-037" : "reflectionsection__utility-038"} `}
    >
                      {idx + 1}
                    </button>;
  })}
              </div>

              <button
    type="button"
    onClick={() => setCurrentIndex(activeIndex + 1)}
    aria-label="Next reflection"
    className="reflectionsection__utility-018"
  >
                Next
                <ChevronRight size={15} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <article
    aria-label="Featured Quranic quote"
    className="reflectionsection__utility-020"
  >
          <div className="reflectionsection__utility-021">
            <div className="reflectionsection__utility-022">
              <ResponsivePicture
    asset={PHOTOGRAPHIC_QUOTE.image}
    sizes="(min-width: 768px) 1152px, 94vw"
    alt={PHOTOGRAPHIC_QUOTE.alt}
    className="reflectionsection__utility-023"
  />
            </div>

            <div
    className="reflectionsection__utility-024"
    aria-hidden="true"
  />

            <div className="reflectionsection__utility-025">
              <p className="reflectionsection__utility-026">
                Seeking Knowledge
              </p>

              <p
    lang="ar"
    dir="rtl"
    className="reflectionsection__utility-027 font-arabic"
  >
                {PHOTOGRAPHIC_QUOTE.arabic}
              </p>

              <p className="reflectionsection__utility-028 font-display">
                “{PHOTOGRAPHIC_QUOTE.translation}”
              </p>

              <p className="reflectionsection__utility-029">
                {PHOTOGRAPHIC_QUOTE.source}
              </p>

              <p className="reflectionsection__utility-030">
                {PHOTOGRAPHIC_QUOTE.caption}
              </p>
            </div>
          </div>
        </article>
      </div>
    </section>;
}
