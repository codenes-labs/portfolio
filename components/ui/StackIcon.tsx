import { getStackIcon } from "@/domain/stack/stack-icon-registry";

export function StackIcon({ iconSlug }: { iconSlug: string | null }) {
  const icon = iconSlug ? getStackIcon(iconSlug) : undefined;
  if (!icon) {
    return null;
  }
  return (
    <svg viewBox="0 0 24 24" className="size-4 fill-current" aria-hidden="true">
      <path d={icon.path} />
    </svg>
  );
}
