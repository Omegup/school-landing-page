import { useLayoutEffect, useState } from "react";
import { useTranslation } from "react-i18next";

import { Header } from "./sections/GroupSubsection/GroupSubsection";
import { Hero, type TourPreview } from "./sections/HeroSection/HeroSection";
import { Highlights } from "./sections/NavigationSection/NavigationSection";
import { Features } from "./sections/Features/Features";
import { SchoolDay } from "./sections/WhyUs/WhyUs";
import { About } from "./sections/About/About";
import { Pricing } from "./sections/DemoCallToActionSection/DemoCallToActionSection";
import { Footer } from "./sections/Footer/Footer";
import DemoDialog from "../../components/DemoPortalLink";

export function LandingPage() {
  const { i18n, t } = useTranslation();
  const [preview, setPreview] = useState<TourPreview>();
  const [demoOpen, setDemoOpen] = useState(false);
  const [scene, setScene] = useState<{ chapter: string }>();
  const language = i18n.resolvedLanguage ?? "fr";
  useLayoutEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = i18n.dir(language);
    document.title = t("title");
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", t("description"));
  }, [language, i18n, t]);
  useLayoutEffect(() => {
    const anchor = location.hash.slice(1);
    if (anchor)
      document.getElementById(anchor)?.scrollIntoView({ behavior: "instant" });
  }, []);

  const requestDemo = () => setDemoOpen(true);
  const home = () => setScene(undefined);
  const play = (chapter: string) => setScene({ chapter });
  return (
    <>
      <Header home={home} requestDemo={requestDemo} />
      <main>
        <Hero
          preview={preview}
          onPreview={setPreview}
          scene={scene}
          play={play}
          home={home}
          requestDemo={requestDemo}
          covered={demoOpen}
        />
        <Highlights />
        <Features play={play} />
        <SchoolDay play={play} preview={preview} />
        <About play={play} />
        <Pricing requestDemo={requestDemo} />
      </main>
      <Footer home={home} />
      {demoOpen && <DemoDialog onOpenChange={setDemoOpen} />}
    </>
  );
}
