import { useState } from "react";
import {
  ArrowRight,
  AudioLines,
  Award,
  BadgeCheck,
  BookOpen,
  Code2,
  ChevronDown,
  GraduationCap,
  Languages,
  Layers,
  Users
} from "lucide-react";
import { AppLink } from "../../components/AppLink/AppLink";
import { FounderPortraitArch } from "../../components/FounderPortraitArch/FounderPortraitArch";
import { HeroSection } from "../../components/HeroSection/HeroSection";
import { ReflectionSection } from "../../components/ReflectionSection/ReflectionSection";
import { ResponsivePicture } from "../../components/ResponsivePicture/ResponsivePicture";
import {
  FAQS,
  MEDIA_ASSETS,
  PROGRAMMES,
  WHY_CHOOSE_ITEMS
} from "../../data/academyData";
import { FOUNDER_PROFILE } from "../About/founder-content";
import "./home.css";
function getProgrammeIcon(id) {
  switch (id) {
    case "reading":
      return BookOpen;
    case "hifz":
      return GraduationCap;
    case "tajweed":
      return AudioLines;
    case "arabic":
      return Languages;
  }
}
function getTrustIcon(id) {
  switch (id) {
    case "experienced":
      return BadgeCheck;
    case "personalised":
      return Users;
    case "structured":
      return Layers;
    default:
      return BookOpen;
  }
}
export function HomePage({ onNavigate }) {
  const [faqOpen, setFaqOpen] = useState(0);
  return <div className="page-shell">
      <HeroSection onNavigate={onNavigate} />

      <ReflectionSection />

      <section className="home__utility-001">
        <div className="home__utility-002">
          <div className="home__utility-003">
            <div className="home__utility-004">
              <span className="home__utility-005" aria-hidden="true" />
              <p className="home__utility-006">
                Our Programmes
              </p>
              <span className="home__utility-005" aria-hidden="true" />
            </div>

            <h2 className="home__utility-007 font-display">
              Structured Programmes for Lasting Growth
            </h2>
            <p className="home__utility-008">
              Explore each programme in detail to see who it is for, core
              curriculum steps, and how lessons begin.
            </p>
          </div>

          <div className="home__utility-009">
            {PROGRAMMES.map((prog) => {
    const Icon = getProgrammeIcon(prog.id);
    return <AppLink
      key={prog.id}
      to={prog.path}
      onNavigate={onNavigate}
      className="home__utility-010"
    >
                  <div className="home__utility-011">
                    <ResponsivePicture
      asset={prog.asset}
      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 94vw"
      alt={prog.alt}
      className={`home__utility-058 ${prog.imageClassName ?? ""} `}
    />
                    <span className="home__utility-012">
                      <Icon size={20} />
                    </span>
                  </div>

                  <div className="home__utility-013">
                    <h3 className="home__utility-014 font-display">
                      {prog.title}
                    </h3>
                    <p className="home__utility-015">
                      {prog.copy}
                    </p>
                    <span className="home__utility-016">
                      Learn More
                      <ArrowRight
      size={15}
      className="home__utility-017"
    />
                    </span>
                  </div>
                </AppLink>;
  })}
          </div>

          <div className="home__utility-018">
            <AppLink
    to="/programmes"
    onNavigate={onNavigate}
    className="home__utility-019"
  >
              Compare All Programmes &amp; Starting Point Finder
              <ArrowRight size={15} />
            </AppLink>
          </div>
        </div>
      </section>

      <section className="home__utility-020">
        <div className="home__utility-021">
          <FounderPortraitArch />

          <div>
            <p className="home__utility-022">
              Meet Our Founder
            </p>
            <h2 className="home__utility-023 font-display">
              {FOUNDER_PROFILE.name}
            </h2>
            <p className="home__utility-024">
              {FOUNDER_PROFILE.summary}
            </p>
            <div className="home__utility-025">
              <AppLink
    to="/founder"
    onNavigate={onNavigate}
    className="home__utility-026"
  >
                Read Full Founder Profile
                <ArrowRight size={15} />
              </AppLink>
            </div>
          </div>

          <div className="home__utility-027">
            {[
    { icon: BookOpen, title: "Hafidh of the Quran" },
    { icon: GraduationCap, title: "Formal Arabic Training" },
    { icon: Award, title: "Extensive Teaching Experience" },
    { icon: Code2, title: "About 6 Years in Technology" }
  ].map((item) => <div
    key={item.title}
    className="home__utility-028"
  >
                <span className="home__utility-029">
                  <item.icon size={19} />
                </span>
                <p className="home__utility-030">
                  {item.title}
                </p>
              </div>)}
          </div>
        </div>
      </section>

      <section className="home__utility-031">
        <div className="home__utility-002">
          <div className="home__utility-032">
            <div className="home__utility-004">
              <span className="home__utility-005" aria-hidden="true" />
              <p className="home__utility-006">
                Why Choose Us
              </p>
              <span className="home__utility-005" aria-hidden="true" />
            </div>
            <h2 className="home__utility-033 font-display">
              A Trusted Academy for Quran and Arabic Learning
            </h2>
          </div>

          <div className="home__utility-034">
            {WHY_CHOOSE_ITEMS.map((item) => {
    const Icon = getTrustIcon(item.id);
    return <div
      key={item.id}
      className="home__utility-035"
    >
                  <span className="home__utility-036">
                    <Icon size={21} />
                  </span>
                  <h3 className="home__utility-037 font-display">
                    {item.title}
                  </h3>
                  <p className="home__utility-038">
                    {item.description}
                  </p>
                </div>;
  })}
          </div>
        </div>
      </section>

      <section className="home__utility-039">
        <div className="home__utility-040">
          <div className="home__utility-032">
            <p className="home__utility-006">
              Common Questions
            </p>
            <h2 className="home__utility-041 font-display">
              Quick Answers
            </h2>
          </div>

          <div className="home__utility-042">
            {FAQS.slice(0, 3).map((f, i) => {
    const open = faqOpen === i;
    return <div
      key={f.q}
      className={`home__utility-059 ${open ? "home__utility-060" : "home__utility-061"} `}
    >
                  <button
      type="button"
      onClick={() => setFaqOpen(open ? null : i)}
      aria-expanded={open}
      className="home__utility-043"
    >
                    <span>{f.q}</span>
                    <span
      className={`home__utility-062 ${open ? "home__utility-063" : "home__utility-064"} `}
    >
                      <ChevronDown
      size={17}
      className={`home__utility-065 ${open ? "home__utility-066" : ""} `}
    />
                    </span>
                  </button>
                  <div className="qha-accordion" data-open={open}>
                    <div>
                      <p className="home__utility-044">
                        {f.a}
                      </p>
                    </div>
                  </div>
                </div>;
  })}
          </div>

          <div className="home__utility-045">
            <AppLink
    to="/faq"
    onNavigate={onNavigate}
    className="home__utility-046"
  >
              View all frequently asked questions
              <ArrowRight size={15} />
            </AppLink>
          </div>
        </div>
      </section>

      <section className="home__utility-047">
        <div className="home__utility-002">
          <div className="home__utility-048">
            <div className="home__utility-049">
              <div className="home__utility-050">
                <ResponsivePicture
    asset={MEDIA_ASSETS.calligraphy}
    sizes="(min-width: 1024px) 320px, 100vw"
    alt="Hand practising Arabic calligraphy beside an open Quran"
    className="home__utility-051"
  />
              </div>

              <div>
                <p className="home__utility-052">
                  Admissions Open
                </p>
                <h2 className="home__utility-053 font-display">
                  Start Your Learning Journey Today
                </h2>
                <p className="home__utility-054">
                  Send an admission enquiry directly via WhatsApp or get in
                  touch with any questions about classes and schedules.
                </p>
              </div>

              <div className="home__utility-055">
                <AppLink
    to="/admissions"
    onNavigate={onNavigate}
    className="home__utility-056"
  >
                  Apply for Admission
                  <ArrowRight size={16} />
                </AppLink>
                <AppLink
    to="/contact"
    onNavigate={onNavigate}
    className="home__utility-057"
  >
                  Contact Us
                </AppLink>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>;
}
