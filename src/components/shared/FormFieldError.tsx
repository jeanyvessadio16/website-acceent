"use client";

import { AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { countFieldErrors, type FieldErrors } from "@/lib/core/form-errors";

export function fieldControlClass(hasError: boolean, extra?: string): string {
  return cn(
    "rounded-xl text-slate-900 dark:text-white transition-all duration-150",
    hasError
      ? "border-red-400 dark:border-red-500/80 bg-red-50/40 dark:bg-red-500/5 focus-visible:border-red-500 focus-visible:ring-2 focus-visible:ring-red-500/20"
      : "bg-white dark:bg-slate-800/90 border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 focus-visible:border-[#836182] focus-visible:ring-2 focus-visible:ring-[#836182]/20",
    extra
  );
}

export function fieldSelectClass(hasError: boolean, extra?: string): string {
  return cn(
    "w-full h-10 rounded-xl border px-3 text-xs sm:text-sm font-medium text-slate-900 dark:text-white outline-none transition-all duration-150",
    hasError
      ? "border-red-400 dark:border-red-500/80 bg-red-50/40 dark:bg-red-500/5 focus:border-red-500 focus:ring-2 focus:ring-red-500/20"
      : "bg-white dark:bg-slate-800/90 border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600 focus:border-[#836182] focus:ring-2 focus:ring-[#836182]/20",
    extra
  );
}

export function FormFieldError({
  id,
  message,
  variant = "default",
  className,
}: {
  id?: string;
  message?: string;
  variant?: "default" | "dark";
  className?: string;
}) {
  if (!message) return null;

  return (
    <p
      id={id}
      role="alert"
      className={cn(
        "flex items-start gap-1.5 text-[11.5px] font-medium leading-snug mt-1 animate-in fade-in slide-in-from-top-0.5 duration-150",
        variant === "dark"
          ? "text-red-300"
          : "text-red-600 dark:text-red-400",
        className
      )}
    >
      <AlertCircle className="size-3.5 shrink-0 mt-0.5" aria-hidden />
      <span>{message}</span>
    </p>
  );
}

export function FormValidationSummary({
  fieldErrors,
  serverError,
  className,
}: {
  fieldErrors: FieldErrors;
  serverError?: string | null;
  className?: string;
}) {
  const count = countFieldErrors(fieldErrors);
  const globalMessage = serverError || fieldErrors._form;

  if (!globalMessage && count === 0) {
    return null;
  }

  const text = globalMessage
    ? count > 0
      ? `${globalMessage} (${count} ${count > 1 ? "champs à corriger" : "champ à corriger"})`
      : globalMessage
    : count === 1
    ? "1 champ nécessite votre attention ci-dessous."
    : `${count} champs nécessitent votre attention ci-dessous.`;

  return (
    <div
      role="alert"
      className={cn(
        "flex items-start gap-2.5 p-3.5 rounded-xl border border-red-200 bg-red-50 text-red-800 dark:bg-red-500/10 dark:border-red-500/25 dark:text-red-300 text-xs font-medium animate-in fade-in slide-in-from-top-1 duration-150",
        className
      )}
    >
      <AlertCircle className="size-4 shrink-0 mt-0.5" aria-hidden />
      <span>{text}</span>
    </div>
  );
}

export function FormCharCounter({
  value,
  min,
  max,
  className,
}: {
  value: string;
  min?: number;
  max?: number;
  className?: string;
}) {
  const len = value.trim().length;
  const tooShort = min !== undefined && len > 0 && len < min;
  const tooLong = max !== undefined && len > max;
  const valid =
    len > 0 && (min === undefined || len >= min) && (max === undefined || len <= max);

  return (
    <span
      className={cn(
        "text-[11px] font-medium tabular-nums transition-colors",
        tooLong
          ? "text-red-600 dark:text-red-400"
          : tooShort
          ? "text-amber-600 dark:text-amber-400"
          : valid
          ? "text-emerald-600 dark:text-emerald-400"
          : "text-slate-400 dark:text-slate-500",
        className
      )}
    >
      {len}
      {min !== undefined && len < min ? ` / ${min} min` : max !== undefined ? ` / ${max}` : " car."}
    </span>
  );
}

export function focusFirstInvalidField(form: HTMLFormElement | null) {
  if (!form || typeof window === "undefined") return;
  window.requestAnimationFrame(() => {
    const firstInvalid = form.querySelector<HTMLElement>("[aria-invalid='true']");
    if (!firstInvalid) return;
    firstInvalid.scrollIntoView({ behavior: "smooth", block: "center" });
    firstInvalid.focus({ preventScroll: true });
  });
}
