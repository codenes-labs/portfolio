import type { FreelancerContent, FreelancerServiceId } from "@/content/types";

export type FreelancerForm = {
  name: string;
  company: string;
  service: FreelancerServiceId;
  description: string;
};

export type FreelancerErrors = {
  name?: "required";
  description?: "required";
};

export const MAX_FIELD_LENGTH = 80;
export const MAX_DESCRIPTION_LENGTH = 500;

/** Name is required. The description is required only for the "other" service. */
export function validateFreelancerForm(form: FreelancerForm): FreelancerErrors {
  const errors: FreelancerErrors = {};
  if (form.name.trim() === "") errors.name = "required";
  if (form.service === "other" && form.description.trim() === "") {
    errors.description = "required";
  }
  return errors;
}

/** Short text in the page language. Nothing is stored or logged. */
export function buildFreelancerMessage(
  form: FreelancerForm,
  copy: FreelancerContent,
): string {
  const name = form.name.trim().slice(0, MAX_FIELD_LENGTH);
  const company = form.company.trim().slice(0, MAX_FIELD_LENGTH);
  const description = form.description.trim().slice(0, MAX_DESCRIPTION_LENGTH);
  const service =
    copy.services.find((s) => s.id === form.service)?.messageLabel ?? "";
  const { greeting, intro, companyJoin, interest } = copy.message;

  const who = company
    ? `${intro} ${name}${companyJoin} ${company}.`
    : `${intro} ${name}.`;
  const parts = [greeting, who, `${interest} ${service}.`];
  if (description) parts.push(description);
  return parts.join(" ");
}
