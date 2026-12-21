import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { LanguageSwitcher } from "../../../../components/ui/language-switcher";
import { HamburgerMenu } from "../../../../components/ui/hamburger-menu";
import { navigationItems } from "../../../../config/navigation";

export function Brand({ home }: { home: () => void }) {
  const { t } = useTranslation();
  return (
    <a
      href="#home"
      dir="ltr"
      className="site-logo"
      onClick={home}
      aria-label={t("nav.home")}
    >
      <img src="/vector-4.svg" width="38" height="38" alt="" />
      {t("brand")}
    </a>
  );
}

export function Header({
  home,
  requestDemo,
}: {
  home: () => void;
  requestDemo: () => void;
}) {
  const { t } = useTranslation();
  const header = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    function dismiss(e: Event) {
      if (e.target instanceof Node && !header.current?.contains(e.target))
        setOpen(false);
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
    };
  }, [open]);
  return (
    <header
      className="site-header"
      ref={header}
      onKeyDown={(event) => {
        if (open && event.key === "Escape") {
          setOpen(false);
          header.current
            ?.querySelector<HTMLButtonElement>(".site-toggle")
            ?.focus();
        }
      }}
    >
      <div className="wrap">
        <Brand
          home={() => {
            setOpen(false);
            home();
          }}
        />
        <HamburgerMenu open={open} toggle={() => setOpen(!open)} />
        <nav id="site-navigation" data-open={open} aria-label={t("nav.title")}>
          {navigationItems.map(({ id, labelKey }) => (
            <a href={"#" + id} key={id} onClick={() => setOpen(false)}>
              {t(labelKey)}
            </a>
          ))}
        </nav>
        <div className="site-actions">
          <LanguageSwitcher />
          <button
            className="site-button"
            onClick={() => {
              setOpen(false);
              requestDemo();
            }}
          >
            {t("nav.demo")} <ArrowUpRight size={18} />
          </button>
        </div>
      </div>
    </header>
  );
}
