import React, { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { ChevronLeft, ChevronRight, Maximize2, Play } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "../../../../components/ui/dialog";
import {
  Tabs,
  TabsList,
  TabsContent,
  TabsTrigger,
} from "../../../../components/ui/tabs";
import {
  mainTabs,
  type MainTab,
  type MainTabId,
  type Module,
} from "../../../../lib/schoolUp-data";

function Screens({
  module,
  title,
  desktop,
}: {
  module: Module;
  title: string;
  desktop: boolean;
}) {
  const { t } = useTranslation("features");
  const [index, setIndex] = useState(0);
  const count = module.images.length;
  const image = module.images[index];
  function step(offset: number) {
    setIndex((i) => (i + count + offset) % count);
  }
  const pager = count > 1 && (
    <div className="pager">
      <button onClick={() => step(-1)} aria-label={t("previous")}>
        <ChevronLeft size={18} />
      </button>
      <bdi dir="ltr" aria-live="polite">
        {index + 1} / {count}
      </bdi>
      <button onClick={() => step(1)} aria-label={t("next")}>
        <ChevronRight size={18} />
      </button>
    </div>
  );
  return (
    <div className="screens" data-desktop={desktop}>
      <Dialog>
        <DialogTrigger asChild>
          <button
            type="button"
            className="screen"
            aria-label={t("enlarge", { title })}
          >
            <img key={image} src={image} alt={title} loading="lazy" />
            <span>
              <Maximize2 size={18} />
            </span>
          </button>
        </DialogTrigger>
        <DialogContent className="image-dialog" aria-describedby={undefined}>
          <DialogTitle>{title}</DialogTitle>
          <div className="image-full" data-desktop={desktop}>
            <img src={image} alt={title} />
          </div>
          {pager}
        </DialogContent>
      </Dialog>
      {pager}
    </div>
  );
}

export function Features({ play }: { play: (chapter: string) => void }) {
  const { t, i18n } = useTranslation("features");
  const [activeMainTab, setActiveMainTab] = useState<MainTabId>("admin");
  const [index, setIndex] = useState(0);
  const currentMainTab: MainTab = useMemo(
    () => mainTabs.find((tab) => tab.id === activeMainTab) ?? mainTabs[0],
    [activeMainTab, mainTabs],
  );

  const module = currentMainTab.modules[index];
  const chapter = module.chapter;
  const root = activeMainTab + ".";
  const feature = {
    title: t(root + module.id + ".title"),
    description: t(root + module.id + ".description"),
  };
  return (
    <section className="wrap page-section explorer" id="features">
      <div className="section-intro">
        <div className="section-label">{t("kicker")}</div>
        <h2>
          {t("title")} <em>{t("accent")}</em>
        </h2>
      </div>
      <Tabs
        value={activeMainTab}
        dir={i18n.dir()}
        data-role={activeMainTab}
        onValueChange={(id) => {
          const role = mainTabs.find((tab) => tab.id === id);
          if (role) {
            setActiveMainTab(role.id);
            setIndex(0);
          }
        }}
      >
        <TabsList className="role-tabs" aria-label={t("kicker")}>
          {mainTabs.map(({ id, Icon }) => (
            <TabsTrigger
              value={id}
              key={id}
              className="role-tab"
              data-role={id}
            >
              <Icon size={20} />
              {t(id + ".name")}
            </TabsTrigger>
          ))}
        </TabsList>
        <TabsContent
          value={activeMainTab}
          className="modules"
          key={activeMainTab}
        >
          <div className="module-list">
            {currentMainTab.modules.map(({ id }, i) => (
              <button
                key={id}
                onClick={() => setIndex(i)}
                aria-pressed={i === index}
                aria-controls="module-preview"
              >
                <span dir="ltr">{String(i + 1).padStart(2, "0")}</span>
                {t(root + id + ".title")}
                <ChevronRight size={17} />
              </button>
            ))}
          </div>
          <div className="module-preview" id="module-preview">
            <div className="module-copy">
              <div aria-live="polite">
                <h3>{feature.title}</h3>
                <p>
                  {feature.description.split("\n").map((line, lineIndex) => (
                    <React.Fragment key={lineIndex}>
                      {line}
                      {lineIndex <
                        feature.description.split("\n").length - 1 && <br />}
                    </React.Fragment>
                  ))}
                </p>
              </div>
              {chapter && (
                <a
                  href="#home"
                  className="scene-link"
                  onClick={() => play(chapter)}
                >
                  <Play size={13} fill="currentColor" />
                  {t("watch")}
                </a>
              )}
            </div>
            <Screens
              key={module.id}
              module={module}
              title={feature.title}
              desktop={activeMainTab === "admin"}
            />
          </div>
        </TabsContent>
      </Tabs>
    </section>
  );
}
