"use client";

import type { ReactNode } from "react";
import { AlertCircle, AlertTriangle, Loader2 } from "lucide-react";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";

interface ConfirmDeleteDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  subtitle?: string;
  description: ReactNode;
  confirmLabel?: string;
  loadingLabel?: string;
  cancelLabel?: string;
  loading?: boolean;
  error?: string | null;
  onConfirm: () => void | Promise<void>;
}

export function ConfirmDeleteDialog({
  open,
  onOpenChange,
  title,
  subtitle = "Cette action est irréversible.",
  description,
  confirmLabel = "Supprimer définitivement",
  loadingLabel = "Suppression…",
  cancelLabel = "Annuler",
  loading = false,
  error = null,
  onConfirm,
}: ConfirmDeleteDialogProps) {
  return (
    <AlertDialog
      open={open}
      onOpenChange={(next) => {
        if (!next && !loading) {
          onOpenChange(false);
        }
      }}
    >
      <AlertDialogContent className="sm:max-w-md rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-2xl gap-4">
        <AlertDialogHeader className="text-left sm:text-left">
          <div className="flex items-start gap-3">
            <div className="size-10 rounded-xl bg-red-50 border border-red-200 dark:bg-red-500/15 dark:border-red-500/25 flex items-center justify-center text-red-600 dark:text-red-400 shrink-0">
              <AlertTriangle className="size-5" aria-hidden />
            </div>
            <div className="min-w-0">
              <AlertDialogTitle className="text-base font-bold text-slate-900 dark:text-white leading-snug">
                {title}
              </AlertDialogTitle>
              <AlertDialogDescription className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {subtitle}
              </AlertDialogDescription>
            </div>
          </div>
        </AlertDialogHeader>

        <div className="text-sm text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/60 p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 leading-relaxed">
          {description}
        </div>

        {error && (
          <div
            role="alert"
            className="flex items-start gap-2 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 dark:bg-red-500/10 dark:border-red-500/25 dark:text-red-300 text-xs font-medium"
          >
            <AlertCircle className="size-4 shrink-0 mt-0.5" aria-hidden />
            <span>{error}</span>
          </div>
        )}

        <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2.5 pt-2 border-t border-slate-100 dark:border-slate-800">
          <Button
            type="button"
            variant="outline"
            disabled={loading}
            onClick={() => onOpenChange(false)}
            className="cursor-pointer text-xs rounded-xl"
          >
            {cancelLabel}
          </Button>
          <Button
            type="button"
            disabled={loading}
            onClick={onConfirm}
            className="bg-red-600 hover:bg-red-700 text-white cursor-pointer text-xs font-semibold rounded-xl flex items-center justify-center gap-1.5"
          >
            {loading && <Loader2 className="size-3.5 animate-spin" aria-hidden />}
            <span>{loading ? loadingLabel : confirmLabel}</span>
          </Button>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  );
}
