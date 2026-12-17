import { useState } from "react";
import {
  ArrowRight,
  AudioLines,
  BookOpen,
  CheckCircle2,
  GraduationCap,
  Languages
} from "lucide-react";
import { AppLink } from "../../components/AppLink/AppLink";
import { ResponsivePicture } from "../../components/ResponsivePicture/ResponsivePicture";
import {
  LEARNER_OPTIONS,
  PACE_OPTIONS,
  PROGRAMMES
} from "../../data/academyData";
import "./programmes.css";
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
export function ProgrammesPage({
  onNavigate,
  onApplyWithPlan
}) {
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [finderLearner, setFinderLearner] = useState("Adult");
  const [finderGoal, setFinderGoal] = useState("tajweed");
  const [finderPace, setFinderPace] = useState("Steady");
  const visibleProgrammes = categoryFilter === "all" ? PROGRAMMES : PROGRAMMES.filter((p) => p.category === categoryFilter);
  const finderProgramme = PROGRAMMES.find((p) => p.id === finderGoal) ?? PROGRAMMES[0];
  const finderPaceNote = PACE_OPTIONS.find((o) => o.id === finderPace)?.note ?? "";
  const finderLearnerNote = LEARNER_OPTIONS.find((o) => o.id === finderLearner)?.note ?? "";
  return <div className="page-shell">
      <section className="programmes__utility-001">
        <div className="programmes__utility-002">
          <p className="programmes__utility-003">
            Academic Programmes
          </p>
          <h1 className="programmes__utility-004 font-display">
            Structured Programmes for Quran &amp; Arabic Mastery
          </h1>
          <p className="programmes__utility-005">
            Select any programme below to explore its full curriculum, ideal
            learner profile, and first-lesson approach.
          </p>

          <div
    role="group"
    aria-label="Filter programmes"
    className="programmes__utility-006"
  >
            {[
    { id: "all", label: "All Programmes" },
    { id: "quran", label: "Quran Studies" },
    { id: "arabic", label: "Arabic Language" }
  ].map((tab) => <button
    key={tab.id}
    type="button"
    onClick={() => setCategoryFilter(tab.id)}
    className={`programmes__utility-037 ${categoryFilter === tab.id ? "programmes__utility-038" : "programmes__utility-039"} `}
  >
                {tab.label}
              </button>)}
          </div>
        </div>
      </section>

      <section className="programmes__utility-007">
        <div className="programmes__utility-002">
          <div className="programmes__utility-008">
            {visibleProgrammes.map((prog) => {
    const Icon = getProgrammeIcon(prog.id);
    return <article
      key={prog.id}
      className="programmes__utility-009"
    >
                  <div className="programmes__utility-010">
                    <ResponsivePicture
      asset={prog.asset}
      sizes="(min-width: 768px) 50vw, 94vw"
      alt={prog.alt}
      className={`programmes__utility-040 ${prog.imageClassName ?? ""} `}
    />
                    <span className="programmes__utility-011">
                      <Icon size={20} />
                    </span>
                  </div>

                  <div className="programmes__utility-012">
                    <p className="programmes__utility-013">
                      {prog.bestFor}
                    </p>
                    <h2 className="programmes__utility-014 font-display">
                      {prog.title}
                    </h2>
                    <p className="programmes__utility-015">
                      {prog.overview}
                    </p>

                    <ul className="programmes__utility-016">
                      {prog.focus.map((item) => <li
      key={item}
      className="programmes__utility-017"
    >
                          <CheckCircle2
      size={15}
      className="programmes__utility-018"
    />
                          <span>{item}</span>
                        </li>)}
                    </ul>

                    <div className="programmes__utility-019">
                      <AppLink
      to={prog.path}
      onNavigate={onNavigate}
      className="programmes__utility-020"
    >
                        View Programme Details
                        <ArrowRight size={15} />
                      </AppLink>
                      <button
      type="button"
      onClick={() => onApplyWithPlan(prog.title, "Adult", "Steady")}
      className="programmes__utility-021"
    >
                        Apply Now
                      </button>
                    </div>
                  </div>
                </article>;
  })}
          </div>
        </div>
      </section>

      <section className="programmes__utility-022">
        <div className="programmes__utility-002">
          <div className="programmes__utility-023">
            <div className="programmes__utility-024">
              <div>
                <p className="programmes__utility-003">
                  Find Your Starting Point
                </p>
                <h2 className="programmes__utility-025 font-display">
                  Three taps to your first step
                </h2>
                <p className="programmes__utility-026">
                  Choose who is learning, select a programme, and choose your
                  preferred pace. We will prefill the admissions form for you.
                </p>

                <div className="programmes__utility-027">
                  <div>
                    <p className="programmes__utility-028">
                      1. Who is learning?
                    </p>
                    <div className="programmes__utility-029">
                      {LEARNER_OPTIONS.map((o) => <button
    key={o.id}
    type="button"
    onClick={() => setFinderLearner(o.id)}
    aria-pressed={finderLearner === o.id}
    className={`programmes__utility-041 ${finderLearner === o.id ? "programmes__utility-042" : "programmes__utility-043"} `}
  >
                          {o.label}
                        </button>)}
                    </div>
                  </div>

                  <div>
                    <p className="programmes__utility-028">
                      2. What would you like to learn?
                    </p>
                    <div className="programmes__utility-029">
                      {PROGRAMMES.map((p) => <button
    key={p.id}
    type="button"
    onClick={() => setFinderGoal(p.id)}
    aria-pressed={finderGoal === p.id}
    className={`programmes__utility-041 ${finderGoal === p.id ? "programmes__utility-042" : "programmes__utility-043"} `}
  >
                          {p.title}
                        </button>)}
                    </div>
                  </div>

                  <div>
                    <p className="programmes__utility-028">
                      3. What pace feels right?
                    </p>
                    <div className="programmes__utility-029">
                      {PACE_OPTIONS.map((o) => <button
    key={o.id}
    type="button"
    onClick={() => setFinderPace(o.id)}
    aria-pressed={finderPace === o.id}
    className={`programmes__utility-041 ${finderPace === o.id ? "programmes__utility-044" : "programmes__utility-043"} `}
  >
                          {o.label}
                        </button>)}
                    </div>
                  </div>
                </div>
              </div>

              <div className="programmes__utility-030">
                <div>
                  <p className="programmes__utility-031">
                    Recommended Starting Point
                  </p>
                  <h3 className="programmes__utility-032 font-display">
                    {finderProgramme.title} for {finderLearner.toLowerCase()}{" "}
                    learners
                  </h3>
                  <p className="programmes__utility-033">
                    {finderProgramme.start}
                  </p>

                  <div className="programmes__utility-034">
                    <p>
                      <span className="programmes__utility-035">
                        Learner format:
                      </span>{" "}
                      {finderLearnerNote}
                    </p>
                    <p>
                      <span className="programmes__utility-035">
                        Pace:
                      </span>{" "}
                      {finderPace} ({finderPaceNote})
                    </p>
                  </div>
                </div>

                <button
    type="button"
    onClick={() => onApplyWithPlan(
      finderProgramme.title,
      finderLearner,
      finderPace
    )}
    className="programmes__utility-036"
  >
                  Apply With This Plan
                  <ArrowRight size={15} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>;
}
