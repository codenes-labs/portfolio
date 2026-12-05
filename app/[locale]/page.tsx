import { notFound } from "next/navigation";

import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { About } from "@/components/sections/About";
import { Certification } from "@/components/sections/Certification";
import { Contact } from "@/components/sections/Contact";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Stack } from "@/components/sections/Stack";
import { getPortfolioContent } from "@/domain/content/get-portfolio-content";
import { isLocale } from "@/domain/i18n/locale";

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const content = getPortfolioContent(locale);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        {content.ui.skipToContent}
      </a>
      <Header locale={locale} content={content} />
      <main id="main">
        <Hero content={content} />
        <About content={content} />
        <Experience content={content} />
        <Stack content={content} />
        <Projects content={content} />
        <Certification content={content} />
        <Contact content={content} />
      </main>
      <Footer content={content} />
    </>
  );
}
