import { ChevronDown, Globe2 } from "lucide-react";
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { useTranslation } from "react-i18next";

const codes = ["fr", "en", "ar"] as const;
const short = { fr: "FR", en: "EN", ar: "ع" } as const;

export function LanguageSwitcher() {
  const { i18n, t } = useTranslation();
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const language =
    codes.find((code) => code === i18n.resolvedLanguage) ?? codes[0];
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!open) return;
    const outside = (event: PointerEvent) => {
      if (event.target instanceof Node && !root.current?.contains(event.target))
        setOpen(false);
    };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open]);

  const show = () => {
    setActive(codes.indexOf(language));
    setOpen(true);
  };
  const pick = (code: (typeof codes)[number]) => {
    const url = new URL(location.href);
    url.searchParams.set("lang", code);
    history.replaceState(history.state, "", url);
    void i18n.changeLanguage(code);
    setOpen(false);
  };
  const key = (event: KeyboardEvent) => {
    if (event.key === "Tab") return setOpen(false);
    const next: Partial<Record<string, () => void>> = {
      ArrowDown: () => (open ? setActive((active + 1) % codes.length) : show()),
      ArrowUp: () =>
        open ? setActive((active + codes.length - 1) % codes.length) : show(),
      Enter: () => (open ? pick(codes[active]) : show()),
      " ": () => (open ? pick(codes[active]) : show()),
      Escape: () => open && setOpen(false),
    };
    const run = next[event.key];
    if (!run) return;
    event.preventDefault();
    run();
  };

  return (
    <div className="site-language" ref={root}>
      <button
        type="button"
        role="combobox"
        aria-label={t("nav.language")}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={id}
        aria-activedescendant={open ? `${id}-${active}` : undefined}
        onClick={() => (open ? setOpen(false) : show())}
        onKeyDown={key}
      >
        <Globe2 size={18} />
        <span lang={language}>{short[language]}</span>
        <ChevronDown size={14} />
      </button>
      {open && (
        <ul id={id} role="listbox" aria-label={t("nav.language")}>
          {codes.map((code, index) => (
            <li
              key={code}
              id={`${id}-${index}`}
              role="option"
              lang={code}
              aria-selected={code === language}
              data-active={index === active ? "" : undefined}
              onPointerEnter={() => setActive(index)}
              onPointerDown={(event) => event.preventDefault()}
              onClick={() => pick(code)}
            >
              {t("languages." + code)}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
