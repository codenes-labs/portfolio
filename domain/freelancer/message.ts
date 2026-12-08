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
  if (singleLine(form.name, MAX_FIELD_LENGTH) === "") errors.name = "required";
  if (form.service === "other" && multiLine(form.description, MAX_DESCRIPTION_LENGTH) === "") {
    errors.description = "required";
  }
  return errors;
}

/** WhatsApp turns *bold*, _italic_, ~strike~ and `mono` into formatting: drop them from typed values. */
const FORMAT_CHARS = /[*_~`]/g;

function singleLine(value: string, max: number): string {
  return value.replace(FORMAT_CHARS, "").replace(/\s+/g, " ").trim().slice(0, max);
}

function multiLine(value: string, max: number): string {
  return value
    .replace(FORMAT_CHARS, "")
    .replace(/\r\n?/g, "\n")
    .split("\n")
    .map((line) => line.trim())
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim()
    .slice(0, max);
}

/**
 * Message in the page language, one field per line with WhatsApp bold labels.
 * Empty company and details are left out. Nothing is stored or logged.
 */
export function buildFreelancerMessage(
  form: FreelancerForm,
  copy: FreelancerContent,
): string {
  const name = singleLine(form.name, MAX_FIELD_LENGTH);
  const company = singleLine(form.company, MAX_FIELD_LENGTH);
  const description = multiLine(form.description, MAX_DESCRIPTION_LENGTH);
  const service = copy.services.find((s) => s.id === form.service)?.label ?? "";

  const lines = [`*${copy.nameLabel}:* ${name}`];
  if (company) lines.push(`*${copy.companyLabel}:* ${company}`);
  lines.push(`*${copy.serviceLabel}:* ${service}`);
  if (description) lines.push(`*${copy.message.detailsLabel}:* ${description}`);
  return `${copy.message.greeting}\n\n${lines.join("\n")}`;
}
