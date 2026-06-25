"use client";

import { useState } from "react";
import { CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

interface FormData {
  name: string;
  contact: string;
  message: string;
}

interface FormErrors {
  name?: string;
  contact?: string;
  message?: string;
}

interface ContactFormProps {
  dark?: boolean;
}

export function ContactForm({ dark = false }: ContactFormProps) {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    contact: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  function validate(): FormErrors {
    const next: FormErrors = {};
    if (!formData.name.trim()) next.name = "Bitte gib deinen Namen ein.";
    if (!formData.contact.trim())
      next.contact = "Bitte gib eine Telefonnummer oder E-Mail ein.";
    if (!formData.message.trim()) next.message = "Bitte schreib eine Nachricht.";
    return next;
  }

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      setSubmitted(true);
    }
  }

  const fieldClass = cn(
    "w-full border px-4 py-3 transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20",
    dark
      ? "card-on-dark text-on-dark placeholder:text-cream/40"
      : "card text-foreground placeholder:text-muted/60",
  );

  const labelClass = cn(
    "mb-2 block text-sm font-semibold uppercase tracking-wide",
    dark ? "text-cream" : "text-foreground",
  );

  if (submitted) {
    return (
      <div
        className={cn(
          "flex flex-col items-center border p-10 text-center",
          dark ? "card-on-dark text-on-dark" : "card",
        )}
      >
        <CheckCircle className="mb-4 h-12 w-12 text-accent" />
        <h3 className="font-heading mb-2 text-xl uppercase">Nachricht gesendet</h3>
        <p className={dark ? "text-cream/80" : "text-muted"}>
          Vielen Dank! Wir melden uns so schnell wie möglich bei dir.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div>
        <label htmlFor="name" className={labelClass}>
          Name
        </label>
        <input
          id="name"
          type="text"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className={cn(fieldClass, errors.name && "border-red-500")}
          placeholder="Dein Name"
        />
        {errors.name && (
          <p className="mt-1.5 text-sm text-red-400">{errors.name}</p>
        )}
      </div>

      <div>
        <label htmlFor="contact" className={labelClass}>
          Telefonnummer oder E-Mail
        </label>
        <input
          id="contact"
          type="text"
          value={formData.contact}
          onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
          className={cn(fieldClass, errors.contact && "border-red-500")}
          placeholder="+49 ... oder name@email.de"
        />
        {errors.contact && (
          <p className="mt-1.5 text-sm text-red-400">{errors.contact}</p>
        )}
      </div>

      <div>
        <label htmlFor="message" className={labelClass}>
          Nachricht
        </label>
        <textarea
          id="message"
          rows={4}
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          className={cn(
            fieldClass,
            "resize-none",
            errors.message && "border-red-500",
          )}
          placeholder="Deine Nachricht..."
        />
        {errors.message && (
          <p className="mt-1.5 text-sm text-red-400">{errors.message}</p>
        )}
      </div>

      <Button type="submit" size="lg" className="w-full sm:w-auto">
        Nachricht senden
      </Button>
    </form>
  );
}
