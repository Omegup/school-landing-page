import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowRight, Mail, MailCheck } from "lucide-react";
import { useTranslation } from "react-i18next";
import { z } from "zod";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "./ui/dialog";
import { Input } from "./ui/input";
import { DEMO_PORTAL_BASE } from "../config/demo";
import { emailSchema } from "../lib/utils";

const demoResponse = z.object({
  error: z.string().optional().nullable(),
  success: z.boolean().optional(),
  ok: z.boolean().optional(),
});
function errorKey(code: string | null | undefined, status: number) {
  switch (code) {
    case "email_has_active_demo":
    case "this email already has a demo":
    case "active_demo":
      return "active_demo";
    case "invalid_email":
    case "email_not_allowed":
    case "domain_banned":
    case "email_banned":
      return code;
    default:
      return status === 429 ? "rate" : "generic";
  }
}

type Props = { onOpenChange: (open: boolean) => void };
export default function DemoDialog({ onOpenChange }: Props) {
  const { i18n, t } = useTranslation("hero");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<ReturnType<typeof errorKey>>();
  const [sent, setSent] = useState("");
  const request = useRef<AbortController>();
  const trigger = useRef<HTMLElement>();
  useEffect(
    () => () => {
      request.current?.abort();
      request.current = undefined;
    },
    [],
  );
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (request.current) return;
    const input = new FormData(event.currentTarget).get("email");
    const result = emailSchema.safeParse(input);
    if (!result.success) {
      setError("invalid_email");
      return;
    }
    const email = result.data;
    const controller = new AbortController();
    request.current = controller;
    const timeout = window.setTimeout(() => controller.abort(), 20000);
    setError(undefined);
    setBusy(true);
    try {
      const response = await fetch(DEMO_PORTAL_BASE + "/api/requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, lang: i18n.resolvedLanguage ?? "fr" }),
        signal: controller.signal,
      });
      const parsed = demoResponse.safeParse(
        response.status === 204 ? {} : await response.json().catch(() => null),
      );
      if (request.current !== controller) return;
      const data = parsed.data;
      if (
        !response.ok ||
        !data ||
        data.error ||
        data.ok === false ||
        data.success === false
      ) {
        setError(errorKey(data?.error, response.status));
        return;
      }
      setSent(email);
    } catch {
      if (request.current === controller) setError("generic");
    } finally {
      clearTimeout(timeout);
      if (request.current === controller) {
        request.current = undefined;
        setBusy(false);
      }
    }
  }
  return (
    <Dialog open onOpenChange={onOpenChange}>
      <DialogContent
        className="demo-modal"
        onOpenAutoFocus={() => {
          if (document.activeElement instanceof HTMLElement)
            trigger.current = document.activeElement;
        }}
        onCloseAutoFocus={(event) => {
          event.preventDefault();
          trigger.current?.focus({ preventScroll: true });
        }}
      >
        <div className="demo-icon" data-success={Boolean(sent)}>
          {sent ? <MailCheck size={28} /> : <Mail size={28} />}
        </div>
        <DialogTitle aria-live="polite">
          {t(sent ? "demoSent" : "demoTitle")}
        </DialogTitle>
        <DialogDescription>
          {sent ? (
            <>
              {t("demoInbox")} <bdi dir="ltr">{sent}</bdi>
              <br />
              {t("demoJunk")}
            </>
          ) : (
            t("demoLead")
          )}
        </DialogDescription>
        {sent ? (
          <button
            type="button"
            autoFocus
            className="site-button"
            onClick={() => onOpenChange(false)}
          >
            {t("demoClose")}
          </button>
        ) : (
          <form noValidate onSubmit={submit} aria-busy={busy}>
            <label htmlFor="demo-email">{t("demoEmailLabel")}</label>
            <Input
              id="demo-email"
              dir="ltr"
              type="email"
              autoComplete="email"
              name="email"
              required
              readOnly={busy}
              placeholder={t("demoEmailPlaceholder")}
              onChange={() => setError(undefined)}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? "demo-issue" : undefined}
            />
            {error && (
              <p role="alert" id="demo-issue">
                {t("demoError." + error)}
              </p>
            )}
            <button type="submit" className="site-button" aria-disabled={busy}>
              {t(busy ? "demoSending" : "demoSend")}
              <ArrowRight size={18} />
            </button>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
