"use client";

import { useEffect, useRef, type ReactNode } from "react";

const HASH = "#detalhes";

type DetailsDialogProps = {
  openLabel: string;
  heading: string;
  backLabel: string;
  children: ReactNode;
};

/** Full-screen "experience in detail". Back button, Esc and the browser back all close it. */
export function DetailsDialog({
  openLabel,
  heading,
  backLabel,
  children,
}: DetailsDialogProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLAnchorElement>(null);
  const heading2 = useRef<HTMLHeadingElement>(null);
  const pushed = useRef(false);

  function show() {
    const el = dialog.current;
    if (!el || el.open) return;
    el.showModal();
    el.scrollTop = 0;
    heading2.current?.focus({ preventScroll: true });
  }

  useEffect(() => {
    const el = dialog.current;
    function onPop() {
      if (el && !el.open && location.hash === HASH) {
        show();
        return;
      }
      if (el?.open && location.hash !== HASH) {
        pushed.current = false;
        el.close();
      }
    }
    window.addEventListener("popstate", onPop);
    if (location.hash === HASH) show();
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  function onClose() {
    if (pushed.current) {
      pushed.current = false;
      history.back();
    }
    opener.current?.focus({ preventScroll: true });
  }

  return (
    <>
      <a
        ref={opener}
        className="lk"
        href={HASH}
        aria-haspopup="dialog"
        onClick={(event) => {
          event.preventDefault();
          if (dialog.current?.open) return;
          try {
            history.pushState({ details: true }, "", HASH);
            pushed.current = true;
          } catch {
            /* history blocked: the screen still opens */
          }
          show();
        }}
      >
        {openLabel}
      </a>
      <dialog
        ref={dialog}
        className="cheia"
        aria-labelledby="detalhes-titulo"
        onClose={onClose}
      >
          <>
            <div className="barra">
              <div className="l">
                <button
                  type="button"
                  className="volta"
                  onClick={() => dialog.current?.close()}
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M19 12H5M11 6l-6 6 6 6" />
                  </svg>
                  {backLabel}
                </button>
              </div>
            </div>
            <div className="l miolo">
              <h2 id="detalhes-titulo" ref={heading2} tabIndex={-1}>
                {heading}
              </h2>
              <div className="dois">{children}</div>
            </div>
          </>
      </dialog>
    </>
  );
}
