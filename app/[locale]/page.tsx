import { notFound } from "next/navigation";

import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { ScrollPaging } from "@/components/layout/ScrollPaging";
import { Contact } from "@/components/sections/Contact";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { findResume } from "@/delivery/next/find-resume";
import { getPortfolioContent } from "@/domain/content/get-portfolio-content";
import { isLocale } from "@/domain/i18n/locale";
import { sectionIds } from "@/domain/navigation/sections";

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const content = getPortfolioContent(locale);
  const resumeHref = findResume(content.resume.fileName)?.href ?? null;

  return (
    <>
      <a className="pular" href={`#${sectionIds.experience}`}>
        {content.ui.skipToContent}
      </a>
      <Header locale={locale} content={content} resumeHref={resumeHref} />
      <main id="main">
        <Hero content={content} />
        <Experience content={content} />
        <Projects content={content} />
        <Contact content={content} />
      </main>
      <Footer content={content} />
      <ScrollPaging />
    </>
  );
}
