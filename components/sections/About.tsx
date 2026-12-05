import Image from "next/image";

import { Icon, type IconName } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { PortfolioContent } from "@/content/types";
import { sectionIds } from "@/domain/navigation/sections";

const differentiatorIcon: Record<string, IconName> = {
  databases: "database",
  quality: "quality",
  security: "shield",
  devops: "devops",
  "ai-dev": "sparkles",
};

export function About({ content }: { content: PortfolioContent }) {
  const { about, nav, person, ui } = content;
  const headingId = "about-title";

  return (
    <section
      id={sectionIds.about}
      aria-labelledby={headingId}
      className="py-16 md:py-24"
    >
      <div className="container-site">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          {person.photoPath ? (
            <figure className="relative mx-auto aspect-[4/5] w-full max-w-[22rem] overflow-hidden rounded-3xl lg:col-span-5 lg:mx-0">
              <Image
                src={person.photoPath}
                alt={ui.portraitAlt}
                width={800}
                height={1000}
                priority={false}
                className="size-full object-cover"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 via-ink/80 to-transparent p-5 pt-16 text-white">
                <span className="block font-display text-xl font-extrabold">
                  {person.fullName}
                </span>
                <span className="block text-sm">{person.role}</span>
              </figcaption>
            </figure>
          ) : null}
          <div className="lg:col-span-7">
            <SectionHeading
              id={headingId}
              index="01"
              label={nav.about}
              title={about.title}
            />
            <p className="-mt-4 max-w-[65ch] text-lg font-medium">
              {about.lead}
            </p>
            {about.paragraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="mt-4 max-w-[65ch] text-muted-foreground"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        <h3 className="mt-16 mb-6 text-lg font-bold md:text-xl">
          {about.differentiatorsHeading}
        </h3>
        <ul className="grid grid-cols-[minmax(0,1fr)] gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {about.differentiators.map((item) => (
            <li
              key={item.id}
              className="rounded-card border border-border bg-card p-5 shadow-[var(--shadow-card)]"
            >
              <span className="text-label">
                <Icon name={differentiatorIcon[item.id] ?? "sparkles"} className="size-6" />
              </span>
              <h4 className="mt-3 text-lg font-bold">{item.title}</h4>
              <p className="mt-1 text-sm text-muted-foreground">
                {item.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
