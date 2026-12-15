"use client";

import { useActionState } from "react";
import { CircleCheck, TriangleAlert } from "lucide-react";
import { submitContact, type ContactState } from "@/app/(public)/kontak/actions";

const initial: ContactState = { status: "idle" };

const field =
  "mt-2 w-full rounded-xl border border-line bg-white px-4 py-3 text-base outline-none transition-colors focus:border-[var(--sch-brand)] aria-[invalid=true]:border-red-600";

function Field({
  name,
  label,
  error,
  children,
}: {
  name: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={name} className="text-sm font-semibold">
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${name}-error`} className="mt-1.5 text-sm text-red-700">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function ContactForm() {
  const [state, action, pending] = useActionState(submitContact, initial);
  const v = state.values ?? {};
  const e = state.errors ?? {};
  const aria = (n: keyof typeof e) => ({
    "aria-invalid": e[n] ? true : undefined,
    "aria-describedby": e[n] ? `${n}-error` : undefined,
  });

  return (
    <form action={action} noValidate className="space-y-5 rounded-3xl border border-line bg-white p-6 sm:p-8">
      {state.status === "success" ? (
        <p role="status" className="flex items-start gap-3 rounded-xl bg-green-50 p-4 text-green-900">
          <CircleCheck className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          {state.message}
        </p>
      ) : null}
      {state.status === "error" && state.message ? (
        <p role="alert" className="flex items-start gap-3 rounded-xl bg-red-50 p-4 text-red-900">
          <TriangleAlert className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          {state.message}
        </p>
      ) : null}

      <div className="grid gap-5 sm:grid-cols-2">
        <Field name="name" label="Nama lengkap" error={e.name}>
          <input id="name" name="name" type="text" autoComplete="name" required maxLength={100} defaultValue={v.name} className={field} {...aria("name")} />
        </Field>
        <Field name="email" label="Surel" error={e.email}>
          <input id="email" name="email" type="email" autoComplete="email" required maxLength={254} defaultValue={v.email} className={field} {...aria("email")} />
        </Field>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field name="phone" label="Telepon (opsional)" error={e.phone}>
          <input id="phone" name="phone" type="tel" autoComplete="tel" maxLength={20} defaultValue={v.phone} className={field} {...aria("phone")} />
        </Field>
        <Field name="subject" label="Subjek" error={e.subject}>
          <input id="subject" name="subject" type="text" required maxLength={150} defaultValue={v.subject} className={field} {...aria("subject")} />
        </Field>
      </div>
      <Field name="message" label="Pesan" error={e.message}>
        <textarea id="message" name="message" required rows={6} maxLength={3000} defaultValue={v.message} className={field} {...aria("message")} />
      </Field>

      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="company">Jangan diisi</label>
        <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <button type="submit" disabled={pending} className="btn btn-primary w-full disabled:opacity-60 sm:w-auto">
        {pending ? "Mengirim…" : "Kirim pesan"}
      </button>
    </form>
  );
}