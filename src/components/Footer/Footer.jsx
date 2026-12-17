import { Mail, MapPin, MessageCircle } from "lucide-react";
import {
  ACADEMY_EMAIL,
  IMAGE_CREDITS,
  PROGRAMMES,
  THEMES,
  WHATSAPP_DISPLAY,
  WHATSAPP_NUMBER
} from "../../data/academyData";
import { AppLink } from "../AppLink/AppLink";
import { BrandLogo } from "../BrandLogo/BrandLogo";
import "./Footer.css";
export function Footer({ theme, onThemeChange, onNavigate }) {
  return <footer className="footer__utility-001">
      <div className="footer__utility-002">
        <div>
          <AppLink
    to="/"
    onNavigate={onNavigate}
    className="footer__utility-003"
    aria-label="Quran Horizon Academy — Home"
  >
            <BrandLogo variant="horizontal" size="md" surface="dark" />
          </AppLink>
          <p className="footer__utility-004">
            Expanding Horizons Through Quran and Arabic.
          </p>

          <div className="footer__utility-005">
            <p className="footer__utility-006">
              Theme
            </p>
            <div
    role="group"
    aria-label="Theme selection"
    className="footer__utility-007"
  >
              {THEMES.map((t) => {
    const active = theme === t.id;
    return <button
      key={t.id}
      type="button"
      onClick={() => onThemeChange(t.id)}
      aria-pressed={active}
      className={`footer__utility-026 ${active ? "footer__utility-027" : "footer__utility-028"} `}
    >
                    <span
      className="footer__utility-008"
      style={{ backgroundColor: t.dot }}
      aria-hidden="true"
    />
                    {t.label}
                  </button>;
  })}
            </div>
          </div>
        </div>

        <nav aria-label="Footer quick links">
          <p className="footer__utility-009">Quick Links</p>
          <ul className="footer__utility-010">
            {[
    { label: "Home", to: "/" },
    { label: "Programmes", to: "/programmes" },
    { label: "Founder", to: "/founder" },
    { label: "Admissions", to: "/admissions" },
    { label: "FAQ", to: "/faq" },
    { label: "Contact", to: "/contact" }
  ].map((link) => <li key={link.to}>
                <AppLink
    to={link.to}
    onNavigate={onNavigate}
    className="footer__utility-011"
  >
                  {link.label}
                </AppLink>
              </li>)}
          </ul>
        </nav>

        <div>
          <p className="footer__utility-009">Programmes</p>
          <ul className="footer__utility-010">
            {PROGRAMMES.map((p) => <li key={p.id}>
                <AppLink
    to={p.path}
    onNavigate={onNavigate}
    className="footer__utility-011"
  >
                  {p.title}
                </AppLink>
              </li>)}
          </ul>
        </div>

        <div>
          <p className="footer__utility-009">Get in Touch</p>
          <ul className="footer__utility-012">
            <li>
              <a
    href={`https://wa.me/${WHATSAPP_NUMBER}`}
    target="_blank"
    rel="noopener noreferrer"
    className="footer__utility-013"
  >
                <MessageCircle
    size={16}
    className="footer__utility-014"
  />
                <span>WhatsApp: {WHATSAPP_DISPLAY}</span>
              </a>
            </li>
            <li>
              <a
    href={`mailto:${ACADEMY_EMAIL}`}
    className="footer__utility-013"
  >
                <Mail
    size={16}
    className="footer__utility-014"
  />
                <span className="footer__utility-015">{ACADEMY_EMAIL}</span>
              </a>
            </li>
            <li className="footer__utility-016">
              <MapPin
    size={16}
    className="footer__utility-014"
  />
              <span>Online &amp; In-Person Tuition</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer__utility-017">
        <div className="footer__utility-018">
          <p>
            © {(/* @__PURE__ */ new Date()).getFullYear()} Quran Horizon Academy. All Rights
            Reserved.
          </p>
          <div className="footer__utility-019">
            <p>
              WhatsApp: {WHATSAPP_DISPLAY} · {ACADEMY_EMAIL}
            </p>
            <details className="footer__utility-020">
              <summary className="footer__utility-021">
                Photo credits
              </summary>
              <div className="footer__utility-022">
                <p className="footer__utility-023">
                  Licensed Photography (Wikimedia Commons)
                </p>
                <ul className="footer__utility-024">
                  {IMAGE_CREDITS.map((credit) => <li key={credit.url}>
                      <a
    href={credit.url}
    target="_blank"
    rel="noopener noreferrer"
    className="footer__utility-025"
  >
                        {credit.label}
                      </a>{" "}
                      by {credit.author} ({credit.license})
                    </li>)}
                </ul>
              </div>
            </details>
          </div>
        </div>
      </div>
    </footer>;
}
