import { Menu, X } from "lucide-react";
import { useTranslation } from "react-i18next";

export function HamburgerMenu({
  open,
  toggle,
}: {
  open: boolean;
  toggle: () => void;
}) {
  const { t } = useTranslation();
  return (
    <button
      type="button"
      className="site-toggle"
      aria-controls="site-navigation"
      aria-expanded={open}
      aria-label={t(open ? "nav.close" : "nav.open")}
      onClick={toggle}
    >
      {open ? <X /> : <Menu />}
    </button>
  );
}
