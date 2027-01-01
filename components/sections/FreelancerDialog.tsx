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
  const [service, setService] = useState<FreelancerServiceId>("quality");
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
      className="fback"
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
        className="fpanel"
      >
        <div className="dc">
          <h2 id={id("title")}>
            {copy.title}
          </h2>
          <button type="button" className="ic" onClick={onClose} aria-label={copy.closeLabel}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
        <p id={id("intro")}>
          {copy.intro}
        </p>

        <form noValidate onSubmit={onSubmit}>
          <div>
            <label htmlFor={id("name")}>
              {copy.nameLabel} <small>({copy.required})</small>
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
             
            />
            <div>
              {errors.name ? (
                <p id={id("name-error")} className="er">
                  {copy.nameError}
                </p>
              ) : null}
            </div>
          </div>

          <div>
            <label htmlFor={id("company")}>
              {copy.companyLabel} <small>({copy.optional})</small>
            </label>
            <input
              id={id("company")}
              name="company"
              type="text"
              autoComplete="organization"
              maxLength={MAX_FIELD_LENGTH}
              value={company}
              onChange={(e) => setCompany(e.target.value)}
             
            />
          </div>

          <div>
            <label htmlFor={id("service")}>
              {copy.serviceLabel}
            </label>
            <select
              id={id("service")}
              name="service"
              value={service}
              onChange={(e) => setService(e.target.value as FreelancerServiceId)}
             
            >
              {copy.services.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor={id("description")}>
              {copy.descriptionLabel}{" "}
              <small>
                ({descriptionRequired ? copy.required : copy.optional})
              </small>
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
             
            />
            <div>
              {errors.description ? (
                <p id={id("description-error")} className="er">
                  {copy.descriptionError}
                </p>
              ) : null}
            </div>
          </div>

          <button
            type="submit"
            className="bt"
          >
            {copy.submitLabel}
          </button>
        </form>
      </div>
    </div>
  );
}
