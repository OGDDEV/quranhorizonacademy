import { useState } from "react";
import { ArrowRight, ChevronDown, MessageCircle } from "lucide-react";
import { AppLink } from "../../components/AppLink/AppLink";
import { FAQS } from "../../data/academyData";
import "./faq.css";
const CATEGORIES = [
  "All",
  "Getting Started",
  "Lessons & Ages",
  "Admissions"
];
export function FaqPage({ onNavigate }) {
  const [category, setCategory] = useState("All");
  const [openQuestion, setOpenQuestion] = useState(
    FAQS[0]?.q ?? null
  );
  const visibleFaqs = category === "All" ? FAQS : FAQS.filter((f) => f.category === category);
  return <div className="page-shell">
      <section className="faq__utility-001">
        <div className="faq__utility-002">
          <nav
    aria-label="Breadcrumb"
    className="faq__utility-003"
  >
            <AppLink
    to="/"
    onNavigate={onNavigate}
    className="faq__utility-004"
  >
              Home
            </AppLink>
            <span className="faq__utility-005" aria-hidden="true">
              /
            </span>
            <span className="faq__utility-006">FAQ</span>
          </nav>

          <h1 className="faq__utility-007 font-display">
            Frequently Asked Questions
          </h1>
          <p className="faq__utility-008">
            Clear answers about beginner readiness, lesson formats, age groups,
            and WhatsApp admissions.
          </p>

          <div
    role="group"
    aria-label="Filter questions by topic"
    className="faq__utility-009"
  >
            {CATEGORIES.map((cat) => <button
    key={cat}
    type="button"
    onClick={() => setCategory(cat)}
    className={`faq__utility-023 ${category === cat ? "faq__utility-024" : "faq__utility-025"} `}
  >
                {cat}
              </button>)}
          </div>
        </div>
      </section>

      <section className="faq__utility-010">
        <div className="faq__utility-002">
          <div className="faq__utility-011">
            {visibleFaqs.map((item) => {
    const open = openQuestion === item.q;
    return <div
      key={item.q}
      className={`faq__utility-026 ${open ? "faq__utility-027" : "faq__utility-028"} `}
    >
                  <button
      type="button"
      onClick={() => setOpenQuestion(open ? null : item.q)}
      aria-expanded={open}
      className="faq__utility-012"
    >
                    <div>
                      <span className="faq__utility-013">
                        {item.category}
                      </span>
                      <span className="faq__utility-014">
                        {item.q}
                      </span>
                    </div>
                    <span
      className={`faq__utility-029 ${open ? "faq__utility-030" : "faq__utility-031"} `}
    >
                      <ChevronDown
      size={17}
      className={`faq__utility-032 ${open ? "faq__utility-033" : ""} `}
    />
                    </span>
                  </button>

                  <div className="qha-accordion" data-open={open}>
                    <div>
                      <p className="faq__utility-015">
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>;
  })}
          </div>

          <div className="faq__utility-016">
            <div>
              <h2 className="faq__utility-017 font-display">
                Have a specific question?
              </h2>
              <p className="faq__utility-018">
                Message us directly or submit your admission enquiry.
              </p>
            </div>
            <div className="faq__utility-019">
              <AppLink
    to="/contact"
    onNavigate={onNavigate}
    className="faq__utility-020"
  >
                <MessageCircle size={15} className="faq__utility-021" />
                Contact Us
              </AppLink>
              <AppLink
    to="/admissions"
    onNavigate={onNavigate}
    className="faq__utility-022"
  >
                Enroll Now
                <ArrowRight size={15} />
              </AppLink>
            </div>
          </div>
        </div>
      </section>
    </div>;
}
