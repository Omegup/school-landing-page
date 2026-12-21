import { ArrowRight } from "lucide-react";
import { useTranslation } from "react-i18next";

export function Pricing({ requestDemo }: { requestDemo: () => void }) {
  const { t } = useTranslation();
  return (
    <section id="pricing" className="wrap pricing">
      <div>
        <div className="section-label">{t("pricing.kicker")}</div>
        <h2>{t("pricing.title")}</h2>
        <p>{t("pricing.body")}</p>
      </div>
      <div>
        <a href="#contact" className="site-button">
          {t("pricing.quote")} <ArrowRight size={19} />
        </a>
        <button className="text-link" type="button" onClick={requestDemo}>
          {t("nav.demo")}
        </button>
      </div>
    </section>
  );
}
