"use client";

import { useRef, useState } from "react";
import { createPortal } from "react-dom";

import { FreelancerDialog } from "@/components/sections/FreelancerDialog";
import type { FreelancerContent } from "@/content/types";

type FreelancerButtonProps = {
  copy: FreelancerContent;
  className: string;
};

/** Opens the Freelancer form and gives focus back to this button on close. */
export function FreelancerButton({ copy, className }: FreelancerButtonProps) {
  const [open, setOpen] = useState(false);
  // After closing, focus returns here without showing the ring; it clears when focus leaves.
  const [quiet, setQuiet] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  function close() {
    setOpen(false);
    setQuiet(true);
    triggerRef.current?.focus();
  }

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="dialog"
        onClick={() => {
          setQuiet(false);
          setOpen(true);
        }}
        onBlur={() => setQuiet(false)}
        className={quiet ? `${className} focus-visible:outline-none` : className}
      >
        {copy.buttonLabel}
      </button>
      {open
        ? createPortal(<FreelancerDialog copy={copy} onClose={close} />, document.body)
        : null}
    </>
  );
}
