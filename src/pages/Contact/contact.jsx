import { useRef, useState } from "react";
import {
  AlertCircle,
  ArrowRight,
  Check,
  Copy,
  Mail,
  MapPin,
  MessageCircle
} from "lucide-react";
import { AppLink } from "../../components/AppLink/AppLink";
import {
  ACADEMY_EMAIL,
  WHATSAPP_DISPLAY,
  WHATSAPP_NUMBER
} from "../../data/academyData";
import { validatePersonName } from "../../utils/validation";
import "./contact.css";
export function ContactPage({ onNavigate }) {
  const [senderName, setSenderName] = useState("");
  const [topic, setTopic] = useState("General Enquiry");
  const [question, setQuestion] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const [error, setError] = useState("");
  const [prepared, setPrepared] = useState(null);
  const [copied, setCopied] = useState(false);
  const nameRef = useRef(null);
  const questionRef = useRef(null);
  const handleSubmit = (e) => {
    e.preventDefault();
    const errors = {};
    let firstInvalid = null;
    const nameResult = validatePersonName(senderName, "your name");
    if (!nameResult.valid) {
      errors.name = nameResult.error;
      firstInvalid = "name";
    }
    const cleanQuestion = question.trim().replace(/\s+/g, " ");
    if (!cleanQuestion) {
      errors.question = "Please enter your question or message.";
      if (!firstInvalid) firstInvalid = "question";
    } else if (cleanQuestion.length < 5) {
      errors.question = "Please enter a brief question (at least 5 characters).";
      if (!firstInvalid) firstInvalid = "question";
    }
    if (firstInvalid) {
      setFieldErrors(errors);
      setError(errors[firstInvalid] ?? "Please review the highlighted fields.");
      setPrepared(null);
      if (firstInvalid === "name") {
        nameRef.current?.focus();
      } else {
        questionRef.current?.focus();
      }
      return;
    }
    setSenderName(nameResult.value);
    setQuestion(question.trim());
    setFieldErrors({});
    setError("");
    setPrepared(
      [
        "*QURAN HORIZON ACADEMY \u2014 CONTACT ENQUIRY*",
        `Name: ${nameResult.value}`,
        `Topic: ${topic}`,
        `Message: ${question.trim()}`
      ].join("\n")
    );
  };
  const whatsappUrl = prepared ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(prepared)}` : `https://wa.me/${WHATSAPP_NUMBER}`;
  const handleCopy = async () => {
    if (!prepared) return;
    try {
      await navigator.clipboard.writeText(prepared);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
    }
  };
  return <div className="page-shell">
      <section className="contact__utility-001">
        <div className="contact__utility-002">
          <nav
    aria-label="Breadcrumb"
    className="contact__utility-003"
  >
            <AppLink
    to="/"
    onNavigate={onNavigate}
    className="contact__utility-004"
  >
              Home
            </AppLink>
            <span className="contact__utility-005" aria-hidden="true">
              /
            </span>
            <span className="contact__utility-006">Contact</span>
          </nav>

          <h1 className="contact__utility-007 font-display">
            Get in Touch
          </h1>
          <p className="contact__utility-008">
            Reach Quran Horizon Academy directly by WhatsApp or email to confirm
            class formats, schedules, or programme suitability.
          </p>
        </div>
      </section>

      <section className="contact__utility-009">
        <div className="contact__utility-010">
          <div className="contact__utility-011">
            <a
    href={`https://wa.me/${WHATSAPP_NUMBER}`}
    target="_blank"
    rel="noopener noreferrer"
    className="contact__utility-012"
  >
              <span className="contact__utility-013">
                <MessageCircle size={20} />
              </span>
              <div>
                <p className="contact__utility-014">
                  WhatsApp Direct
                </p>
                <p className="contact__utility-015 font-display">
                  {WHATSAPP_DISPLAY}
                </p>
                <p className="contact__utility-016">
                  Tap to open a WhatsApp chat with the academy.
                </p>
              </div>
            </a>

            <a
    href={`mailto:${ACADEMY_EMAIL}`}
    className="contact__utility-017"
  >
              <span className="contact__utility-018">
                <Mail size={20} />
              </span>
              <div className="contact__utility-019">
                <p className="contact__utility-014">
                  Official Email
                </p>
                <p className="contact__utility-020 font-display">
                  {ACADEMY_EMAIL}
                </p>
                <p className="contact__utility-016">
                  Send general enquiries and scheduling questions anytime.
                </p>
              </div>
            </a>

            <div className="contact__utility-021">
              <span className="contact__utility-018">
                <MapPin size={20} />
              </span>
              <div>
                <p className="contact__utility-014">
                  Tuition Format
                </p>
                <p className="contact__utility-022 font-display">
                  Online &amp; In-Person Options
                </p>
                <p className="contact__utility-016">
                  Available formats and lesson times are confirmed upon enquiry.
                </p>
              </div>
            </div>

            <div className="contact__utility-023">
              <p className="contact__utility-024 font-display">
                Ready to register a student?
              </p>
              <p className="contact__utility-025">
                Use our structured admission enquiry form for children, teens,
                or adults.
              </p>
              <AppLink
    to="/admissions"
    onNavigate={onNavigate}
    className="contact__utility-026"
  >
                Go to Admissions Form
                <ArrowRight size={14} />
              </AppLink>
            </div>
          </div>

          <form
    noValidate
    onSubmit={handleSubmit}
    aria-label="Quick contact message form"
    className="contact__utility-027"
  >
            <div>
              <p className="contact__utility-028">
                Quick Message
              </p>
              <h2 className="contact__utility-029 font-display">
                Prepare a WhatsApp Question
              </h2>
              <p className="contact__utility-030">
                Draft a short question and open it directly in WhatsApp.
              </p>
            </div>

            <div className="contact__utility-031">
              <label
    htmlFor="contact-name"
    className="contact__utility-032"
  >
                Your name *
              </label>
              <input
    id="contact-name"
    ref={nameRef}
    required
    value={senderName}
    aria-invalid={Boolean(fieldErrors.name)}
    aria-describedby={fieldErrors.name ? "err-contact-name" : void 0}
    onChange={(e) => {
      setPrepared(null);
      setError("");
      setFieldErrors((prev) => ({ ...prev, name: void 0 }));
      setSenderName(e.target.value);
    }}
    placeholder="Enter your name"
    className={`field-input ${fieldErrors.name ? " contact__utility-047" : ""} `}
  />
              {fieldErrors.name && <p
    id="err-contact-name"
    className="contact__utility-033"
  >
                  {fieldErrors.name}
                </p>}
            </div>

            <div className="contact__utility-031">
              <label
    htmlFor="contact-topic"
    className="contact__utility-032"
  >
                Topic
              </label>
              <select
    id="contact-topic"
    value={topic}
    onChange={(e) => {
      setPrepared(null);
      setTopic(e.target.value);
    }}
    className="field-input"
  >
                <option>General Enquiry</option>
                <option>Schedule &amp; Format</option>
                <option>Children&apos;s Classes</option>
                <option>Adult Tuition</option>
              </select>
            </div>

            <div className="contact__utility-031">
              <label
    htmlFor="contact-question"
    className="contact__utility-032"
  >
                Your message *
              </label>
              <textarea
    id="contact-question"
    ref={questionRef}
    required
    rows={4}
    maxLength={600}
    value={question}
    aria-invalid={Boolean(fieldErrors.question)}
    aria-describedby={fieldErrors.question ? "err-contact-question" : void 0}
    onChange={(e) => {
      setPrepared(null);
      setError("");
      setFieldErrors((prev) => ({ ...prev, question: void 0 }));
      setQuestion(e.target.value);
    }}
    placeholder="Write your question for the academy..."
    className={`field-input resize-y ${fieldErrors.question ? " contact__utility-047" : ""} `}
  />
              {fieldErrors.question && <p
    id="err-contact-question"
    className="contact__utility-033"
  >
                  {fieldErrors.question}
                </p>}
            </div>

            {error && <div
    role="alert"
    className="contact__utility-035"
  >
                <AlertCircle size={17} className="contact__utility-036" />
                <span>{error}</span>
              </div>}

            {!prepared ? <button
    type="submit"
    className="contact__utility-037"
  >
                <MessageCircle size={18} />
                Prepare WhatsApp Message
                <ArrowRight size={16} />
              </button> : <div className="contact__utility-038">
                <div className="contact__utility-039">
                  <p className="contact__utility-040">
                    Ready to Send
                  </p>
                  <button
    type="button"
    onClick={() => setPrepared(null)}
    className="contact__utility-041"
  >
                    Edit
                  </button>
                </div>
                <pre className="contact__utility-042">
                  {prepared}
                </pre>
                <div className="contact__utility-043">
                  <a
    href={whatsappUrl}
    target="_blank"
    rel="noopener noreferrer"
    className="contact__utility-044"
  >
                    <MessageCircle size={17} />
                    Open WhatsApp Chat
                    <ArrowRight size={15} />
                  </a>
                  <button
    type="button"
    onClick={handleCopy}
    className="contact__utility-045"
  >
                    {copied ? <>
                        <Check size={15} className="contact__utility-046" />
                        Copied
                      </> : <>
                        <Copy size={15} />
                        Copy
                      </>}
                  </button>
                </div>
              </div>}
          </form>
        </div>
      </section>
    </div>;
}
