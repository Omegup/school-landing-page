import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Bell,
  CalendarClock,
  GraduationCap,
  NotebookPen,
  Pause,
  Play,
  Star,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { z } from "zod";

const previewMessage = z.object({
  type: z.literal("tour:preview"),
  name: z.string(),
  group: z.string(),
  absent: z.boolean(),
  assignment: z.string(),
  mark: z.string(),
  highMark: z.boolean(),
  start: z.string(),
  notified: z.boolean(),
});
export type TourPreview = z.infer<typeof previewMessage>;

interface HeroProps {
  preview?: TourPreview;
  onPreview: (preview: TourPreview) => void;
  scene?: { chapter: string };
  play: (chapter: string) => void;
  home: () => void;
  requestDemo: () => void;
  covered: boolean;
}

export function Hero({
  scene,
  play,
  home,
  requestDemo,
  covered,
  preview,
  onPreview,
}: HeroProps) {
  const { t, i18n } = useTranslation("hero");
  const frame = useRef<HTMLIFrameElement>(null);
  const ready = preview !== undefined;
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(
    () => matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const showing = Boolean(ready && scene);
  const active = visible && !covered;

  // Keep one player mounted: language changes, scrolling and the email dialog
  // must not reset a paused scene or the visitor's changes.
  useLayoutEffect(() => {
    function receive({ source, origin, data }: MessageEvent<unknown>) {
      if (source !== frame.current?.contentWindow || origin !== location.origin)
        return;
      if (typeof data !== "string") {
        const message = previewMessage.safeParse(data);
        if (message.success) onPreview(message.data);
        return;
      }
      if (data === "tour:demo") requestDemo();
      if (data === "tour:home" || data === "tour:ended") {
        // Otherwise the cover's countdown would start the film again.
        setPaused(true);
        home();
      }
    }
    window.addEventListener("message", receive);
    return () => window.removeEventListener("message", receive);
  }, [home, requestDemo, onPreview]);

  useEffect(() => {
    const player = frame.current;
    if (!player) return;
    let inside = false;
    const sync = () => setVisible(inside && !document.hidden);
    const observer = new IntersectionObserver(
      ([entry]) => {
        inside = entry.intersectionRatio >= 0.25;
        sync();
      },
      { threshold: 0.25 },
    );
    observer.observe(player);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);
  useEffect(() => {
    if (ready)
      frame.current?.contentWindow?.postMessage(
        "tour:lang:" + i18n.resolvedLanguage,
        location.origin,
      );
  }, [ready, i18n.resolvedLanguage]);
  useEffect(() => {
    if (ready && scene)
      frame.current?.contentWindow?.postMessage(
        "tour:play:" + scene.chapter,
        location.origin,
      );
  }, [ready, scene]);
  useEffect(() => {
    if (ready)
      frame.current?.contentWindow?.postMessage(
        active && showing ? "tour:show" : "tour:hide",
        location.origin,
      );
  }, [ready, active, showing]);

  const start = () => play("inscriptions");
  return (
    <section
      className="hero"
      id="home"
      aria-label={t("visit")}
      data-playing={showing}
    >
      {showing && (
        <h1 className="sr-only">
          {t("line1")} {t("line2")} {t("accent")}
        </h1>
      )}
      <iframe
        ref={frame}
        title={t("visit")}
        src="/tour/index.html?embed"
        aria-hidden={!showing}
        tabIndex={showing ? 0 : -1}
      />
      {!showing && (
        <div className="cover" data-running={active && ready && !paused}>
          <div className="cover-copy">
            <div className="kicker">
              <GraduationCap size={21} />
              {t("category")}
            </div>
            <h1>
              {t("line1")}
              <br />
              {t("line2")}
              <br />
              <span>
                {t("accent")}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 374 20"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M3 15Q150 -4 371 8C259 5 170 11 102 17"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </h1>
            <p>{t("description")}</p>
            <div className="cover-actions">
              <button className="site-button" onClick={requestDemo}>
                {t("try")}
                <ArrowRight size={19} />
              </button>
              <button className="watch" onClick={start} disabled={!ready}>
                <span>
                  <Play size={15} fill="currentColor" />
                </span>
                {t("watch")}
              </button>
            </div>
          </div>
          <div className="cover-art">
            <img
              width="700"
              height="560"
              src={
                i18n.dir() === "rtl" ? "/classroom.svg#rtl" : "/classroom.svg"
              }
              alt=""
              draggable={false}
            />
            {preview && (
              <>
                <button
                  type="button"
                  className="badge badge-mark"
                  onClick={() => play("notes")}
                >
                  <span className="badge-icon">
                    {preview.highMark ? (
                      <Star fill="currentColor" />
                    ) : (
                      <NotebookPen />
                    )}
                  </span>
                  <span>
                    {t("subject")}
                    <strong dir="ltr">
                      {preview.mark} <small>/ 20</small>
                    </strong>
                  </span>
                </button>
                <button
                  type="button"
                  className="badge badge-news"
                  onClick={() => play("horaire")}
                >
                  <span className="badge-icon">
                    {preview.notified ? (
                      <Bell fill="currentColor" />
                    ) : (
                      <CalendarClock />
                    )}
                  </span>
                  <span>
                    <strong>{t("newTime")}</strong>
                    {t("english")} <bdi dir="ltr">{preview.start}</bdi>
                  </span>
                </button>
              </>
            )}
          </div>
          <button
            type="button"
            className="cover-pause"
            onClick={() => setPaused(!paused)}
            aria-label={t(paused ? "resume" : "pause")}
            title={t(paused ? "resume" : "pause")}
          >
            <svg viewBox="0 0 40 40" aria-hidden="true">
              <circle
                cx="20"
                cy="20"
                r="18"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                pathLength="100"
                strokeDasharray="100"
                onAnimationEnd={start}
              />
            </svg>
            {paused ? (
              <Play size={13} fill="currentColor" />
            ) : (
              <Pause size={13} fill="currentColor" />
            )}
          </button>
        </div>
      )}
    </section>
  );
}
