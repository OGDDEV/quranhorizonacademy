import { useRef, useState } from "react";
import {
  AlertCircle,
  ArrowRight,
  Check,
  Copy,
  MessageCircle,
  ShieldCheck,
  Sparkles
} from "lucide-react";
import { AppLink } from "../../components/AppLink/AppLink";
import {
  ACADEMY_EMAIL,
  PROGRAMMES,
  WHATSAPP_DISPLAY,
  WHATSAPP_NUMBER
} from "../../data/academyData";
import {
  validateAndNormalizePhone,
  validatePersonName
} from "../../utils/validation";
import "./admissions.css";
const AGE_GROUPS = ["Adult", "Teen", "Child"];
export function AdmissionsPage({
  form,
  onFormChange,
  onNavigate
}) {
  const [consent, setConsent] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [preparedMessage, setPreparedMessage] = useState(null);
  const [copied, setCopied] = useState(false);
  const nameRef = useRef(null);
  const ageGroupRef = useRef(null);
  const guardianRef = useRef(null);
  const programmeRef = useRef(null);
  const phoneRef = useRef(null);
  const consentRef = useRef(null);
  const clearFieldError = (key) => {
    setFieldErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
    setFormError("");
  };
  const buildWhatsAppMessage = (clean) => [
    "*QURAN HORIZON ACADEMY \u2014 NEW ENQUIRY*",
    `Student name: ${clean.name}`,
    `Age group: ${clean.ageGroup}`,
    ...clean.ageGroup === "Child" ? [`Parent/guardian: ${clean.guardian}`] : [],
    `Programme: ${clean.programme}`,
    `Current level: ${clean.level || "Not specified"}`,
    `Preferred class time: ${clean.preferredTime || "Not specified"}`,
    `Contact phone: ${clean.phone}`,
    `Additional information: ${clean.notes || "None"}`
  ].join("\n");
  const focusFirstInvalid = (firstKey) => {
    switch (firstKey) {
      case "name":
        nameRef.current?.focus();
        break;
      case "ageGroup":
        ageGroupRef.current?.focus();
        break;
      case "guardian":
        guardianRef.current?.focus();
        break;
      case "programme":
        programmeRef.current?.focus();
        break;
      case "phone":
        phoneRef.current?.focus();
        break;
      case "consent":
        consentRef.current?.focus();
        break;
    }
  };
  const handleSubmit = (event) => {
    event.preventDefault();
    const errors = {};
    const invalidOrder = [];
    const nameResult = validatePersonName(form.name, "student\u2019s full name");
    if (!nameResult.valid) {
      errors.name = nameResult.error;
      invalidOrder.push("name");
    }
    const validAgeGroup = AGE_GROUPS.includes(
      form.ageGroup
    );
    if (!validAgeGroup) {
      errors.ageGroup = "Please select an age group.";
      invalidOrder.push("ageGroup");
    }
    let cleanGuardian = form.guardian.trim().replace(/\s+/g, " ");
    if (form.ageGroup === "Child") {
      const guardianResult = validatePersonName(
        form.guardian,
        "parent or guardian\u2019s full name"
      );
      if (!guardianResult.valid) {
        errors.guardian = guardianResult.error;
        invalidOrder.push("guardian");
      } else {
        cleanGuardian = guardianResult.value;
      }
    }
    const validProgramme = PROGRAMMES.some((p) => p.title === form.programme);
    if (!validProgramme) {
      errors.programme = "Please select a programme.";
      invalidOrder.push("programme");
    }
    const phoneResult = validateAndNormalizePhone(form.phone);
    if (!phoneResult.valid) {
      errors.phone = phoneResult.error;
      invalidOrder.push("phone");
    }
    if (!consent) {
      errors.consent = "Please confirm that you agree to share these details via WhatsApp.";
      invalidOrder.push("consent");
    }
    if (invalidOrder.length > 0) {
      setFieldErrors(errors);
      setFormError(
        errors[invalidOrder[0]] ?? "Please review the highlighted fields below."
      );
      setPreparedMessage(null);
      focusFirstInvalid(invalidOrder[0]);
      return;
    }
    const normalizedForm = {
      ...form,
      name: nameResult.value,
      guardian: cleanGuardian,
      phone: phoneResult.value,
      preferredTime: form.preferredTime.trim().replace(/\s+/g, " "),
      notes: form.notes.trim()
    };
    onFormChange(normalizedForm);
    setFieldErrors({});
    setFormError("");
    setPreparedMessage(buildWhatsAppMessage(normalizedForm));
  };
  const whatsappUrl = preparedMessage ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(preparedMessage)}` : `https://wa.me/${WHATSAPP_NUMBER}`;
  const handleCopy = async () => {
    if (!preparedMessage) return;
    try {
      await navigator.clipboard.writeText(preparedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
    }
  };
  return <div className="admissions-page page-shell">
      <section className="admissions__utility-002">
        <div className="admissions__utility-003">
          <nav
    aria-label="Breadcrumb"
    className="admissions__utility-004"
  >
            <AppLink
    to="/"
    onNavigate={onNavigate}
    className="admissions__utility-005"
  >
              Home
            </AppLink>
            <span className="admissions__utility-006" aria-hidden="true">
              /
            </span>
            <span className="admissions__utility-007">Enroll Now</span>
          </nav>

          <h1 className="admissions__utility-008 font-display">
            Admissions &amp; Student Registration
          </h1>
          <p className="admissions__utility-009">
            Complete the short enquiry form below to prepare your WhatsApp
            application directly for Quran Horizon Academy.
          </p>
        </div>
      </section>

      <section className="admissions__utility-010">
        <div className="admissions__utility-011">
          <div className="admissions__utility-012">
            <p className="admissions__utility-013">
              <Sparkles size={15} />
              Simple WhatsApp Admissions
            </p>
            <h2 className="admissions__utility-014 font-display">
              Your learning journey{" "}
              <span className="admissions__utility-015">starts here.</span>
            </h2>
            <p className="admissions__utility-016">
              Your details are formatted into a clear enquiry addressed to{" "}
              <strong className="admissions__utility-017">
                {WHATSAPP_DISPLAY}
              </strong>
              . You review everything before sending it in WhatsApp.
            </p>

            <div className="admissions__utility-018">
              {[
    {
      step: "1",
      title: "Complete the short form",
      desc: "Select your programme, learning level, and preferred time."
    },
    {
      step: "2",
      title: "Review your prepared message",
      desc: "Check every detail clearly before opening WhatsApp."
    },
    {
      step: "3",
      title: "Send directly in WhatsApp",
      desc: "The academy receives your enquiry straight in its chat."
    }
  ].map((item) => <div key={item.step} className="admissions__utility-019">
                  <span className="admissions__utility-020 tabular-nums">
                    {item.step}
                  </span>
                  <div>
                    <p className="admissions__utility-021">
                      {item.title}
                    </p>
                    <p className="admissions__utility-022">{item.desc}</p>
                  </div>
                </div>)}
            </div>

            <p className="admissions__utility-023">
              <ShieldCheck
    size={16}
    className="admissions__utility-024"
  />
              No account, database, or online payment is required.
            </p>
          </div>

          <form
    noValidate
    onSubmit={handleSubmit}
    aria-label="Admission enquiry form"
    className="admissions__utility-025"
  >
            <div>
              <p className="admissions__utility-026">
                Admission Enquiry
              </p>
              <h3 className="admissions__utility-027 font-display">
                Get started with Quran Horizon Academy
              </h3>
            </div>

            <div className="admissions__utility-028">
              <div className="admissions__utility-029">
                <label
    htmlFor="admission-name"
    className="admissions__utility-030"
  >
                  Student&apos;s full name *
                </label>
                <input
    id="admission-name"
    ref={nameRef}
    required
    name="name"
    autoComplete="name"
    value={form.name}
    aria-invalid={Boolean(fieldErrors.name)}
    aria-describedby={fieldErrors.name ? "err-admission-name" : void 0}
    onChange={(e) => {
      setPreparedMessage(null);
      clearFieldError("name");
      onFormChange({ ...form, name: e.target.value });
    }}
    placeholder="Enter full name"
    className={`field-input ${fieldErrors.name ? " admissions__utility-052" : ""} `}
  />
                {fieldErrors.name && <p
    id="err-admission-name"
    className="admissions__utility-031"
  >
                    {fieldErrors.name}
                  </p>}
              </div>

              <div className="admissions__utility-029">
                <label
    htmlFor="admission-age"
    className="admissions__utility-030"
  >
                  Age group *
                </label>
                <select
    id="admission-age"
    ref={ageGroupRef}
    required
    value={form.ageGroup}
    aria-invalid={Boolean(fieldErrors.ageGroup)}
    aria-describedby={fieldErrors.ageGroup ? "err-admission-age" : void 0}
    onChange={(e) => {
      setPreparedMessage(null);
      clearFieldError("ageGroup");
      clearFieldError("guardian");
      onFormChange({ ...form, ageGroup: e.target.value });
    }}
    className={`field-input ${fieldErrors.ageGroup ? " admissions__utility-052" : ""} `}
  >
                  <option value="">Select age group</option>
                  {AGE_GROUPS.map((group) => <option key={group} value={group}>
                      {group}
                    </option>)}
                </select>
                {fieldErrors.ageGroup && <p
    id="err-admission-age"
    className="admissions__utility-031"
  >
                    {fieldErrors.ageGroup}
                  </p>}
              </div>

              {form.ageGroup === "Child" && <div className="admissions__utility-032">
                  <label
    htmlFor="admission-guardian"
    className="admissions__utility-030"
  >
                    Parent / guardian&apos;s full name *
                  </label>
                  <input
    id="admission-guardian"
    ref={guardianRef}
    required
    value={form.guardian}
    aria-invalid={Boolean(fieldErrors.guardian)}
    aria-describedby={fieldErrors.guardian ? "err-admission-guardian" : void 0}
    onChange={(e) => {
      setPreparedMessage(null);
      clearFieldError("guardian");
      onFormChange({ ...form, guardian: e.target.value });
    }}
    placeholder="Parent or guardian's name"
    className={`field-input ${fieldErrors.guardian ? " admissions__utility-052" : ""} `}
  />
                  {fieldErrors.guardian && <p
    id="err-admission-guardian"
    className="admissions__utility-031"
  >
                      {fieldErrors.guardian}
                    </p>}
                </div>}

              <div className="admissions__utility-029">
                <label
    htmlFor="admission-programme"
    className="admissions__utility-030"
  >
                  Programme *
                </label>
                <select
    id="admission-programme"
    ref={programmeRef}
    required
    value={form.programme}
    aria-invalid={Boolean(fieldErrors.programme)}
    aria-describedby={fieldErrors.programme ? "err-admission-programme" : void 0}
    onChange={(e) => {
      setPreparedMessage(null);
      clearFieldError("programme");
      onFormChange({ ...form, programme: e.target.value });
    }}
    className={`field-input ${fieldErrors.programme ? " admissions__utility-052" : ""} `}
  >
                  <option value="">Select a programme</option>
                  {PROGRAMMES.map((p) => <option key={p.id} value={p.title}>
                      {p.title}
                    </option>)}
                </select>
                {fieldErrors.programme && <p
    id="err-admission-programme"
    className="admissions__utility-031"
  >
                    {fieldErrors.programme}
                  </p>}
              </div>

              <div className="admissions__utility-029">
                <label
    htmlFor="admission-level"
    className="admissions__utility-030"
  >
                  Current learning level
                </label>
                <select
    id="admission-level"
    value={form.level}
    onChange={(e) => {
      setPreparedMessage(null);
      onFormChange({ ...form, level: e.target.value });
    }}
    className="field-input"
  >
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Advanced">Advanced</option>
                  <option value="Not sure">Not sure</option>
                </select>
              </div>

              <div className="admissions__utility-029">
                <label
    htmlFor="admission-phone"
    className="admissions__utility-030"
  >
                  Contact phone / WhatsApp *
                </label>
                <input
    id="admission-phone"
    ref={phoneRef}
    required
    type="tel"
    inputMode="tel"
    autoComplete="tel"
    value={form.phone}
    aria-invalid={Boolean(fieldErrors.phone)}
    aria-describedby={fieldErrors.phone ? "err-admission-phone" : "hint-admission-phone"}
    onChange={(e) => {
      setPreparedMessage(null);
      clearFieldError("phone");
      onFormChange({ ...form, phone: e.target.value });
    }}
    placeholder="e.g. +234 810 072 3836 or 0810 072 3836"
    className={`field-input ${fieldErrors.phone ? " admissions__utility-052" : ""} `}
  />
                {fieldErrors.phone ? <p
    id="err-admission-phone"
    className="admissions__utility-031"
  >
                    {fieldErrors.phone}
                  </p> : <p
    id="hint-admission-phone"
    className="admissions__utility-034"
  >
                    Accepts Nigerian (0810..., +234...) and international
                    (+country code) numbers.
                  </p>}
              </div>

              <div className="admissions__utility-029">
                <label
    htmlFor="admission-time"
    className="admissions__utility-030"
  >
                  Preferred class time
                </label>
                <input
    id="admission-time"
    value={form.preferredTime}
    onChange={(e) => {
      setPreparedMessage(null);
      onFormChange({ ...form, preferredTime: e.target.value });
    }}
    placeholder="e.g. Weekday evenings"
    className="field-input"
  />
              </div>
            </div>

            <div className="admissions__utility-029">
              <label
    htmlFor="admission-notes"
    className="admissions__utility-030"
  >
                Anything else? (optional)
              </label>
              <textarea
    id="admission-notes"
    rows={3}
    maxLength={500}
    value={form.notes}
    onChange={(e) => {
      setPreparedMessage(null);
      onFormChange({ ...form, notes: e.target.value });
    }}
    placeholder="Tell us about your goals, preferred days, or any questions"
    className="field-input admissions__utility-035"
  />
            </div>

            <div>
              <label className="admissions__utility-036">
                <input
    id="admission-consent"
    ref={consentRef}
    type="checkbox"
    checked={consent}
    aria-invalid={Boolean(fieldErrors.consent)}
    aria-describedby={fieldErrors.consent ? "err-admission-consent" : void 0}
    onChange={(e) => {
      setConsent(e.target.checked);
      if (e.target.checked) clearFieldError("consent");
    }}
    className="admissions__utility-037"
  />
                <span>
                  I agree to share these details with Quran Horizon Academy
                  through WhatsApp. I will review and send the prepared message
                  myself.
                </span>
              </label>
              {fieldErrors.consent && <p
    id="err-admission-consent"
    className="admissions__utility-038"
  >
                  {fieldErrors.consent}
                </p>}
            </div>

            {formError && <div
    role="alert"
    className="admissions__utility-039"
  >
                <AlertCircle size={17} className="admissions__utility-040" />
                <span>{formError}</span>
              </div>}

            {!preparedMessage ? <button
    type="submit"
    className="admissions__utility-041"
  >
                <MessageCircle size={18} />
                Prepare WhatsApp Enquiry
                <ArrowRight size={16} />
              </button> : <div className="admissions__utility-042">
                <div className="admissions__utility-043">
                  <p className="admissions__utility-044">
                    Ready to Send via WhatsApp
                  </p>
                  <button
    type="button"
    onClick={() => setPreparedMessage(null)}
    className="admissions__utility-045"
  >
                    Edit details
                  </button>
                </div>

                <pre className="admissions__utility-046">
                  {preparedMessage}
                </pre>

                <div className="admissions__utility-047">
                  <a
    href={whatsappUrl}
    target="_blank"
    rel="noopener noreferrer"
    className="admissions__utility-048"
  >
                    <MessageCircle size={17} />
                    Open WhatsApp Chat
                    <ArrowRight size={15} />
                  </a>
                  <button
    type="button"
    onClick={handleCopy}
    className="admissions__utility-049"
  >
                    {copied ? <>
                        <Check size={15} className="admissions__utility-015" />
                        Copied
                      </> : <>
                        <Copy size={15} />
                        Copy Text
                      </>}
                  </button>
                </div>
              </div>}

            <p className="admissions__utility-050">
              Or email us directly at{" "}
              <a
    href={`mailto:${ACADEMY_EMAIL}`}
    className="admissions__utility-051"
  >
                {ACADEMY_EMAIL}
              </a>
            </p>
          </form>
        </div>
      </section>
    </div>;
}
