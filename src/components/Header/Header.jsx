import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Check,
  ChevronDown,
  Menu,
  Moon,
  Sun,
  X
} from "lucide-react";
import { PROGRAMMES } from "../../data/academyData";
import { AppLink } from "../AppLink/AppLink";
import { BrandLogo } from "../BrandLogo/BrandLogo";
import "./Header.css";
export function Header({
  pathname,
  theme,
  onThemeChange,
  onNavigate
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropOpen, setDropOpen] = useState(false);
  const [mobileDropOpen, setMobileDropOpen] = useState(false);
  const dropdownRef = useRef(null);
  const isBright = theme === "bright";
  const isDark = theme === "dark";
  useEffect(() => {
    setMenuOpen(false);
    setDropOpen(false);
    setMobileDropOpen(false);
  }, [pathname]);
  useEffect(() => {
    const handleOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropOpen(false);
      }
    };
    const handleEsc = (e) => {
      if (e.key === "Escape") {
        setDropOpen(false);
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, []);
  const handleLink = (path) => {
    setMenuOpen(false);
    setDropOpen(false);
    setMobileDropOpen(false);
    onNavigate(path);
  };
  const isProgrammesActive = pathname === "/programmes" || pathname.startsWith("/programmes/");
  const navClass = (active) => `header__nav-link ${active ? "header__nav-link--active" : "header__nav-link--inactive"}`;
  return <header className="header__utility-001">
      <div className="header__utility-002">
        <AppLink
    to="/"
    onNavigate={handleLink}
    className="header__utility-003"
    aria-label="Quran Horizon Academy — Home"
  >
          <BrandLogo variant="horizontal" size="md" surface="dark" />
        </AppLink>

        <nav
    aria-label="Primary navigation"
    className="header__utility-004"
  >
          <AppLink
    to="/"
    onNavigate={handleLink}
    aria-current={pathname === "/" ? "page" : void 0}
    className={navClass(pathname === "/")}
  >
            Home
          </AppLink>

          <div
    ref={dropdownRef}
    className="header__utility-005"
    onMouseEnter={() => setDropOpen(true)}
    onMouseLeave={() => setDropOpen(false)}
  >
            <button
    type="button"
    onClick={() => setDropOpen((v) => !v)}
    aria-expanded={dropOpen}
    aria-haspopup="menu"
    className={`header__utility-021 ${navClass(isProgrammesActive)} `}
  >
              Programmes
              <ChevronDown
    size={14}
    className={`header__utility-022 ${dropOpen ? "header__utility-023" : ""} `}
  />
            </button>

            {dropOpen && <div
    role="menu"
    className="header__utility-006 qha-fade-in"
  >
                <AppLink
    to="/programmes"
    onNavigate={handleLink}
    role="menuitem"
    className={`header__utility-024 ${pathname === "/programmes" ? "header__utility-026" : "header__utility-027"} `}
  >
                  <span>All Programmes</span>
                  {pathname === "/programmes" && <Check size={15} className="header__utility-007" />}
                </AppLink>
                <div className="header__utility-008" />
                {PROGRAMMES.map((p) => {
    const active = pathname === p.path;
    return <AppLink
      key={p.id}
      to={p.path}
      onNavigate={handleLink}
      role="menuitem"
      className={`header__utility-028 ${active ? "header__utility-026" : "header__utility-027"} `}
    >
                      <span>{p.title}</span>
                      {active && <Check size={15} className="header__utility-007" />}
                    </AppLink>;
  })}
              </div>}
          </div>

          <AppLink
    to="/founder"
    onNavigate={handleLink}
    aria-current={pathname === "/founder" ? "page" : void 0}
    className={navClass(pathname === "/founder")}
  >
            Founder
          </AppLink>

          <AppLink
    to="/faq"
    onNavigate={handleLink}
    aria-current={pathname === "/faq" ? "page" : void 0}
    className={navClass(pathname === "/faq")}
  >
            FAQ
          </AppLink>

          <AppLink
    to="/contact"
    onNavigate={handleLink}
    aria-current={pathname === "/contact" ? "page" : void 0}
    className={navClass(pathname === "/contact")}
  >
            Contact
          </AppLink>
        </nav>

        <div className="header__utility-009">
          <div
    role="group"
    aria-label="Color mode"
    className="header__utility-010"
  >
            <button
    type="button"
    onClick={() => onThemeChange("bright")}
    aria-label="Switch to Bright mode"
    aria-pressed={isBright}
    title="Bright mode"
    className={`header__utility-029 ${isBright ? "header__utility-030" : "header__utility-031"} `}
  >
              <Sun size={14} aria-hidden="true" />
              <span className="header__utility-011">Bright</span>
            </button>
            <button
    type="button"
    onClick={() => onThemeChange("dark")}
    aria-label="Switch to Dark mode"
    aria-pressed={isDark}
    title="Dark mode"
    className={`header__utility-029 ${isDark ? "header__utility-032" : "header__utility-031"} `}
  >
              <Moon size={14} aria-hidden="true" />
              <span className="header__utility-011">Dark</span>
            </button>
          </div>

          <AppLink
    to="/admissions"
    onNavigate={handleLink}
    aria-current={pathname === "/admissions" ? "page" : void 0}
    className={`header__utility-033 ${pathname === "/admissions" ? "header__utility-035" : "header__utility-036"} `}
  >
            Enroll Now
            <ArrowRight size={15} />
          </AppLink>

          <button
    type="button"
    onClick={() => setMenuOpen((v) => !v)}
    className="header__utility-012"
    aria-expanded={menuOpen}
    aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
  >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {menuOpen && <nav
    aria-label="Mobile navigation"
    className="header__utility-013 qha-fade-in"
  >
          <div className="header__utility-014">
            <AppLink
    to="/"
    onNavigate={handleLink}
    aria-label="Quran Horizon Academy — Home"
  >
              <BrandLogo variant="horizontal" size="sm" surface="dark" />
            </AppLink>
          </div>

          <div className="header__utility-015">
            <AppLink
    to="/"
    onNavigate={handleLink}
    className={`header__utility-037 ${pathname === "/" ? "header__utility-039" : "header__utility-040"} `}
  >
              Home
            </AppLink>

            <button
    type="button"
    onClick={() => setMobileDropOpen((v) => !v)}
    aria-expanded={mobileDropOpen}
    className={`header__utility-041 ${isProgrammesActive ? "header__utility-039" : "header__utility-040"} `}
  >
              <span>Programmes</span>
              <ChevronDown
    size={16}
    className={`header__utility-042 ${mobileDropOpen ? "header__utility-023" : ""} `}
  />
            </button>

            {mobileDropOpen && <div className="header__utility-016">
                <AppLink
    to="/programmes"
    onNavigate={handleLink}
    className={`header__utility-043 ${pathname === "/programmes" ? "header__utility-044" : "header__utility-045"} `}
  >
                  <span>All Programmes</span>
                  {pathname === "/programmes" && <Check size={14} />}
                </AppLink>
                {PROGRAMMES.map((p) => {
    const active = pathname === p.path;
    return <AppLink
      key={p.id}
      to={p.path}
      onNavigate={handleLink}
      className={`header__utility-043 ${active ? "header__utility-044" : "header__utility-045"} `}
    >
                      <span>{p.title}</span>
                      {active && <Check size={14} />}
                    </AppLink>;
  })}
              </div>}

            <AppLink
    to="/founder"
    onNavigate={handleLink}
    className={`header__utility-037 ${pathname === "/founder" ? "header__utility-039" : "header__utility-040"} `}
  >
              Founder
            </AppLink>

            <AppLink
    to="/faq"
    onNavigate={handleLink}
    className={`header__utility-037 ${pathname === "/faq" ? "header__utility-039" : "header__utility-040"} `}
  >
              FAQ
            </AppLink>

            <AppLink
    to="/contact"
    onNavigate={handleLink}
    className={`header__utility-037 ${pathname === "/contact" ? "header__utility-039" : "header__utility-040"} `}
  >
              Contact
            </AppLink>

            <div className="header__utility-017">
              <span className="header__utility-018">
                Theme mode
              </span>
              <div className="header__utility-019">
                <button
    type="button"
    onClick={() => onThemeChange("bright")}
    aria-label="Switch to Bright mode"
    aria-pressed={isBright}
    className={`header__utility-049 ${isBright ? "header__utility-050" : "header__utility-031"} `}
  >
                  <Sun size={13} aria-hidden="true" />
                  Bright
                </button>
                <button
    type="button"
    onClick={() => onThemeChange("dark")}
    aria-label="Switch to Dark mode"
    aria-pressed={isDark}
    className={`header__utility-049 ${isDark ? "header__utility-051" : "header__utility-031"} `}
  >
                  <Moon size={13} aria-hidden="true" />
                  Dark
                </button>
              </div>
            </div>

            <AppLink
    to="/admissions"
    onNavigate={handleLink}
    className="header__utility-020"
  >
              Enroll Now
              <ArrowRight size={16} />
            </AppLink>
          </div>
        </nav>}
    </header>;
}
