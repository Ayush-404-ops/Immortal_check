import { lazy, useState, type CSSProperties } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  GraduationCap,
  MessageSquare,
  Sparkles,
} from "lucide-react";
import CursorRevealHeading from "../components/CursorRevealHeading";
import Doodle from "../components/Doodle";
import Marquee from "../components/Marquee";
import Reveal from "../components/Reveal";
import RotatingWord from "../components/RotatingWord";
import SectionHeading from "../components/SectionHeading";
import WorkAccordion from "../components/WorkAccordion";
import LazySection from "../components/LazySection";
import { GithubIcon, LinkedinIcon } from "../components/icons";
import { siteConfig } from "../data/site";

const TicTacToe = lazy(() => import("../components/TicTacToe"));
const NotesWall = lazy(() => import("../components/NotesWall"));

const ACCENTS = [
  "var(--color-orange)",
  "var(--color-butter)",
  "var(--color-mint)",
  "var(--color-sky)",
  "var(--color-pink)",
] as const;

const STACK_GROUPS = [
  { label: "Languages", items: ["TypeScript", "JavaScript", "Python"] },
  { label: "Backend", items: ["Node.js", "Express", "FastAPI", "JWT / RBAC"] },
  { label: "Frontend", items: ["React (Vite)", "Vue", "Tailwind CSS"] },
  { label: "Data", items: ["MySQL", "MongoDB", "XGBoost"] },
  { label: "Tools", items: ["Git", "GitHub Actions", "Octokit", "Anthropic SDK"] },
];

const TICKER_TOP = [
  "TypeScript",
  "React",
  "Node.js",
  "FastAPI",
  "XGBoost",
  "MySQL",
  "MongoDB",
  "JWT / RBAC",
  "GitHub Actions",
];

const TICKER_BOTTOM = [
  "Systems thinking",
  "Access control",
  "Real-time inference",
  "Schema design",
  "Code review automation",
  "End-to-end verified",
];

function SectionFallback({ label }: { label: string }) {
  return (
    <div className="nb-card p-6 font-mono text-xs text-paper-dim">
      Loading {label}...
    </div>
  );
}

export default function Home() {
  const [copied, setCopied] = useState(false);

  async function handleCopyEmail() {
    if (!siteConfig.email) return;
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // clipboard unavailable
    }
  }

  return (
    <>
      {/* 1. Hero (#top) */}
      <section id="top" className="scroll-section relative pt-28 sm:pt-36 pb-20 sm:pb-28">
        <div className="relative max-w-5xl mx-auto px-4 sm:px-8">
          <p
            className="pop-in nb-pill mb-6"
            style={{ ["--d" as string]: "0ms" } as CSSProperties}
          >
            <span
              aria-hidden="true"
              className="pulse-dot inline-block h-2.5 w-2.5 rounded-full bg-orange border-2 border-cocoa"
            />
            {siteConfig.availability}
          </p>

          <div className="pop-in" style={{ ["--d" as string]: "120ms" } as CSSProperties}>
            <CursorRevealHeading />
          </div>

          <h1
            className="pop-in font-display text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-paper leading-[1.2] max-w-2xl mt-7"
            style={{ ["--d" as string]: "260ms" } as CSSProperties}
          >
            {siteConfig.thesis}
          </h1>

          <p
            className="pop-in font-display text-lg sm:text-xl font-semibold text-paper mt-5"
            style={{ ["--d" as string]: "380ms" } as CSSProperties}
          >
            Right now I&apos;m deep in{" "}
            <span className="text-signal">
              <RotatingWord
                words={["access control", "ML pipelines", "review bots", "booking flows"]}
              />
            </span>
          </p>

          <div
            className="pop-in flex flex-wrap items-center gap-4 mt-9"
            style={{ ["--d" as string]: "500ms" } as CSSProperties}
          >
            <a href="#work" className="nb-btn">
              <span>See work</span>
              <ArrowDown size={14} aria-hidden="true" className="bounce-y" />
            </a>
            <a href="#notes" className="nb-btn nb-btn--ghost">
              <MessageSquare size={13} aria-hidden="true" />
              <span>Leave a note</span>
            </a>
            <a href="#play" className="nb-btn nb-btn--butter">
              <Sparkles size={13} aria-hidden="true" />
              <span>Play a game</span>
            </a>
          </div>

          {/* Decorative, draggable stickers (desktop only) */}
          <Doodle className="hidden lg:block absolute right-10 top-2 floaty">
            <svg width="96" height="96" viewBox="0 0 100 100" className="spin-slow">
              <path
                d="M50 4 L61 36 L95 36 L67 56 L78 90 L50 69 L22 90 L33 56 L5 36 L39 36 Z"
                fill="var(--color-butter)"
                stroke="var(--color-edge)"
                strokeWidth="4"
                strokeLinejoin="round"
              />
            </svg>
          </Doodle>
          <Doodle className="hidden lg:block absolute right-44 top-40 floaty">
            <div
              className="grid grid-cols-3 gap-1 rounded-xl border-2 border-edge bg-sky p-2 font-display text-xl font-extrabold text-cocoa"
              style={{ boxShadow: "4px 4px 0 var(--color-edge)", rotate: "-8deg" }}
            >
              {["X", "O", "X", "", "X", "O", "O", "", "X"].map((m, i) => (
                <span
                  key={i}
                  className="grid h-8 w-8 place-items-center rounded-md border-2 border-[#2a1e15] bg-[#fffaf1] text-[#2a1e15]"
                >
                  {m}
                </span>
              ))}
            </div>
          </Doodle>
          <a
            href="#notes"
            className="wiggle-hover hidden lg:block absolute right-8 top-[19rem] w-44 rounded-sm border-2 border-[#121212] bg-butter p-4 text-[#121212] hover:scale-105 transition-transform"
            style={{ boxShadow: "5px 5px 0 #121212", rotate: "5deg" }}
          >
            <span className="sticky-tape" aria-hidden="true" />
            <span className="block font-[var(--font-hand)] text-xl leading-snug">
              psst… leave a note on the wall!
            </span>
          </a>
        </div>
      </section>

      {/* Tilted tickers = section transition */}
      <div className="relative py-6 overflow-hidden">
        <Marquee items={TICKER_TOP} />
        <div className="-mt-3">
          <Marquee
            items={TICKER_BOTTOM}
            bg="var(--color-butter)"
            rotate={1.2}
            reverse
          />
        </div>
      </div>

      {/* 2. Selected work (#work) */}
      <section
        id="work"
        aria-labelledby="heading-work"
        className="scroll-section py-16 sm:py-24"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-8">
          <SectionHeading
            id="heading-work"
            num="01"
            title="Selected work"
            sub="Four projects, each explained down to the decision that mattered. Tap a card to open it."
            color="var(--color-orange)"
          />
          <WorkAccordion />
        </div>
      </section>

      {/* 3. How I think (#about) */}
      <section
        id="about"
        aria-labelledby="heading-about"
        className="scroll-section band py-16 sm:py-24"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-8">
          <SectionHeading
            id="heading-about"
            num="02"
            title="How I think"
            color="var(--color-butter)"
          />

          <div className="grid gap-10 md:grid-cols-[1.4fr_1fr] md:items-start">
            <Reveal
              className="nb-card p-6 sm:p-8 flex flex-col gap-4 text-base leading-relaxed"
              from="left"
            >
              <p className="text-paper">
                I&apos;m a B.Tech Computer Science student at Nirma University who
                gravitates toward the parts of a system nobody notices until they
                break — a permission layer that denies the wrong request, an
                inference pipeline that scores data in real time, a bot that
                reviews a pull request before a human gets to it.
              </p>
              <p className="text-paper-dim">
                Most of what I build starts as a way to prove I understand a
                system well enough to get the fundamentals right: schema design,
                access control, real-time inference, and the glue code connecting
                each layer end to end.
              </p>
              <p className="text-paper-dim">
                I&apos;d rather focus on a few projects I can explain in real
                depth than a long list of half-finished ones.
              </p>
            </Reveal>

            <Reveal className="flex flex-col gap-5" from="right" delay={120}>
              <div
                className="nb-card nb-card--lift p-5 flex items-start gap-3 -rotate-2 hover:rotate-0"
                style={{ ["--accent" as string]: "var(--color-sky)" } as CSSProperties}
              >
                <GraduationCap aria-hidden="true" className="text-signal shrink-0 mt-0.5" size={22} />
                <p className="font-display font-bold text-lg leading-snug text-paper">
                  {siteConfig.alumniOf}
                </p>
              </div>
              <div
                className="nb-card nb-card--lift p-5 rotate-1 hover:rotate-0"
                style={{ ["--accent" as string]: "var(--color-mint)" } as CSSProperties}
              >
                <p className="font-mono text-[11px] uppercase tracking-wider text-paper-dim mb-1">
                  Looking for
                </p>
                <p className="font-display font-bold text-lg leading-snug text-paper">
                  {siteConfig.availability}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. Stack (#stack) */}
      <section
        id="stack"
        aria-labelledby="heading-stack"
        className="scroll-section py-16 sm:py-24"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-8">
          <SectionHeading
            id="heading-stack"
            num="03"
            title="Stack"
            sub="What I reach for. Hover a chip."
            color="var(--color-mint)"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {STACK_GROUPS.map((group, i) => (
              <Reveal
                key={group.label}
                delay={i * 80}
                rotate={i % 2 === 0 ? -2 : 2}
                className="nb-card nb-card--lift p-5"
                style={{ ["--accent" as string]: ACCENTS[i % ACCENTS.length] } as CSSProperties}
              >
                <p
                  className="nb-pill mb-4"
                  style={{ ["--pill-bg" as string]: ACCENTS[i % ACCENTS.length] } as CSSProperties}
                >
                  {group.label}
                </p>
                <ul className="flex flex-wrap gap-2 list-none p-0 m-0">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-lg border-2 border-edge bg-ink px-3 py-1.5 font-mono text-xs text-paper transition-transform duration-200 hover:-translate-y-1 hover:-rotate-3 hover:bg-signal-subtle"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Take a break (#play) */}
      <section
        id="play"
        aria-labelledby="heading-play"
        className="scroll-section band py-16 sm:py-24"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-8">
          <SectionHeading
            id="heading-play"
            num="04"
            title="Take a break"
            sub="A quick round of tic-tac-toe. Beat the computer (good luck) or pass the screen to a friend."
            color="var(--color-sky)"
          />

          <Reveal>
            <LazySection id="play" fallback={<SectionFallback label="tic-tac-toe" />}>
              <TicTacToe />
            </LazySection>
          </Reveal>
        </div>
      </section>

      {/* 6. Notes (#notes) */}
      <section
        id="notes"
        aria-labelledby="heading-notes"
        className="scroll-section py-16 sm:py-24"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-8">
          <SectionHeading
            id="heading-notes"
            num="05"
            title="Visitor wall"
            sub="Stick a note on the board. New notes show up after a quick review."
            color="var(--color-pink)"
          />

          <Reveal>
            <LazySection id="notes" fallback={<SectionFallback label="notes wall" />}>
              <NotesWall />
            </LazySection>
          </Reveal>
        </div>
      </section>

      {/* 7. Contact (#contact) */}
      <section
        id="contact"
        aria-labelledby="heading-contact"
        className="scroll-section band py-16 sm:py-24"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-8">
          <SectionHeading
            id="heading-contact"
            num="06"
            title="Contact"
            color="var(--color-orange)"
          />

          <Reveal>
            <p className="font-display text-3xl sm:text-5xl font-extrabold text-paper max-w-3xl leading-[1.05] tracking-tight">
              {siteConfig.availability}.
            </p>
          </Reveal>

          <Reveal className="flex flex-wrap items-center gap-4 mt-10" delay={120}>
            {siteConfig.email && (
              <button type="button" onClick={handleCopyEmail} className="nb-btn nb-btn--ghost">
                <span>{siteConfig.email}</span>
                {copied ? (
                  <Check size={13} className="text-status-ok" aria-label="Copied" />
                ) : (
                  <Copy size={13} aria-hidden="true" />
                )}
              </button>
            )}

            <a
              href={siteConfig.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="nb-btn"
            >
              <GithubIcon size={14} />
              <span>github.com/{siteConfig.githubHandle}</span>
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>

            {siteConfig.linkedinUrl && (
              <a
                href={siteConfig.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="nb-btn nb-btn--ghost"
              >
                <LinkedinIcon size={14} />
                <span>LinkedIn</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            )}

            {siteConfig.hasResumePdf && (
              <a href="/resume.pdf" download className="nb-btn nb-btn--butter">
                <FileText size={13} aria-hidden="true" />
                <span>Download résumé</span>
              </a>
            )}
          </Reveal>
        </div>
      </section>
    </>
  );
}
