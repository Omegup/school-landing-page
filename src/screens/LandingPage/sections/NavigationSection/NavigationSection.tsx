import { Blocks, Languages, MonitorSmartphone, UsersRound } from "lucide-react";
import { useTranslation } from "react-i18next";
import { mainTabs } from "../../../../lib/schoolUp-data";

const highlights = [
  { id: "spaces", Icon: UsersRound, count: mainTabs.length },
  {
    id: "modules",
    Icon: Blocks,
    count: mainTabs.reduce((n, tab) => n + tab.modules.length, 0),
  },
  { id: "devices", Icon: MonitorSmartphone },
  { id: "languages", Icon: Languages },
];

export function Highlights() {
  const { t } = useTranslation();
  return (
    <dl className="wrap highlights">
      {highlights.map(({ id, Icon, count }) => (
        <div key={id}>
          <dt>
            <span>
              <Icon size={24} strokeWidth={1.9} />
            </span>
            {t("facts." + id + ".title", { count })}
          </dt>
          <dd>{t("facts." + id + ".detail")}</dd>
        </div>
      ))}
    </dl>
  );
}
