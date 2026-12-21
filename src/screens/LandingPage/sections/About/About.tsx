import { useTranslation } from "react-i18next";
import { Play, Plus } from "lucide-react";

export function About({ play }: { play: (chapter: string) => void }) {
  const { t } = useTranslation();
  return (
    <section id="about" className="wrap page-section about">
      <div>
        <div className="section-label">{t("about.kicker")}</div>
        <h2>{t("about.title")}</h2>
        <p>{t("about.body")}</p>
      </div>
      <div className="answers">
        {["audience", "setup", "mobile", "assistant"].map((key, i) => (
          <details key={key} name="about" open={i === 0}>
            <summary>
              {t("about." + key + ".question")}
              <Plus size={20} />
            </summary>
            <p>
              {t("about." + key + ".answer")}
              {key === "assistant" && (
                <a
                  className="text-link"
                  href="#home"
                  onClick={() => play("assistant")}
                >
                  <Play size={14} fill="currentColor" />
                  {t("features:watch")}
                </a>
              )}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
