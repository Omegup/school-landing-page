import { useTranslation } from "react-i18next";
import { ArrowUp, Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "../../../../components/ContactForm";
import { navigationItems } from "../../../../config/navigation";
import { Brand } from "../GroupSubsection/GroupSubsection";

export function Footer({ home }: { home: () => void }) {
  const { t } = useTranslation();
  const { t: contact } = useTranslation("contact");
  const email = contact("footer.contact.email");
  const phone = contact("footer.contact.phone");
  return (
    <>
      <section id="contact" className="wrap page-section contact-area">
        <div>
          <div className="section-label">{t("nav.contact")}</div>
          <h2>{contact("title")}</h2>
          <p>{t("contactLead")}</p>
          <address>
            <a href={"mailto:" + email}>
              <Mail />
              <bdi>{email}</bdi>
            </a>
            <a href={"tel:" + phone.replace(/\s/g, "")}>
              <Phone />
              <bdi dir="ltr">{phone}</bdi>
            </a>
            <a
              href="https://www.google.com/maps/place/OmegUp/@33.4966778,11.1157896,15z/data=!4m5!3m4!1s0x0:0xab85ea46c136a0b8!8m2!3d33.4966778!4d11.1157896?hl=en"
              rel="noopener noreferrer"
              target="_blank"
            >
              <MapPin />
              {contact("footer.contact.address")}
            </a>
          </address>
        </div>
        <ContactForm />
      </section>
      <footer className="site-footer">
        <div className="wrap">
          <Brand home={home} />
          <nav aria-label={t("nav.footer")}>
            {navigationItems.map(({ id, labelKey }) => (
              <a key={id} href={"#" + id}>
                {t(labelKey)}
              </a>
            ))}
          </nav>
          <a
            href="#home"
            className="back"
            onClick={home}
            aria-label={t("nav.top")}
          >
            <ArrowUp />
          </a>
          <p>
            © {new Date().getFullYear()} {t("brand")}{" "}
            <span>
              {contact("footer.poweredBy")}{" "}
              <a
                href="https://omegup.net"
                target="_blank"
                rel="noopener noreferrer"
              >
                {t("omegup")}
              </a>
            </span>
          </p>
        </div>
      </footer>
    </>
  );
}
