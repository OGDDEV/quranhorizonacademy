import {
  ArrowRight,
  Award,
  BookOpen,
  Code2,
  GraduationCap,
  HeartHandshake,
  MessageCircle,
  Sparkles
} from "lucide-react";
import { AppLink } from "../../components/AppLink/AppLink";
import { FounderPortraitArch } from "../../components/FounderPortraitArch/FounderPortraitArch";
import { WHATSAPP_NUMBER } from "../../data/academyData";
import { FOUNDER_PROFILE } from "./founder-content";
import "./about.css";
const CREDENTIALS = [
  {
    icon: BookOpen,
    title: "Hafidh of the Quran",
    detail: "A memoriser of the Quran, bringing a strong foundation in recitation and memorisation to his teaching."
  },
  {
    icon: GraduationCap,
    title: "Formal Arabic Training",
    detail: "Formal training in Arabic, alongside extensive experience teaching Quran, Tajweed, and Islamic Studies."
  },
  {
    icon: Award,
    title: "Teaching Experience",
    detail: "Extensive experience teaching Quran, Tajweed, and Islamic Studies to learners at different stages."
  },
  {
    icon: Code2,
    title: "Approximately 6 Years in Technology",
    detail: "Approximately six years exploring digital solutions, including AI, JavaScript, React, API integration, and blockchain."
  }
];
const TEACHING_PILLARS = [
  {
    icon: HeartHandshake,
    title: "Clarity & Patience",
    copy: "Every concept is broken down calmly so beginners feel encouraged rather than rushed or overwhelmed."
  },
  {
    icon: Sparkles,
    title: "Knowledge Applied Effectively",
    copy: "Known for strong subject command and practical teaching methods that turn rules into confident reading."
  },
  {
    icon: BookOpen,
    title: "Lifelong Connection",
    copy: "Focused on helping students build a lasting, sincere bond with the Quran and the Arabic language."
  }
];
export function FounderPage({ onNavigate }) {
  return <div className="page-shell">
      <section className="about__utility-001">
        <div className="about__utility-002">
          <nav
    aria-label="Breadcrumb"
    className="about__utility-003"
  >
            <AppLink
    to="/"
    onNavigate={onNavigate}
    className="about__utility-004"
  >
              Home
            </AppLink>
            <span className="about__utility-005" aria-hidden="true">
              /
            </span>
            <span className="about__utility-006">Founder</span>
          </nav>

          <div className="about__utility-007">
            <FounderPortraitArch />

            <div>
              <p className="about__utility-008">
                Meet Our Founder
              </p>
              <h1 className="about__utility-009 font-display">
                {FOUNDER_PROFILE.name}
              </h1>
              <p className="about__utility-010">
                {FOUNDER_PROFILE.biography}
              </p>

              <div className="about__utility-012">
                <AppLink
    to="/admissions"
    onNavigate={onNavigate}
    className="about__utility-013"
  >
                  Apply for Admission
                  <ArrowRight size={16} />
                </AppLink>
                <a
    href={`https://wa.me/${WHATSAPP_NUMBER}`}
    target="_blank"
    rel="noopener noreferrer"
    className="about__utility-014"
  >
                  <MessageCircle
    size={16}
    className="about__utility-015"
  />
                  Enquire on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="about__utility-016">
        <div className="about__utility-002">
          <h2 className="about__utility-017 font-display">
            Qualifications &amp; Experience
          </h2>
          <div className="about__utility-018">
            {CREDENTIALS.map((cred) => <div
    key={cred.title}
    className="about__utility-019"
  >
                <span className="about__utility-020">
                  <cred.icon size={20} />
                </span>
                <h3 className="about__utility-021 font-display">
                  {cred.title}
                </h3>
                <p className="about__utility-022">
                  {cred.detail}
                </p>
              </div>)}
          </div>
        </div>
      </section>

      <section className="about__utility-023">
        <div className="about__utility-002">
          <div className="about__utility-024">
            <p className="about__utility-008">
              Teaching Philosophy
            </p>
            <h2 className="about__utility-025 font-display">
              How Every Student Is Guided
            </h2>
          </div>

          <div className="about__utility-026">
            {TEACHING_PILLARS.map((item) => <div
    key={item.title}
    className="about__utility-027"
  >
                <span className="about__utility-028">
                  <item.icon size={18} />
                </span>
                <h3 className="about__utility-029 font-display">
                  {item.title}
                </h3>
                <p className="about__utility-022">
                  {item.copy}
                </p>
              </div>)}
          </div>

          <div className="about__utility-030">
            <div>
              <h3 className="about__utility-031 font-display">
                Ready to begin Quran or Arabic study?
              </h3>
              <p className="about__utility-032">
                Explore our structured programmes or submit an admission
                enquiry via WhatsApp.
              </p>
            </div>
            <AppLink
    to="/programmes"
    onNavigate={onNavigate}
    className="about__utility-033"
  >
              Explore Programmes
              <ArrowRight size={15} />
            </AppLink>
          </div>
        </div>
      </section>
    </div>;
}
