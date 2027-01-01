"use client";

import Image from "next/image";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";

import type { PortfolioContent } from "@/content/types";
import { sectionIds } from "@/domain/navigation/sections";

type Reasons = { button: boolean; out: boolean; reading: boolean; focus: boolean };

export function Projects({ content }: { content: PortfolioContent }) {
  const { projectsSection: copy, ui } = content;
  const projects = useMemo(
    () => content.projects.filter((project) => project.published),
    [content.projects],
  );
  const total = projects.length;

  const [active, setActive] = useState(0);
  const [small, setSmall] = useState(false);
  const [reasons, setReasons] = useState<Reasons>({
    button: false,
    out: true,
    reading: false,
    focus: false,
  });
  const [spoken, setSpoken] = useState(true);
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [reduced, setReduced] = useState(false);
  const [cycle, setCycle] = useState(0);

  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const target = useRef(0);
  const settle = useRef<ReturnType<typeof setTimeout>>(undefined);

  const paused = reduced || Object.values(reasons).some(Boolean);

  const patch = useCallback(
    (part: Partial<Reasons>) => setReasons((current) => ({ ...current, ...part })),
    [],
  );

  const restartRing = useCallback(() => setCycle((n) => n + 1), []);

  useEffect(() => {
    const narrow = matchMedia("(max-width:699px)");
    const calm = matchMedia("(prefers-reduced-motion:reduce)");
    const sync = () => {
      setSmall(narrow.matches);
      setReduced(calm.matches);
    };
    sync();
    narrow.addEventListener("change", sync);
    calm.addEventListener("change", sync);
    return () => {
      narrow.removeEventListener("change", sync);
      calm.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => patch({ out: !entries[0].isIntersecting }),
      { threshold: 0.45 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [patch]);

  const step = () => {
    const panels = stage.current?.children;
    return panels && panels.length > 1
      ? (panels[1] as HTMLElement).offsetLeft - (panels[0] as HTMLElement).offsetLeft
      : 1;
  };
  const carouselPosition = () => {
    const el = stage.current;
    if (!el) return 0;
    return el.scrollLeft + el.clientWidth >= el.scrollWidth - 4
      ? total - 1
      : Math.round(el.scrollLeft / step());
  };

  function onStageScroll() {
    if (!small) return;
    setCarouselIndex(carouselPosition());
    clearTimeout(settle.current);
    settle.current = setTimeout(() => {
      target.current = carouselPosition();
    }, 160);
  }

  function go(delta: number) {
    const el = stage.current;
    if (!el) return;
    target.current = Math.max(0, Math.min(total - 1, target.current + delta));
    el.scrollTo({
      left: target.current * step(),
      behavior: reduced ? "auto" : "smooth",
    });
  }

  function choose(index: number) {
    setActive((index + total) % total);
    restartRing();
  }

  function onTabKey(event: KeyboardEvent<HTMLDivElement>) {
    const next = {
      ArrowDown: active + 1,
      ArrowRight: active + 1,
      ArrowUp: active - 1,
      ArrowLeft: active - 1,
      Home: 0,
      End: total - 1,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    const index = (next + total) % total;
    choose(index);
    tabs.current[index]?.focus();
  }

  function onRingEnd() {
    setSpoken(false);
    if (small) go(target.current === total - 1 ? -target.current : 1);
    else setActive((current) => (current + 1) % total);
    restartRing();
  }

  const position = small ? carouselIndex : active;
  const counter = copy.counter
    .replace("{n}", String(position + 1))
    .replace("{total}", String(total));

  return (
    <section
      ref={section}
      className="proj tinta"
      id={sectionIds.projects}
      onFocus={(event) => {
        const el = event.target as HTMLElement;
        patch({
          focus: !el.closest("#auto") && el.matches(":focus-visible"),
        });
      }}
      onBlur={() => patch({ focus: false })}
    >
      <div className="l">
        <div className="esq">
          <h2>{copy.title}</h2>
          <div
            className="lista"
            role="tablist"
            aria-label={copy.title}
            aria-orientation="vertical"
            onKeyDown={onTabKey}
          >
            {projects.map((project, index) => (
              <button
                key={project.id}
                ref={(node) => {
                  tabs.current[index] = node;
                }}
                type="button"
                role="tab"
                id={`t-${project.id}`}
                aria-controls={`p-${project.id}`}
                aria-selected={index === active}
                tabIndex={index === active ? 0 : -1}
                onClick={() => choose(index)}
              >
                {project.name}
              </button>
            ))}
          </div>
          <button
            id="auto"
            type="button"
            className="auto"
            onClick={() => patch({ button: !reasons.button })}
          >
            <span
              key={cycle}
              className={`anel gira${paused ? " para" : ""}`}
              onAnimationEnd={onRingEnd}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d={reasons.button ? "M9 6.5v11l8.5-5.5z" : "M9 7v10M15 7v10"} />
              </svg>
            </span>
            <span className="tx">
              {reasons.button ? copy.continueLabel : copy.pauseLabel}
            </span>
          </button>
        </div>
        <div>
          <div
            className="palco"
            ref={stage}
            onScroll={onStageScroll}
            onPointerOver={(event) => {
              const el = event.target as HTMLElement;
              patch({
                reading:
                  event.pointerType === "mouse" && !!el.closest(".d,.st,.ls"),
              });
            }}
            onPointerLeave={() => patch({ reading: false })}
            onPointerDown={(event) => {
              if (event.pointerType !== "mouse") restartRing();
            }}
          >
            {projects.map((project, index) => {
              const image = (
                <Image
                  src={project.image}
                  width={1280}
                  height={698}
                  alt={copy.imageAlt.replace("{name}", project.name)}
                />
              );
              const inDevelopment = project.status === "in-development";
              return (
                <article
                  key={project.id}
                  id={`p-${project.id}`}
                  className={`pn${index === active ? " on" : ""}`}
                  role={small ? undefined : "tabpanel"}
                  aria-labelledby={small ? undefined : `t-${project.id}`}
                >
                  {project.url ? (
                    <a
                      className="im"
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      tabIndex={-1}
                      aria-hidden="true"
                    >
                      {image}
                    </a>
                  ) : (
                    <div className="im">{image}</div>
                  )}
                  <h3>{project.name}</h3>
                  <p className="d">{project.summary}</p>
                  <p className="st">
                    <b>{project.testFiles}</b>. {project.stack.join(", ")}
                  </p>
                  <div className="ls">
                    {project.url ? (
                      <a
                        className="lk"
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={copy.openAria.replace("{name}", project.name)}
                      >
                        {copy.openLabel}
                        <span className="sr"> {ui.opensInNewTab}</span>
                      </a>
                    ) : null}
                    {project.repoUrl ? (
                      <a
                        className="lk"
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={copy.codeAria.replace("{name}", project.name)}
                      >
                        {copy.codeLabel}
                        <span className="sr"> {ui.opensInNewTab}</span>
                      </a>
                    ) : null}
                    {inDevelopment ? <span>{copy.inDevelopmentLabel}</span> : null}
                  </div>
                </article>
              );
            })}
          </div>
          <div className="pts">
            <p aria-live={spoken ? "polite" : "off"}>{counter}</p>
            <div>
              <button
                type="button"
                aria-label={copy.previousLabel}
                disabled={position === 0}
                onClick={() => {
                  setSpoken(true);
                  go(-1);
                  restartRing();
                }}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M15 5l-7 7 7 7" />
                </svg>
              </button>
              <button
                type="button"
                aria-label={copy.nextLabel}
                disabled={position === total - 1}
                onClick={() => {
                  setSpoken(true);
                  go(1);
                  restartRing();
                }}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
