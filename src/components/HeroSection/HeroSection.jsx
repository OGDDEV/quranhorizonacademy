import { ArrowRight, BookOpen, Layers, Users } from "lucide-react";
import { MEDIA_ASSETS } from "../../data/academyData";
import { AppLink } from "../AppLink/AppLink";
import { ResponsivePicture } from "../ResponsivePicture/ResponsivePicture";
import "./HeroSection.css";

export function HeroSection({ onNavigate }) {
  return (
    <section id="home" className="hero-section">
      <div
        className="hero-section__background-pattern pattern-lattice"
        aria-hidden="true"
      />

      <div className="hero-section__container">
        <div className="qha-fade-in">
          <p className="hero-section__eyebrow">
            Quran Horizon Academy · Online &amp; In-Person
          </p>

          <h1 className="hero-section__title font-display">
            Begin Your Journey With the{" "}
            <span className="hero-section__title-highlight">
              Quran
              <svg
                className="hero-section__title-underline"
                viewBox="0 0 120 12"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M2 9 Q 60 2 118 7"
                  fill="none"
                  stroke="var(--gold)"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          <p className="hero-section__intro">
            A dedicated academy for Quran and Arabic education, helping
            students of all levels recite, understand, and build a lasting
            connection with the Words of Allah.
          </p>

          <div className="hero-section__actions">
            <AppLink
              to="/admissions"
              onNavigate={onNavigate}
              className="hero-section__action-primary"
            >
              Enroll Now
              <ArrowRight size={16} />
            </AppLink>
            <AppLink
              to="/programmes"
              onNavigate={onNavigate}
              className="hero-section__action-secondary"
            >
              <BookOpen size={16} className="hero-section__icon" />
              Explore Programmes
            </AppLink>
          </div>

          <div className="hero-section__features">
            <span className="hero-section__feature-first">
              <BookOpen size={16} className="hero-section__icon" />
              Quran Learning
            </span>
            <span
              className="hero-section__feature-separator"
              aria-hidden="true"
            />
            <span className="hero-section__feature-middle">
              <Layers size={16} className="hero-section__icon" />
              Arabic Language
            </span>
            <span
              className="hero-section__feature-separator"
              aria-hidden="true"
            />
            <span className="hero-section__feature-last">
              <Users size={16} className="hero-section__icon" />
              Children, Teens &amp; Adults
            </span>
          </div>
        </div>

        <div className="hero-section__visual">
          <div
            className="hero-section__visual-outline arch"
            aria-hidden="true"
          />
          <div className="hero-section__image-card arch">
            <ResponsivePicture
              asset={MEDIA_ASSETS.heroClass}
              priority
              sizes="(min-width: 1024px) 490px, (min-width: 640px) 490px, 92vw"
              alt="Teacher guiding attentive students reading from open Qurans during a lesson"
              className="hero-section__image"
            />
            <div
              className="hero-section__image-overlay"
              aria-hidden="true"
            />
            <div className="hero-section__image-caption">
              <div>
                <p
                  lang="ar"
                  dir="rtl"
                  className="hero-section__arabic-word font-arabic"
                >
                  اقْرَأْ
                </p>
                <p className="hero-section__image-caption-text">
                  Structured recitation &amp; Arabic study
                </p>
              </div>
              <span className="hero-section__image-badge">
                Beginner-friendly
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="hero-section__wave" aria-hidden="true">
        <svg
          viewBox="0 0 1200 90"
          className="hero-section__wave-svg"
          preserveAspectRatio="none"
        >
          <path
            d="M0 58 Q 220 14 440 48 T 880 38 T 1200 54 V90 H0 Z"
            fill="var(--green-soft)"
            fillOpacity="0.65"
          />
          <path
            d="M0 72 Q 300 42 620 68 T 1200 66 V90 H0 Z"
            fill="var(--surface)"
          />
        </svg>
      </div>
    </section>
  );
}
