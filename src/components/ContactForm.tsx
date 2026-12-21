import { Send } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { emailSchema } from "../lib/utils";

type Fields = { name: string; email: string; phone: string; message: string };
export function ContactForm({ onClose }: { onClose?: () => void }) {
  const { t } = useTranslation("contact");
  const [status, setStatus] = useState<"success" | "error">();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<Fields>();

  // This is the existing Netlify contact form, not the temporary demo portal.
  async function submit(values: Fields) {
    setStatus(undefined);
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 30000);
    try {
      const response = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({ "form-name": "contact", ...values }),
        signal: controller.signal,
      });
      if (!response.ok) throw new Error();
      reset();
      setStatus("success");
      onClose?.();
    } catch {
      setStatus("error");
    } finally {
      clearTimeout(timeout);
    }
  }
  function field(name: keyof Fields, validate: (value: string) => boolean) {
    return {
      ...register(name, { validate, setValueAs: (s: string) => s.trim() }),
      required: true,
      readOnly: isSubmitting,
      "aria-invalid": Boolean(errors[name]),
      "aria-describedby": errors[name] ? "invalid-" + name : undefined,
    };
  }
  function issue(name: keyof Fields) {
    return (
      errors[name] && (
        <small role="alert" id={"invalid-" + name}>
          {t("form.validation." + name)}
        </small>
      )
    );
  }
  return (
    <form
      className="contact-form"
      name="contact"
      noValidate
      onSubmit={handleSubmit(submit)}
      onChange={() => setStatus(undefined)}
      aria-busy={isSubmitting}
    >
      <label>
        {t("form.labels.fullName")}
        <Input
          autoComplete="name"
          dir="auto"
          {...field("name", (s) => s.length >= 2)}
        />
        {issue("name")}
      </label>
      <label>
        {t("form.labels.phone")}
        <Input
          type="tel"
          dir="ltr"
          autoComplete="tel"
          {...field(
            "phone",
            (s) =>
              /^\+?[\p{Nd} ()-]+$/u.test(s) &&
              /^\p{Nd}{8,15}$/u.test(s.replace(/[+ ()-]/g, "")),
          )}
        />
        {issue("phone")}
      </label>
      <label>
        {t("form.labels.email")}
        <Input
          type="email"
          dir="ltr"
          autoComplete="email"
          {...field("email", (s) => emailSchema.safeParse(s).success)}
        />
        {issue("email")}
      </label>
      <label>
        {t("form.labels.message")}
        <Textarea
          rows={4}
          dir="auto"
          maxLength={5000}
          {...field("message", (s) => s.length >= 10)}
        />
        {issue("message")}
      </label>
      <button className="site-button" disabled={isSubmitting}>
        {t(isSubmitting ? "form.submit.sending" : "form.submit.send")}{" "}
        <Send size={17} />
      </button>
      {status && (
        <p className={status} role="status">
          {t("form.messages." + status)}
        </p>
      )}
    </form>
  );
}
