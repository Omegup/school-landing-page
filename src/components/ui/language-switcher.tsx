import { ChevronDown, Globe2 } from "lucide-react";
import { useTranslation } from "react-i18next";

export function LanguageSwitcher() {
  const { i18n, t } = useTranslation();
  const language = i18n.resolvedLanguage ?? "fr";
  return (
    <label className="site-language">
      <Globe2 size={18} />
      <span aria-hidden>{language.toUpperCase()}</span>
      <ChevronDown size={14} />
      <select
        aria-label={t("nav.language")}
        value={language}
        onChange={(event) => {
          const lang = event.target.value;
          const url = new URL(location.href);
          url.searchParams.set("lang", lang);
          history.replaceState(history.state, "", url);
          void i18n.changeLanguage(lang);
        }}
      >
        {["fr", "en", "ar"].map((code) => (
          <option lang={code} key={code} value={code}>
            {t("languages." + code)}
          </option>
        ))}
      </select>
    </label>
  );
}
