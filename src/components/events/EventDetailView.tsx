"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Calendar,
  CalendarDays,
  Check,
  CheckCircle2,
  AlertCircle,
  Download,
  ExternalLink,
  Loader2,
  MapPin,
  Maximize2,
  Share2,
  Ticket,
  Users,
  Video,
  X,
  XCircle,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { PROGRAM_POLES, isSafeUrl, type ProgramPoleKey } from "@/lib/constants/platform";
import {
  getEffectiveParticipantsCount,
  getEventDetailPath,
} from "@/lib/core/events";
import { registerForEventAction, unregisterFromEventAction } from "@/actions/event";
import { FadeIn } from "@/components/shared/Animations";
import { ConfirmDeleteDialog } from "@/components/shared/ConfirmDeleteDialog";
import { Button } from "@/components/ui/button";

export interface EventDetailItem {
  id: string;
  title: string;
  slug: string;
  description: string;
  pole: ProgramPoleKey | null;
  location: string;
  isOnline: boolean;
  meetingUrl: string | null;
  imageUrl: string | null;
  startDateIso: string;
  startDateFormatted: string;
  endDateFormatted: string | null;
  capacity: number | null;
  isPast: boolean;
  participantsCount?: number | null;
  registrationCount: number;
  myTicketCode: string | null;
  myRegistrationId: string | null;
  organizerName: string;
}

interface EventDetailViewProps {
  event: EventDetailItem;
  isAuthenticated: boolean;
  initialIsPast: boolean;
}

const DEFAULT_EVENT_IMAGE =
  "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80";

export function EventDetailView({
  event,
  isAuthenticated,
  initialIsPast,
}: EventDetailViewProps) {
  const router = useRouter();
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [registerLoading, setRegisterLoading] = useState(false);
  const [cancelOpen, setCancelOpen] = useState(false);
  const [cancelLoading, setCancelLoading] = useState(false);
  const [cancelError, setCancelError] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; text: string } | null>(
    null
  );

  const poleMeta = event.pole ? PROGRAM_POLES[event.pole] : null;
  const remaining =
    event.capacity !== null ? Math.max(0, event.capacity - event.registrationCount) : null;
  const participantCount = getEffectiveParticipantsCount({
    participantsCount: event.participantsCount,
    registrationCount: event.registrationCount,
  });
  const isFull = remaining === 0;
  const safeImageSrc =
    event.imageUrl && isSafeUrl(event.imageUrl) ? event.imageUrl : DEFAULT_EVENT_IMAGE;
  const detailPath = getEventDetailPath({ id: event.id, slug: event.slug });

  const handleShare = async () => {
    if (typeof window !== "undefined" && navigator.clipboard) {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    }
  };

  const handleRegister = async () => {
    setRegisterLoading(true);
    setFeedback(null);
    const res = await registerForEventAction(event.id);
    setRegisterLoading(false);

    if (res.success) {
      setFeedback({ type: "success", text: res.message });
      router.refresh();
    } else {
      setFeedback({ type: "error", text: res.message });
    }
  };

  const handleConfirmUnregister = async () => {
    setCancelLoading(true);
    setCancelError(null);
    setFeedback(null);
    const res = await unregisterFromEventAction(event.id);
    setCancelLoading(false);

    if (res.success) {
      setCancelOpen(false);
      setFeedback({ type: "success", text: res.message });
      router.refresh();
    } else {
      setCancelError(res.message);
    }
  };

  return (
    <>
      <article className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl space-y-8">
        {/* Lien retour */}
        <FadeIn direction="up">
          <Link
            href="/evenements"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#836182] hover:text-[#6d4c6c] transition-colors bg-white px-4 py-2 rounded-full border border-slate-200 shadow-sm"
          >
            <ArrowLeft className="size-4" />
            <span>Retour à tous les événements</span>
          </Link>
        </FadeIn>

        {/* En-tête de l'événement */}
        <FadeIn direction="up" delay={0.08}>
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold text-slate-600">
              {poleMeta ? (
                <span className={`px-3 py-1 rounded-full border font-bold ${poleMeta.badge}`}>
                  {poleMeta.label}
                </span>
              ) : (
                <span className="px-3 py-1 rounded-full border border-slate-200 bg-white font-bold text-slate-800">
                  ACCEENT
                </span>
              )}

              <span
                className={`px-3 py-1 rounded-full border font-bold ${
                  initialIsPast
                    ? "bg-slate-100 text-slate-700 border-slate-200"
                    : "bg-emerald-50 text-emerald-700 border-emerald-200"
                }`}
              >
                {initialIsPast ? "Événement passé" : "À venir"}
              </span>

              {event.isOnline && (
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-cyan-50 text-cyan-800 border border-cyan-200 font-bold">
                  <Video className="size-3.5" />
                  <span>En ligne</span>
                </span>
              )}

              <span className="inline-flex items-center gap-1.5 bg-white px-3 py-1 rounded-full border border-slate-200/80 shadow-xs">
                <Calendar className="size-3.5 text-[#836182]" />
                <span>{event.startDateFormatted}</span>
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 leading-tight">
              {event.title}
            </h1>
          </div>
        </FadeIn>

        {/* Visuel principal */}
        <FadeIn direction="up" delay={0.12}>
          <div className="relative group rounded-3xl overflow-hidden bg-slate-900 shadow-2xl border border-slate-200/80">
            <div className="relative h-72 sm:h-[420px] w-full overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={safeImageSrc}
                alt={event.title}
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-slate-950/20" />

              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                className="absolute top-4 right-4 px-4 py-2 rounded-full bg-slate-900/75 hover:bg-[#836182] backdrop-blur-md text-white text-xs font-bold flex items-center gap-2 transition-all duration-200 shadow-lg hover:scale-105 cursor-pointer border border-white/20"
              >
                <Maximize2 className="size-3.5" />
                <span>Voir en plein écran</span>
              </button>

              <div className="absolute bottom-4 left-4 text-white/90 text-xs font-medium bg-slate-950/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10">
                Cliquez pour agrandir l&apos;affiche
              </div>
            </div>
          </div>
        </FadeIn>

        {/* Contenu détaillé & informations pratiques */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Description complète */}
          <FadeIn direction="up" delay={0.16} className="lg:col-span-8">
            <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-10 shadow-sm space-y-8">
              <div className="space-y-3">
                <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                  À propos de cet événement
                </h2>
                <div className="prose prose-slate max-w-none text-slate-700 leading-relaxed text-base sm:text-lg whitespace-pre-line">
                  {event.description}
                </div>
              </div>

              <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                <Link
                  href="/evenements"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#836182] text-white text-sm font-bold hover:bg-[#6d4c6c] transition-colors shadow-md w-full sm:w-auto justify-center"
                >
                  <CalendarDays className="size-4" />
                  <span>Voir d&apos;autres événements</span>
                </Link>

                <button
                  type="button"
                  onClick={handleShare}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 text-sm font-semibold transition-colors w-full sm:w-auto justify-center cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="size-4 text-emerald-600" />
                      <span className="text-emerald-700 font-bold">Lien copié !</span>
                    </>
                  ) : (
                    <>
                      <Share2 className="size-4 text-[#836182]" />
                      <span>Partager l&apos;événement</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </FadeIn>

          {/* Panneau latéral infos pratiques & inscription */}
          <FadeIn direction="up" delay={0.2} className="lg:col-span-4 lg:sticky lg:top-24">
            <aside className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm space-y-5">
              <h2 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3">
                Informations pratiques
              </h2>

              <dl className="space-y-4 text-xs sm:text-sm">
                <div className="flex items-start gap-3">
                  <div className="size-9 rounded-xl bg-[#836182]/10 border border-[#836182]/20 flex items-center justify-center text-[#836182] shrink-0">
                    <Calendar className="size-4" />
                  </div>
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      Date &amp; heure
                    </dt>
                    <dd className="font-semibold text-slate-900 mt-0.5">
                      {event.startDateFormatted}
                      {event.endDateFormatted ? ` — Fin : ${event.endDateFormatted}` : ""}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="size-9 rounded-xl bg-[#836182]/10 border border-[#836182]/20 flex items-center justify-center text-[#836182] shrink-0">
                    <MapPin className="size-4" />
                  </div>
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      Lieu &amp; format
                    </dt>
                    <dd className="font-semibold text-slate-900 mt-0.5">
                      {event.location}
                      {event.isOnline ? " (également en ligne)" : ""}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="size-9 rounded-xl bg-[#836182]/10 border border-[#836182]/20 flex items-center justify-center text-[#836182] shrink-0">
                    <Users className="size-4" />
                  </div>
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      Participation
                    </dt>
                    <dd className="font-semibold text-slate-900 mt-0.5">
                      {initialIsPast
                        ? `${participantCount} participant${participantCount > 1 ? "s" : ""}`
                        : remaining !== null
                          ? `${remaining} place${remaining > 1 ? "s" : ""} restante${
                              remaining > 1 ? "s" : ""
                            } sur ${event.capacity}`
                          : `${event.registrationCount} inscrit${
                              event.registrationCount > 1 ? "s" : ""
                            }`}
                    </dd>
                  </div>
                </div>
              </dl>

              {feedback && (
                <div
                  role={feedback.type === "error" ? "alert" : "status"}
                  className={`flex items-start gap-2.5 p-3.5 rounded-2xl border text-xs font-medium ${
                    feedback.type === "success"
                      ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                      : "bg-red-50 border-red-200 text-red-800"
                  }`}
                >
                  {feedback.type === "success" ? (
                    <CheckCircle2 className="size-4 text-emerald-600 shrink-0 mt-0.5" />
                  ) : (
                    <AlertCircle className="size-4 text-red-600 shrink-0 mt-0.5" />
                  )}
                  <span>{feedback.text}</span>
                </div>
              )}

              <div className="pt-3 border-t border-slate-100 space-y-3">
                {event.myTicketCode ? (
                  <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-3">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 block">
                        Votre billet confirmé
                      </span>
                      <span className="text-lg font-black font-mono text-slate-900">
                        {event.myTicketCode}
                      </span>
                    </div>

                    {event.myRegistrationId && (
                      <a
                        href={`/api/dashboard/tickets/${event.myRegistrationId}/pdf`}
                        download
                        className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#836182] hover:bg-[#6d4c6c] text-white text-xs font-bold transition-colors"
                      >
                        <Download className="size-3.5" />
                        <span>Télécharger mon billet PDF</span>
                      </a>
                    )}

                    {event.isOnline && event.meetingUrl && isSafeUrl(event.meetingUrl) && (
                      <a
                        href={event.meetingUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white text-xs font-bold transition-colors"
                      >
                        <span>Rejoindre la session en ligne</span>
                        <ExternalLink className="size-3.5" />
                      </a>
                    )}

                    {!initialIsPast && (
                      <button
                        type="button"
                        disabled={cancelLoading}
                        onClick={() => {
                          setCancelError(null);
                          setCancelOpen(true);
                        }}
                        className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-red-200 bg-white hover:bg-red-50 text-red-700 text-xs font-semibold transition-colors cursor-pointer"
                      >
                        <XCircle className="size-3.5" />
                        <span>Annuler mon inscription</span>
                      </button>
                    )}
                  </div>
                ) : initialIsPast ? (
                  <div className="text-center text-xs font-semibold text-slate-500 py-3 px-4 bg-slate-100 rounded-2xl">
                    Cet événement est terminé — les inscriptions sont closes.
                  </div>
                ) : isAuthenticated ? (
                  <button
                    type="button"
                    disabled={isFull || registerLoading}
                    onClick={handleRegister}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#836182] hover:bg-[#6d4c6c] disabled:bg-slate-300 text-white text-sm font-bold transition-all shadow-sm cursor-pointer disabled:cursor-not-allowed"
                  >
                    {registerLoading ? (
                      <Loader2 className="size-4 animate-spin" />
                    ) : isFull ? (
                      "Événement complet"
                    ) : (
                      <>
                        <Ticket className="size-4" />
                        <span>S&apos;inscrire en 1 clic</span>
                      </>
                    )}
                  </button>
                ) : (
                  <Button
                    asChild
                    className="w-full rounded-full bg-slate-900 hover:bg-[#836182] text-white text-xs sm:text-sm font-bold h-11"
                  >
                    <Link href={`/auth/login?callbackUrl=${encodeURIComponent(detailPath)}`}>
                      Se connecter pour s&apos;inscrire
                    </Link>
                  </Button>
                )}
              </div>
            </aside>
          </FadeIn>
        </div>
      </article>

      {/* Lightbox plein écran */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/95 backdrop-blur-md cursor-zoom-out"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ type: "spring", damping: 25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full max-h-[90vh] flex flex-col items-center justify-center rounded-3xl overflow-hidden bg-slate-900 shadow-2xl border border-white/10"
            >
              <div className="w-full flex items-center justify-between p-4 bg-slate-900/80 backdrop-blur-md border-b border-white/10 text-white">
                <h4 className="text-sm sm:text-base font-bold truncate pr-4 text-slate-100">
                  {event.title}
                </h4>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(false)}
                  aria-label="Fermer l'aperçu"
                  className="size-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors shrink-0 cursor-pointer"
                >
                  <X className="size-5" />
                </button>
              </div>
              <div className="relative w-full h-[65vh] sm:h-[78vh] bg-black flex items-center justify-center p-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={safeImageSrc}
                  alt={event.title}
                  className="max-w-full max-h-full object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <ConfirmDeleteDialog
        open={cancelOpen}
        onOpenChange={(open) => {
          if (!open) setCancelOpen(false);
        }}
        title="Annuler votre inscription"
        subtitle="Votre billet sera supprimé et votre place sera libérée."
        confirmLabel="Annuler l'inscription"
        loadingLabel="Annulation…"
        description={
          <>
            Voulez-vous vraiment annuler votre inscription à{" "}
            <strong className="text-slate-900 dark:text-white">{event.title}</strong>
            {event.myTicketCode ? ` (billet ${event.myTicketCode})` : ""} ?
          </>
        }
        loading={cancelLoading}
        error={cancelError}
        onConfirm={handleConfirmUnregister}
      />
    </>
  );
}
