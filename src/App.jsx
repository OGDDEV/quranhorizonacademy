import "./App.css";
import { Suspense, lazy, useEffect, useState } from "react";
import { ArrowLeft, ChevronUp } from "lucide-react";
import { AppLink } from "./components/AppLink/AppLink";
import { Footer } from "./components/Footer/Footer";
import { Header } from "./components/Header/Header";
import {
  PROGRAMMES,
  findProgrammeBySlug
} from "./data/academyData";
import { HomePage } from "./pages/Home/home";
const ProgrammesPage = lazy(
  () => import("./pages/Programmes/programmes").then((m) => ({
    default: m.ProgrammesPage
  }))
);
const ProgrammeDetailPage = lazy(
  () => import("./pages/ProgrammeDetail/programme-detail").then((m) => ({
    default: m.ProgrammeDetailPage
  }))
);
const FounderPage = lazy(
  () => import("./pages/About/about").then((m) => ({ default: m.FounderPage }))
);
const FaqPage = lazy(
  () => import("./pages/FAQ/faq").then((m) => ({ default: m.FaqPage }))
);
const ContactPage = lazy(
  () => import("./pages/Contact/contact").then((m) => ({ default: m.ContactPage }))
);
const AdmissionsPage = lazy(
  () => import("./pages/Admissions/admissions").then((m) => ({
    default: m.AdmissionsPage
  }))
);
function normalizePathname(raw) {
  const withoutQuery = raw.split("?")[0] ?? "/";
  const trimmed = withoutQuery.replace(/\/+$/, "");
  return trimmed || "/";
}
function getInitialTheme() {
  try {
    let saved = localStorage.getItem("qha_theme");
    if (saved === "emerald") saved = "bright";
    if (saved === "night") saved = "dark";
    if (saved === "bright" || saved === "dark" || saved === "sand") {
      return saved;
    }
    if (typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      return "dark";
    }
  } catch {
  }
  return "bright";
}
function prefersReducedMotion() {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
export default function App() {
  const [pathname, setPathname] = useState(
    () => normalizePathname(window.location.pathname)
  );
  const [theme, setTheme] = useState(() => getInitialTheme());
  const [showTop, setShowTop] = useState(false);
  const [form, setForm] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    const progParam = params.get("programme")?.trim() || "";
    const matchedProgramme = PROGRAMMES.find(
      (p) => p.title.toLowerCase() === progParam.toLowerCase() || p.slug.toLowerCase() === progParam.toLowerCase() || p.id.toLowerCase() === progParam.toLowerCase()
    );
    return {
      name: "",
      ageGroup: "",
      guardian: "",
      programme: matchedProgramme ? matchedProgramme.title : "",
      level: "Beginner",
      preferredTime: "",
      phone: "",
      notes: ""
    };
  });
  useEffect(() => {
    const onPopState = () => {
      setPathname(normalizePathname(window.location.pathname));
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    document.documentElement.classList.toggle("dark", theme === "dark");
    const themeColorMeta = document.querySelector('meta[name="theme-color"]');
    if (themeColorMeta) {
      themeColorMeta.setAttribute(
        "content",
        theme === "dark" ? "#041D15" : theme === "sand" ? "#3F2E1E" : "#064E3B"
      );
    }
    try {
      localStorage.setItem("qha_theme", theme);
    } catch {
    }
  }, [theme]);
  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 560);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    let pageTitle = "Quran Horizon Academy | Quran & Arabic Learning";
    if (pathname === "/programmes") {
      pageTitle = "Programmes | Quran Horizon Academy";
    } else if (pathname.startsWith("/programmes/")) {
      const slug = pathname.replace("/programmes/", "");
      const prog = findProgrammeBySlug(slug);
      pageTitle = prog ? `${prog.title} | Quran Horizon Academy` : "Programme Not Found | Quran Horizon Academy";
    } else if (pathname === "/founder") {
      pageTitle = "Founder | Quran Horizon Academy";
    } else if (pathname === "/faq") {
      pageTitle = "FAQ | Quran Horizon Academy";
    } else if (pathname === "/contact") {
      pageTitle = "Contact | Quran Horizon Academy";
    } else if (pathname === "/admissions") {
      pageTitle = "Enroll Now | Quran Horizon Academy";
    }
    document.title = pageTitle;
  }, [pathname]);
  const navigate = (targetPath) => {
    const normalized = normalizePathname(targetPath);
    if (normalized !== pathname) {
      window.history.pushState({}, "", targetPath);
      setPathname(normalized);
    }
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion() ? "auto" : "smooth"
    });
  };
  const handleApplyForProgramme = (programmeTitle) => {
    setForm((prev) => ({ ...prev, programme: programmeTitle }));
    navigate("/admissions");
  };
  const handleApplyWithPlan = (programmeTitle, ageGroup, pace) => {
    setForm((prev) => ({
      ...prev,
      programme: programmeTitle,
      ageGroup,
      notes: prev.notes.trim() ? prev.notes : `Preferred learning pace: ${pace}.`
    }));
    navigate("/admissions");
  };
  const renderPage = () => {
    if (pathname === "/") {
      return <HomePage onNavigate={navigate} />;
    }
    if (pathname === "/programmes") {
      return <ProgrammesPage
        onNavigate={navigate}
        onApplyWithPlan={handleApplyWithPlan}
      />;
    }
    if (pathname.startsWith("/programmes/")) {
      const slug = pathname.replace("/programmes/", "");
      const programme = findProgrammeBySlug(slug);
      if (programme) {
        return <ProgrammeDetailPage
          programme={programme}
          onNavigate={navigate}
          onApplyForProgramme={handleApplyForProgramme}
        />;
      }
    }
    if (pathname === "/founder") {
      return <FounderPage onNavigate={navigate} />;
    }
    if (pathname === "/faq") {
      return <FaqPage onNavigate={navigate} />;
    }
    if (pathname === "/contact") {
      return <ContactPage onNavigate={navigate} />;
    }
    if (pathname === "/admissions") {
      return <AdmissionsPage
        form={form}
        onFormChange={setForm}
        onNavigate={navigate}
      />;
    }
    return <section className="app__utility-001">
        <p className="app__utility-002">
          Page Not Found
        </p>
        <h1 className="app__utility-003 font-display">
          This page could not be found
        </h1>
        <p className="app__utility-004">
          Return to the Quran Horizon Academy homepage or explore our Quran and
          Arabic programmes.
        </p>
        <div className="app__utility-005">
          <AppLink
      to="/"
      onNavigate={navigate}
      className="app__utility-006"
    >
            <ArrowLeft size={15} />
            Back to Home
          </AppLink>
          <AppLink
      to="/programmes"
      onNavigate={navigate}
      className="app__utility-007"
    >
            View Programmes
          </AppLink>
        </div>
      </section>;
  };
  return <div
    data-theme={theme}
    className="app__utility-008"
  >
      <Header
    pathname={pathname}
    theme={theme}
    onThemeChange={setTheme}
    onNavigate={navigate}
  />

      <main className="app__utility-009">
        <Suspense
    fallback={<div className="app__utility-010">
              Loading page...
            </div>}
  >
          {renderPage()}
        </Suspense>
      </main>

      <Footer
    theme={theme}
    onThemeChange={setTheme}
    onNavigate={navigate}
  />

      <button
    type="button"
    onClick={() => window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion() ? "auto" : "smooth"
    })}
    aria-label="Back to top"
    aria-hidden={!showTop}
    tabIndex={showTop ? 0 : -1}
    className={`app__utility-011 ${showTop ? "app__utility-012" : "app__utility-013"} `}
  >
        <ChevronUp size={20} />
      </button>
    </div>;
}
