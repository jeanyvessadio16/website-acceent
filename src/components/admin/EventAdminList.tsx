"use client";

import { useState } from "react";
import {
  Plus,
  Search,
  Calendar,
  MapPin,
  Users,
  PencilLine,
  Trash2,
  X,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Download,
  Globe,
  GlobeOff,
  FileSpreadsheet,
  FileText,
  ExternalLink,
} from "lucide-react";
import { PROGRAM_POLES, type ProgramPoleKey } from "@/lib/constants/platform";
import { getEventDetailPath, isEventPast } from "@/lib/core/events";
import {
  createEventAction,
  updateEventAction,
  deleteEventAction,
  togglePublishEventAction,
  toggleAttendanceAction,
} from "@/actions/event";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { ImageUploader } from "@/components/admin/ImageUploader";
import { ConfirmDeleteDialog } from "@/components/shared/ConfirmDeleteDialog";
import { createEventSchema, updateEventSchema } from "@/validation/event";
import {
  applyServerActionErrors,
  clearFieldError,
  extractZodFieldErrors,
  type FieldErrors,
} from "@/lib/core/form-errors";
import {
  FormCharCounter,
  FormFieldError,
  FormValidationSummary,
  fieldControlClass,
  fieldSelectClass,
  focusFirstInvalidField,
} from "@/components/shared/FormFieldError";

export interface EventAttendeeItem {
  id: string;
  ticketCode: string;
  name: string;
  email: string;
  phone: string | null;
  attended: boolean;
  createdAt: string;
}

export interface AdminEventItem {
  id: string;
  title: string;
  slug: string;
  description: string;
  pole: ProgramPoleKey | null;
  location: string;
  isOnline: boolean;
  meetingUrl: string | null;
  imageUrl: string | null;
  startDateInput: string;
  endDateInput: string;
  startDateIso: string;
  startDateFormatted: string;
  capacity: number | null;
  published: boolean;
  isPast: boolean;
  participantsCount: number | null;
  createdById: string;
  registrations: EventAttendeeItem[];
}

interface EventAdminListProps {
  events: AdminEventItem[];
  currentUserId: string;
  currentUserRole: string;
  initialOpenCreate?: boolean;
}

export function EventAdminList({
  events,
  currentUserId,
  currentUserRole,
  initialOpenCreate = false,
}: EventAdminListProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [isCreateOpen, setIsCreateOpen] = useState(initialOpenCreate);
  const [editingEvent, setEditingEvent] = useState<AdminEventItem | null>(null);
  const [deletingEvent, setDeletingEvent] = useState<AdminEventItem | null>(null);
  const [attendeesEvent, setAttendeesEvent] = useState<AdminEventItem | null>(null);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [pole, setPole] = useState<"" | ProgramPoleKey>("");
  const [location, setLocation] = useState("Ziguinchor (Quartier Santhiaba)");
  const [isOnline, setIsOnline] = useState(false);
  const [meetingUrl, setMeetingUrl] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [capacityStr, setCapacityStr] = useState("");
  const [published, setPublished] = useState(true);
  const [isPast, setIsPast] = useState(false);
  const [participantsCountStr, setParticipantsCountStr] = useState("");
  const [nowMs] = useState(() => Date.now());

  const [loading, setLoading] = useState(false);
  const [togglingId, setTogglingId] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const canManage = (ev: AdminEventItem) =>
    currentUserRole === "ADMIN" || ev.createdById === currentUserId;

  const filtered = events.filter((e) => {
    const q = searchTerm.toLowerCase().trim();
    return (
      !q ||
      e.title.toLowerCase().includes(q) ||
      e.location.toLowerCase().includes(q)
    );
  });

  const openCreate = () => {
    setTitle("");
    setDescription("");
    setPole("");
    setLocation("Ziguinchor (Quartier Santhiaba)");
    setIsOnline(false);
    setMeetingUrl("");
    setImageUrl("");
    setStartDate("");
    setEndDate("");
    setCapacityStr("");
    setPublished(true);
    setIsPast(false);
    setParticipantsCountStr("");
    setErrorMsg(null);
    setFieldErrors({});
    setIsCreateOpen(true);
  };

  const openEdit = (ev: AdminEventItem) => {
    setEditingEvent(ev);
    setTitle(ev.title);
    setDescription(ev.description);
    setPole(ev.pole || "");
    setLocation(ev.location);
    setIsOnline(ev.isOnline);
    setMeetingUrl(ev.meetingUrl || "");
    setImageUrl(ev.imageUrl || "");
    setStartDate(ev.startDateInput);
    setEndDate(ev.endDateInput);
    setCapacityStr(ev.capacity !== null ? String(ev.capacity) : "");
    setPublished(ev.published);
    setIsPast(ev.isPast);
    setParticipantsCountStr(
      ev.participantsCount !== null ? String(ev.participantsCount) : ""
    );
    setErrorMsg(null);
    setFieldErrors({});
  };

  const buildPayload = () => {
    const trimmedCap = capacityStr.trim();
    const parsedCap = trimmedCap === "" ? null : Number(trimmedCap);
    const trimmedParticipants = participantsCountStr.trim();
    const parsedParticipants =
      !isPast || trimmedParticipants === ""
        ? null
        : Number(trimmedParticipants);
    return {
      title,
      description,
      pole: pole || null,
      location,
      isOnline,
      meetingUrl: meetingUrl.trim() || undefined,
      imageUrl: imageUrl.trim() || undefined,
      startDate,
      endDate: endDate.trim() || undefined,
      capacity: parsedCap,
      published,
      isPast,
      participantsCount: parsedParticipants,
    };
  };

  const handleCreate = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setErrorMsg(null);
    setFieldErrors({});
    const payload = buildPayload();
    const parsed = createEventSchema.safeParse(payload);
    if (!parsed.success) {
      setFieldErrors(extractZodFieldErrors(parsed.error));
      focusFirstInvalidField(form);
      return;
    }

    setLoading(true);
    const res = await createEventAction(parsed.data);
    setLoading(false);
    if (res.success) {
      setIsCreateOpen(false);
      setFieldErrors({});
      setSuccessMsg(res.message);
      setTimeout(() => setSuccessMsg(null), 4000);
    } else {
      const mapped = applyServerActionErrors(res);
      setFieldErrors(mapped.fieldErrors);
      setErrorMsg(mapped.formError);
      if (Object.keys(mapped.fieldErrors).length > 0) {
        focusFirstInvalidField(form);
      }
    }
  };

  const handleUpdate = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!editingEvent) return;
    const form = e.currentTarget;
    setErrorMsg(null);
    setFieldErrors({});
    const payload = buildPayload();
    const parsed = updateEventSchema.safeParse(payload);
    if (!parsed.success) {
      setFieldErrors(extractZodFieldErrors(parsed.error));
      focusFirstInvalidField(form);
      return;
    }

    setLoading(true);
    const res = await updateEventAction(editingEvent.id, parsed.data);
    setLoading(false);
    if (res.success) {
      setEditingEvent(null);
      setFieldErrors({});
      setSuccessMsg(res.message);
      setTimeout(() => setSuccessMsg(null), 4000);
    } else {
      const mapped = applyServerActionErrors(res);
      setFieldErrors(mapped.fieldErrors);
      setErrorMsg(mapped.formError);
      if (Object.keys(mapped.fieldErrors).length > 0) {
        focusFirstInvalidField(form);
      }
    }
  };

  const handleTogglePublish = async (ev: AdminEventItem) => {
    setTogglingId(ev.id);
    const res = await togglePublishEventAction(ev.id);
    setTogglingId(null);
    if (res.success) {
      setSuccessMsg(res.message);
      setTimeout(() => setSuccessMsg(null), 4000);
    } else {
      setErrorMsg(res.message);
    }
  };

  const handleDelete = async () => {
    if (!deletingEvent) return;
    setLoading(true);
    setErrorMsg(null);
    const res = await deleteEventAction(deletingEvent.id);
    setLoading(false);
    if (res.success) {
      setDeletingEvent(null);
      setSuccessMsg(res.message);
      setTimeout(() => setSuccessMsg(null), 4000);
    } else {
      setErrorMsg(res.message);
    }
  };

  const handleToggleAttendance = async (regId: string) => {
    const res = await toggleAttendanceAction(regId);
    if (res.success && attendeesEvent) {
      setAttendeesEvent({
        ...attendeesEvent,
        registrations: attendeesEvent.registrations.map((r) =>
          r.id === regId ? { ...r, attended: Boolean(res.attended) } : r
        ),
      });
    }
  };

  return (
    <div className="space-y-6 max-w-6xl">
      {successMsg && (
        <div className="flex items-center gap-3 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 dark:bg-emerald-500/10 dark:border-emerald-500/20 dark:text-emerald-300 text-sm font-medium">
          <CheckCircle2 className="size-5 shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      {errorMsg && !isCreateOpen && !editingEvent && !deletingEvent && (
        <div className="flex items-center gap-3 p-4 rounded-xl bg-red-50 border border-red-200 text-red-800 dark:bg-red-500/10 dark:border-red-500/20 dark:text-red-300 text-sm font-medium">
          <AlertCircle className="size-5 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="flex-1 flex items-center gap-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-3.5 py-2.5 shadow-2xs">
          <Search className="size-4 text-slate-400 shrink-0" />
          <input
            type="search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Rechercher un événement par titre ou lieu…"
            className="bg-transparent text-slate-900 dark:text-white text-sm placeholder:text-slate-400 outline-none flex-1"
          />
        </div>

        <Button
          onClick={openCreate}
          className="bg-[#836182] hover:bg-[#6f4f6e] text-white font-semibold rounded-xl px-4 h-10 cursor-pointer flex items-center gap-2"
        >
          <Plus className="size-4" />
          <span>Créer un événement</span>
        </Button>
      </div>

      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden divide-y divide-slate-100 dark:divide-slate-800 shadow-xs">
        {filtered.length === 0 ? (
          <div className="p-10 text-center text-slate-500 dark:text-slate-400 text-sm">
            Aucun événement enregistré.
          </div>
        ) : (
          filtered.map((ev) => {
            const manageable = canManage(ev);
            return (
              <div
                key={ev.id}
                className="p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
              >
                <div className="space-y-1.5 min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-slate-900 dark:text-white font-bold text-sm sm:text-base">
                      {ev.title}
                    </h3>
                    {ev.pole && (
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${PROGRAM_POLES[ev.pole].badge}`}
                      >
                        {PROGRAM_POLES[ev.pole].label}
                      </span>
                    )}
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                        ev.published
                          ? "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-500/30"
                          : "bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-500/30"
                      }`}
                    >
                      {ev.published ? "En ligne" : "Masqué"}
                    </span>
                    {isEventPast({ isPast: ev.isPast, startDate: ev.startDateIso }, nowMs) ? (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold border bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700">
                        Passé
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold border bg-[#836182]/10 text-[#6d4c6c] border-[#836182]/25 dark:bg-[#836182]/25 dark:text-[#f4e6ea] dark:border-[#836182]/40">
                        À venir
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
                    <span className="flex items-center gap-1">
                      <Calendar className="size-3.5 text-[#836182]" />
                      {ev.startDateFormatted}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="size-3.5 text-[#836182]" />
                      {ev.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Users className="size-3.5 text-cyan-600 dark:text-cyan-400" />
                      {ev.participantsCount !== null
                        ? `${ev.participantsCount} participant${ev.participantsCount > 1 ? "s" : ""}${
                            ev.registrations.length > 0
                              ? ` (${ev.registrations.length} inscrit(s) en ligne)`
                              : ""
                          }`
                        : `${ev.registrations.length}${ev.capacity !== null ? ` / ${ev.capacity}` : ""} inscrit(s)`}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  {ev.published && (
                    <a
                      href={getEventDetailPath(ev)}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Voir la page publique"
                      className="inline-flex items-center gap-1 h-8 px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-[#836182] dark:text-[#d8b4d7] hover:bg-[#836182]/10"
                    >
                      <ExternalLink className="size-3.5" />
                      <span className="hidden xl:inline">Voir</span>
                    </a>
                  )}
                  {manageable ? (
                    <>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => setAttendeesEvent(ev)}
                        className="text-xs cursor-pointer flex items-center gap-1.5"
                      >
                        <Users className="size-3.5 text-cyan-600 dark:text-cyan-400" />
                        <span>Inscrits ({ev.registrations.length})</span>
                      </Button>

                      <a
                        href={`/api/admin/export/excel?type=event&eventId=${ev.id}`}
                        download
                        title="Exporter la liste des inscrits au format Excel (.xlsx)"
                        className="inline-flex items-center gap-1 h-8 px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-emerald-700 dark:text-emerald-300 hover:bg-emerald-50 dark:hover:bg-emerald-500/10"
                      >
                        <FileSpreadsheet className="size-3.5" />
                        <span className="hidden xl:inline">Excel</span>
                      </a>

                      <a
                        href={`/api/admin/export/pdf?type=event&eventId=${ev.id}`}
                        download
                        title="Télécharger la feuille d'émargement PDF"
                        className="inline-flex items-center gap-1 h-8 px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-rose-700 dark:text-rose-300 hover:bg-rose-50 dark:hover:bg-rose-500/10"
                      >
                        <FileText className="size-3.5" />
                        <span className="hidden xl:inline">PDF</span>
                      </a>

                      <button
                        type="button"
                        onClick={() => handleTogglePublish(ev)}
                        disabled={togglingId === ev.id}
                        title={ev.published ? "Masquer" : "Publier"}
                        className="size-8 rounded-lg flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                      >
                        {ev.published ? (
                          <Globe className="size-4 text-emerald-600 dark:text-emerald-400" />
                        ) : (
                          <GlobeOff className="size-4 text-amber-600 dark:text-amber-400" />
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => openEdit(ev)}
                        title="Modifier"
                        className="size-8 rounded-lg flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                      >
                        <PencilLine className="size-4" />
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setErrorMsg(null);
                          setDeletingEvent(ev);
                        }}
                        title="Supprimer"
                        className="size-8 rounded-lg flex items-center justify-center text-slate-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-500/10 cursor-pointer"
                      >
                        <Trash2 className="size-4" />
                      </button>
                    </>
                  ) : (
                    <span className="px-2.5 py-1 rounded-md text-[11px] text-slate-500 bg-slate-100 dark:bg-slate-800 italic">
                      Lecture seule
                    </span>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Modale Création / Édition */}
      {(isCreateOpen || editingEvent) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="relative w-full max-w-2xl rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
              <div className="flex items-center gap-2.5">
                <div className="size-9 rounded-xl bg-[#836182]/10 border border-[#836182]/25 flex items-center justify-center text-[#836182]">
                  <Calendar className="size-4" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    {editingEvent ? "Modifier l'événement" : "Créer un événement"}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Configurez la date, le lieu, la capacité et la visibilité de l&apos;événement
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setIsCreateOpen(false);
                  setEditingEvent(null);
                }}
                className="size-8 rounded-lg flex items-center justify-center text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <X className="size-4" />
              </button>
            </div>

            <FormValidationSummary fieldErrors={fieldErrors} serverError={errorMsg} />

            <form
              onSubmit={editingEvent ? handleUpdate : handleCreate}
              noValidate
              className="space-y-4"
            >
              <div className="space-y-1.5">
                <Label htmlFor="ev-title" className="text-xs text-slate-700 dark:text-slate-300 font-semibold">
                  Titre de l&apos;événement <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="ev-title"
                  required
                  value={title}
                  onChange={(e) => {
                    setTitle(e.target.value);
                    setFieldErrors((prev) => clearFieldError(prev, "title"));
                  }}
                  aria-invalid={Boolean(fieldErrors.title)}
                  aria-describedby={fieldErrors.title ? "ev-title-error" : undefined}
                  placeholder="ex: Forum de l'Entrepreneur de Ziguinchor"
                  className={fieldControlClass(Boolean(fieldErrors.title), "h-10")}
                />
                <FormFieldError id="ev-title-error" message={fieldErrors.title} />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label htmlFor="ev-pole" className="text-xs text-slate-700 dark:text-slate-300 font-semibold">
                    Pôle associé
                  </Label>
                  <select
                    id="ev-pole"
                    value={pole}
                    onChange={(e) => {
                      setPole(e.target.value as "" | ProgramPoleKey);
                      setFieldErrors((prev) => clearFieldError(prev, "pole"));
                    }}
                    aria-invalid={Boolean(fieldErrors.pole)}
                    aria-describedby={fieldErrors.pole ? "ev-pole-error" : undefined}
                    className={fieldSelectClass(Boolean(fieldErrors.pole), "text-xs")}
                  >
                    <option value="">Transversal / Tous publics</option>
                    {(Object.keys(PROGRAM_POLES) as ProgramPoleKey[]).map((key) => (
                      <option key={key} value={key}>
                        {PROGRAM_POLES[key].label}
                      </option>
                    ))}
                  </select>
                  <FormFieldError id="ev-pole-error" message={fieldErrors.pole} />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="ev-capacity" className="text-xs text-slate-700 dark:text-slate-300 font-semibold">
                    Nombre de places max <span className="text-slate-400 font-normal">(optionnel)</span>
                  </Label>
                  <Input
                    id="ev-capacity"
                    type="number"
                    min={1}
                    placeholder="ex: 60"
                    value={capacityStr}
                    onChange={(e) => {
                      setCapacityStr(e.target.value);
                      setFieldErrors((prev) => clearFieldError(prev, "capacity"));
                    }}
                    aria-invalid={Boolean(fieldErrors.capacity)}
                    aria-describedby={fieldErrors.capacity ? "ev-capacity-error" : undefined}
                    className={fieldControlClass(Boolean(fieldErrors.capacity), "h-10")}
                  />
                  <FormFieldError id="ev-capacity-error" message={fieldErrors.capacity} />
                </div>
              </div>

              <div className="space-y-1.5">
                <Label className="text-xs text-slate-700 dark:text-slate-300 font-semibold">
                  Statut de l&apos;événement <span className="text-red-500">*</span>
                </Label>
                <div
                  role="radiogroup"
                  aria-label="Statut de l'événement"
                  className="grid grid-cols-1 sm:grid-cols-2 gap-2.5"
                >
                  <button
                    type="button"
                    role="radio"
                    aria-checked={!isPast}
                    onClick={() => {
                      setIsPast(false);
                      setFieldErrors((prev) =>
                        clearFieldError(
                          clearFieldError(prev, "isPast"),
                          "participantsCount"
                        )
                      );
                    }}
                    className={`text-left p-3 rounded-xl border transition-all cursor-pointer ${
                      !isPast
                        ? "border-[#836182] bg-[#836182]/10 dark:bg-[#836182]/20"
                        : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/50 hover:border-slate-300"
                    }`}
                  >
                    <p className="text-xs font-bold text-slate-900 dark:text-white">
                      À venir
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                      Affiché dans « À venir » et ouvert aux inscriptions
                    </p>
                  </button>
                  <button
                    type="button"
                    role="radio"
                    aria-checked={isPast}
                    onClick={() => {
                      setIsPast(true);
                      setFieldErrors((prev) => clearFieldError(prev, "isPast"));
                    }}
                    className={`text-left p-3 rounded-xl border transition-all cursor-pointer ${
                      isPast
                        ? "border-[#836182] bg-[#836182]/10 dark:bg-[#836182]/20"
                        : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/50 hover:border-slate-300"
                    }`}
                  >
                    <p className="text-xs font-bold text-slate-900 dark:text-white">
                      Déjà passé
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                      Classé directement dans « Événements passés »
                    </p>
                  </button>
                </div>
                <FormFieldError id="ev-isPast-error" message={fieldErrors.isPast} />
              </div>

              {isPast && (
                <div className="space-y-1.5 rounded-xl border border-[#836182]/25 bg-[#836182]/5 dark:bg-[#836182]/10 p-3.5">
                  <Label
                    htmlFor="ev-participantsCount"
                    className="text-xs text-slate-800 dark:text-slate-200 font-semibold flex items-center gap-1.5"
                  >
                    <Users className="size-3.5 text-[#836182] dark:text-[#d8b4d7]" />
                    <span>
                      Nombre de participants{" "}
                      <span className="text-slate-400 font-normal">(optionnel)</span>
                    </span>
                  </Label>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Saisissez directement le nombre total de participants ayant pris part à cet événement passé.
                  </p>
                  <Input
                    id="ev-participantsCount"
                    type="number"
                    min={0}
                    max={100000}
                    step={1}
                    placeholder="ex: 120"
                    value={participantsCountStr}
                    onChange={(e) => {
                      setParticipantsCountStr(e.target.value);
                      setFieldErrors((prev) =>
                        clearFieldError(prev, "participantsCount")
                      );
                    }}
                    aria-invalid={Boolean(fieldErrors.participantsCount)}
                    aria-describedby={
                      fieldErrors.participantsCount
                        ? "ev-participantsCount-error"
                        : undefined
                    }
                    className={fieldControlClass(
                      Boolean(fieldErrors.participantsCount),
                      "h-10 bg-white dark:bg-slate-900"
                    )}
                  />
                  <FormFieldError
                    id="ev-participantsCount-error"
                    message={fieldErrors.participantsCount}
                  />
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label htmlFor="ev-startDate" className="text-xs text-slate-700 dark:text-slate-300 font-semibold">
                    Date &amp; heure de début <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="ev-startDate"
                    type="datetime-local"
                    required
                    value={startDate}
                    onChange={(e) => {
                      setStartDate(e.target.value);
                      setFieldErrors((prev) => clearFieldError(prev, "startDate"));
                    }}
                    aria-invalid={Boolean(fieldErrors.startDate)}
                    aria-describedby={fieldErrors.startDate ? "ev-startDate-error" : undefined}
                    className={fieldControlClass(Boolean(fieldErrors.startDate), "h-10")}
                  />
                  <FormFieldError id="ev-startDate-error" message={fieldErrors.startDate} />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="ev-endDate" className="text-xs text-slate-700 dark:text-slate-300 font-semibold">
                    Date &amp; heure de fin <span className="text-slate-400 font-normal">(optionnel)</span>
                  </Label>
                  <Input
                    id="ev-endDate"
                    type="datetime-local"
                    value={endDate}
                    onChange={(e) => {
                      setEndDate(e.target.value);
                      setFieldErrors((prev) => clearFieldError(prev, "endDate"));
                    }}
                    aria-invalid={Boolean(fieldErrors.endDate)}
                    aria-describedby={fieldErrors.endDate ? "ev-endDate-error" : undefined}
                    className={fieldControlClass(Boolean(fieldErrors.endDate), "h-10")}
                  />
                  <FormFieldError id="ev-endDate-error" message={fieldErrors.endDate} />
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="ev-location" className="text-xs text-slate-700 dark:text-slate-300 font-semibold">
                  Lieu <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="ev-location"
                  required
                  value={location}
                  onChange={(e) => {
                    setLocation(e.target.value);
                    setFieldErrors((prev) => clearFieldError(prev, "location"));
                  }}
                  aria-invalid={Boolean(fieldErrors.location)}
                  aria-describedby={fieldErrors.location ? "ev-location-error" : undefined}
                  className={fieldControlClass(Boolean(fieldErrors.location), "h-10")}
                />
                <FormFieldError id="ev-location-error" message={fieldErrors.location} />
              </div>

              <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                <input
                  id="ev-online"
                  type="checkbox"
                  checked={isOnline}
                  onChange={(e) => {
                    setIsOnline(e.target.checked);
                    setFieldErrors((prev) => clearFieldError(prev, "meetingUrl"));
                  }}
                  className="size-4 accent-[#836182] cursor-pointer"
                />
                <Label htmlFor="ev-online" className="text-xs text-slate-800 dark:text-slate-200 cursor-pointer">
                  Événement accessible en ligne (visioconférence)
                </Label>
              </div>

              {isOnline && (
                <div className="space-y-1.5">
                  <Label htmlFor="ev-meetingUrl" className="text-xs text-slate-700 dark:text-slate-300 font-semibold">
                    Lien de la réunion (Google Meet / Zoom)
                  </Label>
                  <Input
                    id="ev-meetingUrl"
                    type="url"
                    placeholder="https://meet.google.com/..."
                    value={meetingUrl}
                    onChange={(e) => {
                      setMeetingUrl(e.target.value);
                      setFieldErrors((prev) => clearFieldError(prev, "meetingUrl"));
                    }}
                    aria-invalid={Boolean(fieldErrors.meetingUrl)}
                    aria-describedby={fieldErrors.meetingUrl ? "ev-meetingUrl-error" : undefined}
                    className={fieldControlClass(Boolean(fieldErrors.meetingUrl), "h-10")}
                  />
                  <FormFieldError id="ev-meetingUrl-error" message={fieldErrors.meetingUrl} />
                </div>
              )}

              <ImageUploader
                id="ev-image"
                label="Visuel de l'événement (optionnel)"
                folder="events"
                value={imageUrl}
                onChange={(url) => {
                  setImageUrl(url);
                  setFieldErrors((prev) => clearFieldError(prev, "imageUrl"));
                }}
                error={fieldErrors.imageUrl}
              />

              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <Label htmlFor="ev-description" className="text-xs text-slate-700 dark:text-slate-300 font-semibold">
                    Description <span className="text-red-500">*</span>
                  </Label>
                  <FormCharCounter value={description} min={10} max={5000} />
                </div>
                <Textarea
                  id="ev-description"
                  required
                  rows={4}
                  placeholder="Décrivez le programme, les intervenants et le public visé (minimum 10 caractères)…"
                  value={description}
                  onChange={(e) => {
                    setDescription(e.target.value);
                    setFieldErrors((prev) => clearFieldError(prev, "description"));
                  }}
                  aria-invalid={Boolean(fieldErrors.description)}
                  aria-describedby={fieldErrors.description ? "ev-description-error" : undefined}
                  className={fieldControlClass(Boolean(fieldErrors.description))}
                />
                <FormFieldError id="ev-description-error" message={fieldErrors.description} />
              </div>

              <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                <input
                  id="ev-published"
                  type="checkbox"
                  checked={published}
                  onChange={(e) => setPublished(e.target.checked)}
                  className="size-4 accent-[#836182] cursor-pointer"
                />
                <Label htmlFor="ev-published" className="text-xs text-slate-800 dark:text-slate-200 cursor-pointer">
                  {isPast
                    ? "Publier immédiatement (visible dans « Événements passés »)"
                    : "Publier immédiatement (ouvert aux inscriptions)"}
                </Label>
              </div>

              <div className="flex justify-end gap-3 pt-3 border-t border-slate-200 dark:border-slate-800">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setIsCreateOpen(false);
                    setEditingEvent(null);
                  }}
                >
                  Annuler
                </Button>
                <Button
                  type="submit"
                  disabled={loading}
                  className="bg-[#836182] hover:bg-[#6f4f6e] text-white cursor-pointer"
                >
                  {loading ? (
                    <Loader2 className="size-4 animate-spin" />
                  ) : editingEvent ? (
                    "Enregistrer"
                  ) : (
                    "Créer l'événement"
                  )}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modale Inscrits & Exports (Excel, PDF, CSV + Checkbox shadcn) */}
      {attendeesEvent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="relative w-full max-w-3xl rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-2xl space-y-5 max-h-[85vh] flex flex-col">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-4">
              <div>
                <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                  Participants — {attendeesEvent.title}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {attendeesEvent.registrations.length} inscrit(s) • Pointage et émargement
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={`/api/admin/export/excel?type=event&eventId=${attendeesEvent.id}`}
                  download
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors"
                >
                  <FileSpreadsheet className="size-3.5" />
                  <span>Excel (.xlsx)</span>
                </a>
                <a
                  href={`/api/admin/export/pdf?type=event&eventId=${attendeesEvent.id}`}
                  download
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#836182] hover:bg-[#6f4f6e] text-white text-xs font-bold transition-colors"
                >
                  <FileText className="size-3.5" />
                  <span>Émargement PDF</span>
                </a>
                <a
                  href={`/api/admin/events/${attendeesEvent.id}/export`}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-semibold transition-colors"
                >
                  <Download className="size-3.5" />
                  <span>CSV</span>
                </a>
                <button
                  type="button"
                  onClick={() => setAttendeesEvent(null)}
                  className="size-8 rounded-lg flex items-center justify-center text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  <X className="size-4" />
                </button>
              </div>
            </div>

            <div className="overflow-y-auto flex-1 divide-y divide-slate-100 dark:divide-slate-800">
              {attendeesEvent.registrations.length === 0 ? (
                <div className="p-8 text-center text-slate-500 dark:text-slate-400 text-xs">
                  Aucun participant inscrit pour le moment.
                </div>
              ) : (
                attendeesEvent.registrations.map((reg) => (
                  <div key={reg.id} className="py-3 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded bg-[#836182]/10 text-[#6d4c6c] dark:bg-[#836182]/25 dark:text-[#f4e6ea]">
                          {reg.ticketCode}
                        </span>
                        <span className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                          {reg.name}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                        {reg.email} {reg.phone ? `• ${reg.phone}` : ""}
                      </p>
                    </div>

                    <label className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 cursor-pointer shrink-0 select-none">
                      <Checkbox
                        checked={reg.attended}
                        onCheckedChange={() => handleToggleAttendance(reg.id)}
                      />
                      <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                        {reg.attended ? "Présent" : "Marquer présent"}
                      </span>
                    </label>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      <ConfirmDeleteDialog
        open={Boolean(deletingEvent)}
        onOpenChange={(open) => {
          if (!open) setDeletingEvent(null);
        }}
        title="Supprimer l'événement"
        subtitle="Toutes les inscriptions associées seront également supprimées."
        description={
          deletingEvent && (
            <>
              Voulez-vous vraiment supprimer{" "}
              <strong className="text-slate-900 dark:text-white">{deletingEvent.title}</strong>{" "}
              ainsi que ses inscriptions ?
            </>
          )
        }
        loading={loading}
        error={errorMsg}
        onConfirm={handleDelete}
      />
    </div>
  );
}
