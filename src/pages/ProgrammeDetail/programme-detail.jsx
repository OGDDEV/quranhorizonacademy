import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  MessageCircle
} from "lucide-react";
import { AppLink } from "../../components/AppLink/AppLink";
import { ResponsivePicture } from "../../components/ResponsivePicture/ResponsivePicture";
import {
  PROGRAMMES,
  WHATSAPP_NUMBER
} from "../../data/academyData";
import "./programme-detail.css";
export function ProgrammeDetailPage({
  programme,
  onNavigate,
  onApplyForProgramme
}) {
  const otherProgrammes = PROGRAMMES.filter((p) => p.id !== programme.id);
  return <div className="page-shell">
      <section className="programme-detail__utility-001">
        <div className="programme-detail__utility-002">
          <nav
    aria-label="Breadcrumb"
    className="programme-detail__utility-003"
  >
            <AppLink
    to="/"
    onNavigate={onNavigate}
    className="programme-detail__utility-004"
  >
              Home
            </AppLink>
            <span className="programme-detail__utility-005" aria-hidden="true">
              /
            </span>
            <AppLink
    to="/programmes"
    onNavigate={onNavigate}
    className="programme-detail__utility-004"
  >
              Programmes
            </AppLink>
            <span className="programme-detail__utility-005" aria-hidden="true">
              /
            </span>
            <span className="programme-detail__utility-006">
              {programme.title}
            </span>
          </nav>

          <div className="programme-detail__utility-007">
            <div>
              <p className="programme-detail__utility-008">
                {programme.bestFor}
              </p>
              <h1 className="programme-detail__utility-009 font-display">
                {programme.title}
              </h1>
              <p className="programme-detail__utility-010">
                {programme.overview}
              </p>

              <div className="programme-detail__utility-011">
                <button
    type="button"
    onClick={() => onApplyForProgramme(programme.title)}
    className="programme-detail__utility-012"
  >
                  Apply for {programme.shortTitle}
                  <ArrowRight size={16} />
                </button>
                <a
    href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      `Assalamu alaikum, I would like to ask about the ${programme.title} programme at Quran Horizon Academy.`
    )}`}
    target="_blank"
    rel="noopener noreferrer"
    className="programme-detail__utility-013"
  >
                  <MessageCircle
    size={16}
    className="programme-detail__utility-014"
  />
                  Ask on WhatsApp
                </a>
              </div>
            </div>

            <div className="programme-detail__utility-015">
              <ResponsivePicture
    asset={programme.asset}
    priority
    sizes="(min-width: 1024px) 46vw, 94vw"
    alt={programme.alt}
    className={`programme-detail__utility-039 ${programme.imageClassName ?? ""} `}
  />
            </div>
          </div>
        </div>
      </section>

      <section className="programme-detail__utility-016">
        <div className="programme-detail__utility-017">
          <div className="programme-detail__utility-018">
            <h2 className="programme-detail__utility-019 font-display">
              Who This Programme Is For
            </h2>
            <ul className="programme-detail__utility-020">
              {programme.whoItIsFor.map((item) => <li
    key={item}
    className="programme-detail__utility-021"
  >
                  <CheckCircle2
    size={18}
    className="programme-detail__utility-022"
  />
                  <span>{item}</span>
                </li>)}
            </ul>

            <div className="programme-detail__utility-023">
              <p className="programme-detail__utility-024">
                How Lessons Begin
              </p>
              <p className="programme-detail__utility-025">
                {programme.start}
              </p>
            </div>
          </div>

          <div className="programme-detail__utility-026">
            <h2 className="programme-detail__utility-019 font-display">
              Core Learning Focus
            </h2>
            <div className="programme-detail__utility-027">
              {programme.curriculumModules.map((mod) => <div
    key={mod.title}
    className="programme-detail__utility-028"
  >
                  <h3 className="programme-detail__utility-029 font-display">
                    {mod.title}
                  </h3>
                  <p className="programme-detail__utility-030">
                    {mod.detail}
                  </p>
                </div>)}
            </div>
          </div>
        </div>
      </section>

      <section className="programme-detail__utility-031">
        <div className="programme-detail__utility-002">
          <div className="programme-detail__utility-032">
            <h2 className="programme-detail__utility-019 font-display">
              Explore Other Programmes
            </h2>
            <AppLink
    to="/programmes"
    onNavigate={onNavigate}
    className="programme-detail__utility-033"
  >
              <ArrowLeft size={15} />
              All Programmes
            </AppLink>
          </div>

          <div className="programme-detail__utility-034">
            {otherProgrammes.map((p) => <AppLink
    key={p.id}
    to={p.path}
    onNavigate={onNavigate}
    className="programme-detail__utility-035"
  >
                <div>
                  <h3 className="programme-detail__utility-029 font-display">
                    {p.title}
                  </h3>
                  <p className="programme-detail__utility-036">{p.copy}</p>
                </div>
                <span className="programme-detail__utility-037">
                  Explore {p.shortTitle}
                  <ArrowRight
    size={14}
    className="programme-detail__utility-038"
  />
                </span>
              </AppLink>)}
          </div>
        </div>
      </section>
    </div>;
}
