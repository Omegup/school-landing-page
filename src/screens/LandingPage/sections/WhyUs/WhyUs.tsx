import { useTranslation } from "react-i18next";
import { CalendarClock, CheckCheck, NotebookPen, Play } from "lucide-react";

import type { TourPreview } from "../HeroSection/HeroSection";

const moments = [
  { chapter: "presences", Icon: CheckCheck, time: "08:07" },
  { chapter: "horaire", Icon: CalendarClock, time: "08:45" },
  { chapter: "devoirs", Icon: NotebookPen, time: "16:10" },
];

export function SchoolDay({
  play,
  preview,
}: {
  play: (chapter: string) => void;
  preview?: TourPreview;
}) {
  const { t } = useTranslation();
  return (
    <section id="why" className="school-day">
      <div className="wrap">
        <div className="day-copy">
          <div className="section-label">{t("day.kicker")}</div>
          <h2>
            {t("day.title")} <em>{t("day.accent")}</em>
          </h2>
          <p>{t("day.body")}</p>
          <a
            href="#home"
            className="site-button"
            onClick={() => play("presences")}
          >
            <Play fill="currentColor" size={15} />
            {t("day.action")}
          </a>
        </div>
        <div className="updates">
          {moments.map(({ time, Icon, chapter }) => (
            <a
              key={chapter}
              href="#home"
              className="update"
              hidden={chapter === "horaire" && preview?.notified === false}
              onClick={() => play(chapter)}
            >
              <span className="event-icon">
                <Icon size={22} />
              </span>
              <span className="event-copy">
                <span className="event-heading">
                  <strong>
                    {t(
                      chapter === "presences" && preview?.absent
                        ? "day.presences.absent"
                        : "day." + chapter + ".title",
                    )}
                  </strong>
                  <time dateTime={time}>
                    <bdi dir="ltr">{time}</bdi>
                  </time>
                </span>
                {preview && t("day." + chapter + ".message", preview)}
              </span>
              <Play size={14} fill="currentColor" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
