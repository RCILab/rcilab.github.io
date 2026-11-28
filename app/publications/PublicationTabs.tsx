"use client";

import { useEffect, useState } from "react";
import type { Patent, Publication } from "../data";
import { AuthorNames } from "../components/AuthorNames";

type PublicationKind = "Journal" | "Conference" | "Patent";
type PublicationScope = "International" | "Domestic";
type PatentStatus = Patent["status"];

function yearGroup(year: string) {
  const numericYear = Number.parseInt(year, 10);
  return Number.isNaN(numericYear) || numericYear > 2023 ? year : "~2023";
}

function yearAnchor(year: string) {
  return year === "~2023" ? "year-through-2023" : `year-${year}`;
}

function matchesSelection(
  paper: Publication,
  kind: PublicationKind,
  scope: PublicationScope,
) {
  return paper.type === `${scope} ${kind}`;
}

const NOTE_STATUS: Record<string, string> = {
  "In Preparation": "preparation",
  "Under Review": "review",
  "In Revision": "revision",
};

// In Progress papers are grouped by status in this order. Within a group the data order
// is kept (stable sort), and inProgressPublications is kept newest-first.
const IN_PROGRESS_ORDER = ["In Preparation", "Under Review", "In Revision"];

function inProgressRank(paper: Publication) {
  const rank = IN_PROGRESS_ORDER.indexOf(paper.note ?? "");
  return rank === -1 ? IN_PROGRESS_ORDER.length : rank;
}

const TAB_STATE_KEY = "rcilab-publication-tabs";

function PublicationEntry({ paper, showYear = false }: { paper: Publication; showYear?: boolean }) {
  return (
    <article className="publication-entry">
      <div className="publication-entry-top">
        <span>{paper.type}{showYear && ` · ${paper.year}`}</span>
        {paper.note && <strong data-status={NOTE_STATUS[paper.note]}>{paper.note}</strong>}
      </div>
      {(paper.venue || paper.jcr) && (
        <p className="publication-meta">
          {paper.venue}
          {paper.jcr && <span className="jcr-badge">JCR Top {paper.jcr}</span>}
        </p>
      )}
      <h3>{paper.title}</h3>
      {paper.authors && <p className="publication-authors"><AuthorNames names={paper.authors} /></p>}
      {paper.links && (
        <div className="paper-links">
          {paper.links.map((link) => (
            <a href={link.href} key={link.label} target="_blank" rel="noreferrer">
              {link.label} ↗
            </a>
          ))}
        </div>
      )}
    </article>
  );
}

function PatentEntry({ patent }: { patent: Patent }) {
  return (
    <article className="publication-entry patent-entry">
      <div className="publication-entry-top">
        <span>Patent</span>
        <strong>{patent.status}</strong>
      </div>
      {(patent.number || patent.jurisdiction || patent.filed || patent.registered) && (
        <p className="publication-meta">
          {[
            patent.number,
            patent.jurisdiction,
            patent.filed && `출원 ${patent.filed}`,
            patent.registered && `등록 ${patent.registered}`,
          ].filter(Boolean).join(" · ")}
        </p>
      )}
      <h3>{patent.title}</h3>
      <p className="publication-authors">{patent.inventors}</p>
    </article>
  );
}

export function PublicationTabs({
  inProgressPublications,
  publications,
  patents,
}: {
  inProgressPublications: Publication[];
  publications: Publication[];
  patents: Patent[];
}) {
  const [activeKind, setActiveKind] = useState<PublicationKind>("Journal");
  const [activeScope, setActiveScope] = useState<PublicationScope>("International");
  const [activePatentStatus, setActivePatentStatus] = useState<PatentStatus>("Application");

  // On refresh (F5), restore the previous tab selection and scroll position.
  // Normal navigation to this page still starts at the top with default tabs.
  useEffect(() => {
    const scrollToTop = () => window.scrollTo({ top: 0, left: 0 });

    let savedScrollY: number | null = null;
    const navigation = performance.getEntriesByType("navigation")[0] as
      | PerformanceNavigationTiming
      | undefined;

    if (navigation?.type === "reload") {
      try {
        const saved = JSON.parse(sessionStorage.getItem(TAB_STATE_KEY) ?? "null") as {
          kind?: unknown;
          scope?: unknown;
          patentStatus?: unknown;
          scrollY?: unknown;
        } | null;

        if (saved) {
          if (saved.kind === "Journal" || saved.kind === "Conference" || saved.kind === "Patent") {
            setActiveKind(saved.kind);
          }
          if (saved.scope === "International" || saved.scope === "Domestic") {
            setActiveScope(saved.scope);
          }
          if (saved.patentStatus === "Allowance") {
            setActivePatentStatus("Registration");
          } else if (
            saved.patentStatus === "Application" ||
            saved.patentStatus === "Registration" ||
            saved.patentStatus === "Program"
          ) {
            setActivePatentStatus(saved.patentStatus);
          }
          if (typeof saved.scrollY === "number" && Number.isFinite(saved.scrollY)) {
            savedScrollY = saved.scrollY;
          }
        }
      } catch {
        // sessionStorage unavailable or corrupted; fall back to scrolling to the top
      }
    }

    if (savedScrollY === null) {
      scrollToTop();
      window.addEventListener("pageshow", scrollToTop);
      return () => window.removeEventListener("pageshow", scrollToTop);
    }

    // Wait two frames so the restored tab's content is rendered before scrolling.
    const targetY = savedScrollY;
    let innerFrame: number | null = null;
    const outerFrame = requestAnimationFrame(() => {
      innerFrame = requestAnimationFrame(() => window.scrollTo({ top: targetY, left: 0 }));
    });
    return () => {
      cancelAnimationFrame(outerFrame);
      if (innerFrame !== null) cancelAnimationFrame(innerFrame);
    };
  }, []);

  // Keep the latest tab selection and scroll position saved for refresh restore.
  useEffect(() => {
    const save = () => {
      try {
        sessionStorage.setItem(
          TAB_STATE_KEY,
          JSON.stringify({
            kind: activeKind,
            scope: activeScope,
            patentStatus: activePatentStatus,
            scrollY: window.scrollY,
          }),
        );
      } catch {
        // sessionStorage unavailable; refresh restore simply won't apply
      }
    };

    save();
    window.addEventListener("pagehide", save);
    return () => window.removeEventListener("pagehide", save);
  }, [activeKind, activeScope, activePatentStatus]);
  const activeInProgress = inProgressPublications
    .filter((paper) => matchesSelection(paper, activeKind, activeScope))
    .sort((a, b) => inProgressRank(a) - inProgressRank(b));
  const activePublications = publications.filter((paper) =>
    activeKind !== "Patent" && matchesSelection(paper, activeKind, activeScope),
  );
  const activePatents = activeKind === "Patent"
    ? patents.filter((patent) => patent.status === activePatentStatus)
    : [];
  const years = [...new Set(
    (activeKind === "Patent" ? activePatents : activePublications).map((item) => yearGroup(item.year)),
  )].sort((a, b) => {
    if (a === "~2023") return 1;
    if (b === "~2023") return -1;
    return Number.parseInt(b, 10) - Number.parseInt(a, 10);
  });
  const hasPublications = activeKind === "Patent"
    ? activePatents.length > 0
    : activeInProgress.length > 0 || activePublications.length > 0;

  return (
    <div className="shell">
      <div className="publication-filter-bar">
        <div className="publication-type-tabs" role="tablist" aria-label="Publication format">
          {(["Journal", "Conference", "Patent"] as const).map((kind) => (
            <button
              className={activeKind === kind ? "active" : undefined}
              type="button"
              role="tab"
              aria-selected={activeKind === kind}
              aria-controls="publication-panel"
              key={kind}
              onClick={() => {
                setActiveKind(kind);
                setActiveScope("International");
                setActivePatentStatus("Application");
              }}
            >
              {kind}
            </button>
          ))}
        </div>
        {activeKind !== "Patent" && (
          <div className="publication-scope-tabs" role="tablist" aria-label="Publication scope">
            {(["International", "Domestic"] as const).map((scope) => (
              <button
                className={activeScope === scope ? "active" : undefined}
                type="button"
                role="tab"
                aria-selected={activeScope === scope}
                aria-controls="publication-panel"
                key={scope}
                onClick={() => setActiveScope(scope)}
              >
                {scope}
              </button>
            ))}
          </div>
        )}
        {activeKind === "Patent" && (
          <div className="publication-scope-tabs patent-status-tabs" role="tablist" aria-label="Patent status">
            {(["Application", "Registration", "Program"] as const).map((status) => (
              <button
                className={activePatentStatus === status ? "active" : undefined}
                type="button"
                role="tab"
                aria-selected={activePatentStatus === status}
                aria-controls="publication-panel"
                key={status}
                onClick={() => setActivePatentStatus(status)}
              >
                {status}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="publication-page" id="publication-panel" role="tabpanel">
        <aside>
          <p className="eyebrow">INDEX</p>
          {activeKind !== "Patent" && activeInProgress.length > 0 && <a href="#in-progress">In Progress</a>}
          {years.map((year) => <a href={`#${yearAnchor(year)}`} key={year}>{year}</a>)}
          {activeKind !== "Patent" && (
            <p className="publication-key">
              <span><sup>*</sup> Co-first authors</span>
              <span><sup>†</sup> Corresponding authors</span>
            </p>
          )}
        </aside>

        <div className="publication-years" key={`${activeScope}-${activeKind}-${activePatentStatus}`}>
          {!hasPublications && (
            <p className="publication-empty">
              No {activeKind === "Patent" ? "patents" : `${activeScope.toLowerCase()} ${activeKind.toLowerCase()} publications`} are listed yet.
            </p>
          )}
          {activeKind !== "Patent" && activeInProgress.length > 0 && (
            <section id="in-progress">
              <h2>In Progress</h2>
              <div>
                {activeInProgress.map((paper) => (
                  <PublicationEntry paper={paper} showYear key={`${paper.note}-${paper.title}`} />
                ))}
              </div>
            </section>
          )}
          {years.map((year) => (
            <section id={yearAnchor(year)} key={year}>
              <h2>{year}</h2>
              <div>
                {activeKind === "Patent"
                  ? activePatents.filter((patent) => yearGroup(patent.year) === year).map((patent) => (
                    <PatentEntry patent={patent} key={`${patent.status}-${patent.number ?? patent.title}`} />
                  ))
                  : activePublications.filter((paper) => yearGroup(paper.year) === year).map((paper) => (
                    <PublicationEntry paper={paper} key={paper.title} />
                  ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
