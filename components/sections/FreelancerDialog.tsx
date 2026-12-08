"use client";

import { useEffect, useId, useRef, useState, type FormEvent, type KeyboardEvent } from "react";

import type { FreelancerContent, FreelancerServiceId } from "@/content/types";
import { isBackdropClick, isCloseKey, nextTrappedFocus } from "@/domain/dialog/focus-trap";
import {
  buildFreelancerMessage,
  MAX_DESCRIPTION_LENGTH,
  MAX_FIELD_LENGTH,
  validateFreelancerForm,
  type FreelancerErrors,
} from "@/domain/freelancer/message";
import { buildWhatsappUrl } from "@/domain/freelancer/whatsapp";

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

const field =
  "mt-1 block min-h-12 w-full rounded-lg border border-foreground/30 bg-background px-3 py-2 text-base text-foreground resize-none";

type FreelancerDialogProps = {
  copy: FreelancerContent;
  onClose: () => void;
};

/** Accessible modal form. Sends nothing to a server: it only opens a chat link. */
export function FreelancerDialog({ copy, onClose }: FreelancerDialogProps) {
  const uid = useId();
  const id = (part: string) => `${uid}-${part}`;
  const panelRef = useRef<HTMLDivElement>(null);
  const pressedOnBackdrop = useRef(false);
  const nameRef = useRef<HTMLInputElement>(null);
  const descriptionRef = useRef<HTMLTextAreaElement>(null);
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [service, setService] = useState<FreelancerServiceId>("development");
  const [description, setDescription] = useState("");
  const [errors, setErrors] = useState<FreelancerErrors>({});

  // Escape closes from anywhere, even when focus is no longer inside the form.
  const closeRef = useRef(onClose);
  useEffect(() => {
    closeRef.current = onClose;
  });
  useEffect(() => {
    function onEscape(event: globalThis.KeyboardEvent) {
      if (!isCloseKey(event.key)) return;
      event.preventDefault();
      closeRef.current();
    }
    document.addEventListener("keydown", onEscape);
    return () => document.removeEventListener("keydown", onEscape);
  }, []);

  useEffect(() => {
    nameRef.current?.focus();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "Tab" || !panelRef.current) return;
    const focusables = Array.from(
      panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE),
    );
    const target = nextTrappedFocus(
      focusables,
      document.activeElement as HTMLElement | null,
      event.shiftKey,
    );
    if (target) {
      event.preventDefault();
      target.focus();
    }
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = { name, company, service, description };
    const found = validateFreelancerForm(form);
    setErrors(found);
    if (found.name) {
      nameRef.current?.focus();
      return;
    }
    if (found.description) {
      descriptionRef.current?.focus();
      return;
    }
    const url = buildWhatsappUrl(buildFreelancerMessage(form, copy));
    window.open(url, "_blank", "noopener,noreferrer");
    onClose();
  }

  const descriptionRequired = service === "other";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
      onMouseDown={(event) => {
        pressedOnBackdrop.current = event.target === event.currentTarget;
      }}
      onClick={(event) => {
        if (isBackdropClick(pressedOnBackdrop.current, event.target, event.currentTarget)) {
          onClose();
        }
        pressedOnBackdrop.current = false;
      }}
      onKeyDown={onKeyDown}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={id("title")}
        aria-describedby={id("intro")}
        className="flex h-[min(40rem,calc(100dvh-2rem))] w-full max-w-md flex-col overflow-hidden rounded-card border border-border bg-card p-6 text-foreground shadow-[var(--shadow-card)]"
      >
        <div className="flex items-start justify-between gap-4">
          <h2 id={id("title")} className="text-xl font-bold">
            {copy.title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-12 shrink-0 items-center rounded-full border border-foreground/30 px-4 font-semibold hover:bg-muted"
          >
            {copy.closeLabel}
          </button>
        </div>
        <p id={id("intro")} className="mt-2 text-sm text-muted-foreground">
          {copy.intro}
        </p>

        <form noValidate onSubmit={onSubmit} className="mt-5 min-h-0 flex-1 space-y-1 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <div>
            <label htmlFor={id("name")} className="font-semibold">
              {copy.nameLabel} <span className="font-normal text-muted-foreground">({copy.required})</span>
            </label>
            <input
              ref={nameRef}
              id={id("name")}
              name="name"
              type="text"
              autoComplete="name"
              maxLength={MAX_FIELD_LENGTH}
              value={name}
              onChange={(e) => setName(e.target.value)}
              aria-required="true"
              aria-invalid={errors.name ? "true" : undefined}
              aria-describedby={errors.name ? id("name-error") : undefined}
              className={field}
            />
            <div className="min-h-6 pt-1">
              {errors.name ? (
                <p id={id("name-error")} className="text-sm font-semibold text-red-700 dark:text-red-400">
                  {copy.nameError}
                </p>
              ) : null}
            </div>
          </div>

          <div>
            <label htmlFor={id("company")} className="font-semibold">
              {copy.companyLabel} <span className="font-normal text-muted-foreground">({copy.optional})</span>
            </label>
            <input
              id={id("company")}
              name="company"
              type="text"
              autoComplete="organization"
              maxLength={MAX_FIELD_LENGTH}
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              className={field}
            />
          </div>

          <div>
            <label htmlFor={id("service")} className="font-semibold">
              {copy.serviceLabel}
            </label>
            <select
              id={id("service")}
              name="service"
              value={service}
              onChange={(e) => setService(e.target.value as FreelancerServiceId)}
              className={field}
            >
              {copy.services.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor={id("description")} className="font-semibold">
              {copy.descriptionLabel}{" "}
              <span className="font-normal text-muted-foreground">
                ({descriptionRequired ? copy.required : copy.optional})
              </span>
            </label>
            <textarea
              ref={descriptionRef}
              id={id("description")}
              name="description"
              rows={3}
              maxLength={MAX_DESCRIPTION_LENGTH}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              aria-required={descriptionRequired ? "true" : undefined}
              aria-invalid={errors.description ? "true" : undefined}
              aria-describedby={errors.description ? id("description-error") : undefined}
              className={`${field} [scrollbar-width:none] [&::-webkit-scrollbar]:hidden`}
            />
            <div className="min-h-6 pt-1">
              {errors.description ? (
                <p id={id("description-error")} className="text-sm font-semibold text-red-700 dark:text-red-400">
                  {copy.descriptionError}
                </p>
              ) : null}
            </div>
          </div>

          <button
            type="submit"
            className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-primary px-6 font-semibold text-primary-foreground hover:opacity-90"
          >
            {copy.submitLabel}
          </button>
        </form>
      </div>
    </div>
  );
}
