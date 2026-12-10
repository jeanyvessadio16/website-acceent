"use client";

import { useState } from "react";
import {
  Plus,
  Handshake,
  Quote,
  Star,
  PencilLine,
  Trash2,
  X,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Eye,
  EyeOff,
  Sparkles,
} from "lucide-react";
import {
  createPartnerAction,
  updatePartnerAction,
  deletePartnerAction,
  togglePartnerActiveAction,
  seedDefaultPartnersAction,
  createTestimonialAction,
  updateTestimonialAction,
  deleteTestimonialAction,
  toggleTestimonialActiveAction,
} from "@/actions/showcase";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ImageUploader } from "@/components/admin/ImageUploader";
import { ConfirmDeleteDialog } from "@/components/shared/ConfirmDeleteDialog";
import { partnerSchema, testimonialSchema } from "@/validation/showcase";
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

export interface AdminPartnerItem {
  id: string;
  name: string;
  logoUrl: string;
  description: string;
  website: string | null;
  displayOrder: number;
  active: boolean;
}

export interface AdminTestimonialItem {
  id: string;
  authorName: string;
  authorRole: string;
  program: string | null;
  quote: string;
  avatarUrl: string | null;
  rating: number;
  displayOrder: number;
  active: boolean;
}

interface ShowcaseManagerProps {
  partners: AdminPartnerItem[];
  testimonials: AdminTestimonialItem[];
}

export function ShowcaseManager({ partners, testimonials }: ShowcaseManagerProps) {
  const [tab, setTab] = useState<"partners" | "testimonials">("partners");

  const [partnerModalOpen, setPartnerModalOpen] = useState(false);
  const [editingPartner, setEditingPartner] = useState<AdminPartnerItem | null>(null);
  const [pName, setPName] = useState("");
  const [pLogoUrl, setPLogoUrl] = useState("");
  const [pDescription, setPDescription] = useState("Partenaire de ACCEENT.");
  const [pWebsite, setPWebsite] = useState("");
  const [pOrder, setPOrder] = useState(0);
  const [pActive, setPActive] = useState(true);

  const [testModalOpen, setTestModalOpen] = useState(false);
  const [editingTest, setEditingTest] = useState<AdminTestimonialItem | null>(null);
  const [tAuthorName, setTAuthorName] = useState("");
  const [tAuthorRole, setTAuthorRole] = useState("");
  const [tProgram, setTProgram] = useState("");
  const [tQuote, setTQuote] = useState("");
  const [tAvatarUrl, setTAvatarUrl] = useState("");
  const [tRating, setTRating] = useState(5);
  const [tOrder, setTOrder] = useState(0);
  const [tActive, setTActive] = useState(true);

  const [loading, setLoading] = useState(false);
  const [seeding, setSeeding] = useState(false);
  const [deletingPartner, setDeletingPartner] = useState<AdminPartnerItem | null>(null);
  const [deletingTest, setDeletingTest] = useState<AdminTestimonialItem | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);
  const [partnerFieldErrors, setPartnerFieldErrors] = useState<FieldErrors>({});
  const [testFieldErrors, setTestFieldErrors] = useState<FieldErrors>({});
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const openPartnerCreate = () => {
    setEditingPartner(null);
    setPName("");
    setPLogoUrl("");
    setPDescription("Partenaire de ACCEENT.");
    setPWebsite("");
    setPOrder(partners.length);
    setPActive(true);
    setErrorMsg(null);
    setPartnerFieldErrors({});
    setPartnerModalOpen(true);
  };

  const openPartnerEdit = (p: AdminPartnerItem) => {
    setEditingPartner(p);
    setPName(p.name);
    setPLogoUrl(p.logoUrl);
    setPDescription(p.description);
    setPWebsite(p.website || "");
    setPOrder(p.displayOrder);
    setPActive(p.active);
    setErrorMsg(null);
    setPartnerFieldErrors({});
    setPartnerModalOpen(true);
  };

  const handleSavePartner = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setErrorMsg(null);
    setPartnerFieldErrors({});
    const payload = {
      name: pName,
      logoUrl: pLogoUrl,
      description: pDescription,
      website: pWebsite.trim() || undefined,
      displayOrder: Number.isFinite(pOrder) ? pOrder : -1,
      active: pActive,
    };
    const parsed = partnerSchema.safeParse(payload);
    if (!parsed.success) {
      setPartnerFieldErrors(extractZodFieldErrors(parsed.error));
      focusFirstInvalidField(form);
      return;
    }

    setLoading(true);
    const res = editingPartner
      ? await updatePartnerAction(editingPartner.id, parsed.data)
      : await createPartnerAction(parsed.data);
    setLoading(false);
    if (res.success) {
      setPartnerModalOpen(false);
      setPartnerFieldErrors({});
      setSuccessMsg(res.message);
      setTimeout(() => setSuccessMsg(null), 4000);
    } else {
      const mapped = applyServerActionErrors(res);
      setPartnerFieldErrors(mapped.fieldErrors);
      setErrorMsg(mapped.formError);
      if (Object.keys(mapped.fieldErrors).length > 0) {
        focusFirstInvalidField(form);
      }
    }
  };

  const handleSeedPartners = async () => {
    setSeeding(true);
    const res = await seedDefaultPartnersAction();
    setSeeding(false);
    if (res.success) {
      setSuccessMsg(res.message);
      setTimeout(() => setSuccessMsg(null), 5000);
    } else {
      setErrorMsg(res.message);
    }
  };

  const openTestCreate = () => {
    setEditingTest(null);
    setTAuthorName("");
    setTAuthorRole("");
    setTProgram("");
    setTQuote("");
    setTAvatarUrl("");
    setTRating(5);
    setTOrder(testimonials.length);
    setTActive(true);
    setErrorMsg(null);
    setTestFieldErrors({});
    setTestModalOpen(true);
  };

  const openTestEdit = (t: AdminTestimonialItem) => {
    setEditingTest(t);
    setTAuthorName(t.authorName);
    setTAuthorRole(t.authorRole);
    setTProgram(t.program || "");
    setTQuote(t.quote);
    setTAvatarUrl(t.avatarUrl || "");
    setTRating(t.rating);
    setTOrder(t.displayOrder);
    setTActive(t.active);
    setErrorMsg(null);
    setTestFieldErrors({});
    setTestModalOpen(true);
  };

  const handleSaveTestimonial = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setErrorMsg(null);
    setTestFieldErrors({});
    const payload = {
      authorName: tAuthorName,
      authorRole: tAuthorRole,
      program: tProgram.trim() || undefined,
      quote: tQuote,
      avatarUrl: tAvatarUrl.trim() || undefined,
      rating: tRating,
      displayOrder: Number.isFinite(tOrder) ? tOrder : -1,
      active: tActive,
    };
    const parsed = testimonialSchema.safeParse(payload);
    if (!parsed.success) {
      setTestFieldErrors(extractZodFieldErrors(parsed.error));
      focusFirstInvalidField(form);
      return;
    }

    setLoading(true);
    const res = editingTest
      ? await updateTestimonialAction(editingTest.id, parsed.data)
      : await createTestimonialAction(parsed.data);
    setLoading(false);
    if (res.success) {
      setTestModalOpen(false);
      setTestFieldErrors({});
      setSuccessMsg(res.message);
      setTimeout(() => setSuccessMsg(null), 4000);
    } else {
      const mapped = applyServerActionErrors(res);
      setTestFieldErrors(mapped.fieldErrors);
      setErrorMsg(mapped.formError);
      if (Object.keys(mapped.fieldErrors).length > 0) {
        focusFirstInvalidField(form);
      }
    }
  };

  const handleConfirmDeletePartner = async () => {
    if (!deletingPartner) return;
    setDeleteLoading(true);
    setDeleteError(null);
    const res = await deletePartnerAction(deletingPartner.id);
    setDeleteLoading(false);
    if (res.success) {
      setDeletingPartner(null);
      setSuccessMsg(res.message);
      setTimeout(() => setSuccessMsg(null), 4000);
    } else {
      setDeleteError(res.message);
    }
  };

  const handleConfirmDeleteTestimonial = async () => {
    if (!deletingTest) return;
    setDeleteLoading(true);
    setDeleteError(null);
    const res = await deleteTestimonialAction(deletingTest.id);
    setDeleteLoading(false);
    if (res.success) {
      setDeletingTest(null);
      setSuccessMsg(res.message);
      setTimeout(() => setSuccessMsg(null), 4000);
    } else {
      setDeleteError(res.message);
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

      {errorMsg && !partnerModalOpen && !testModalOpen && (
        <div className="flex items-center gap-3 p-4 rounded-xl bg-red-50 border border-red-200 text-red-800 dark:bg-red-500/10 dark:border-red-500/20 dark:text-red-300 text-sm font-medium">
          <AlertCircle className="size-5 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4">
        <Tabs value={tab} onValueChange={(v) => setTab(v as "partners" | "testimonials")}>
          <TabsList className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-1 rounded-xl h-auto">
            <TabsTrigger value="partners" className="rounded-lg px-4 py-2 text-xs font-bold cursor-pointer flex items-center gap-2">
              <Handshake className="size-4" />
              <span>Partenaires ({partners.length})</span>
            </TabsTrigger>
            <TabsTrigger value="testimonials" className="rounded-lg px-4 py-2 text-xs font-bold cursor-pointer flex items-center gap-2">
              <Quote className="size-4" />
              <span>Témoignages ({testimonials.length})</span>
            </TabsTrigger>
          </TabsList>
        </Tabs>

        {tab === "partners" ? (
          <div className="flex flex-wrap items-center gap-2">
            <Button
              type="button"
              variant="outline"
              disabled={seeding}
              onClick={handleSeedPartners}
              className="text-xs rounded-xl cursor-pointer flex items-center gap-1.5"
            >
              {seeding ? (
                <Loader2 className="size-3.5 animate-spin" />
              ) : (
                <Sparkles className="size-3.5 text-[#836182]" />
              )}
              <span>Importer les partenaires initiaux</span>
            </Button>
            <Button
              onClick={openPartnerCreate}
              className="bg-[#836182] hover:bg-[#6f4f6e] text-white text-xs font-bold rounded-xl cursor-pointer flex items-center gap-1.5"
            >
              <Plus className="size-4" />
              <span>Ajouter un partenaire</span>
            </Button>
          </div>
        ) : (
          <Button
            onClick={openTestCreate}
            className="bg-[#836182] hover:bg-[#6f4f6e] text-white text-xs font-bold rounded-xl cursor-pointer flex items-center gap-1.5"
          >
            <Plus className="size-4" />
            <span>Ajouter un témoignage</span>
          </Button>
        )}
      </div>

      {tab === "partners" && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {partners.length === 0 ? (
            <div className="col-span-full rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-10 text-center space-y-2 shadow-xs">
              <p className="text-sm text-slate-900 dark:text-white font-bold">
                Aucun partenaire dynamique enregistré en base de données.
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Importez les partenaires initiaux en 1 clic pour les modifier librement.
              </p>
            </div>
          ) : (
            partners.map((p) => (
              <div
                key={p.id}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 flex flex-col justify-between gap-3 shadow-xs"
              >
                <div className="flex items-start gap-3">
                  <div className="size-12 rounded-xl bg-white border border-slate-200 p-1.5 flex items-center justify-center shrink-0 overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.logoUrl} alt={p.name} className="max-h-full max-w-full object-contain" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white truncate">
                        {p.name}
                      </h4>
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          p.active
                            ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300"
                            : "bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400"
                        }`}
                      >
                        {p.active ? "Actif" : "Masqué"}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 mt-1">
                      {p.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
                  <span>Ordre : #{p.displayOrder}</span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => togglePartnerActiveAction(p.id)}
                      className="size-7 rounded-lg flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 cursor-pointer"
                    >
                      {p.active ? <Eye className="size-3.5" /> : <EyeOff className="size-3.5" />}
                    </button>
                    <button
                      type="button"
                      onClick={() => openPartnerEdit(p)}
                      className="size-7 rounded-lg flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 cursor-pointer"
                    >
                      <PencilLine className="size-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setDeleteError(null);
                        setDeletingPartner(p);
                      }}
                      title="Supprimer le partenaire"
                      aria-label={`Supprimer le partenaire ${p.name}`}
                      className="size-7 rounded-lg flex items-center justify-center hover:bg-red-50 dark:hover:bg-red-500/10 text-slate-500 hover:text-red-600 cursor-pointer"
                    >
                      <Trash2 className="size-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {tab === "testimonials" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {testimonials.length === 0 ? (
            <div className="col-span-full rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-10 text-center space-y-2 shadow-xs">
              <Quote className="size-8 text-[#836182] mx-auto" />
              <p className="text-sm text-slate-900 dark:text-white font-bold">
                Aucun témoignage enregistré
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Ajoutez des retours de jeunes bénéficiaires, entrepreneurs ou partenaires.
              </p>
            </div>
          ) : (
            testimonials.map((t) => (
              <div
                key={t.id}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex flex-col justify-between gap-4 shadow-xs"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1 text-amber-500">
                      {Array.from({ length: t.rating }).map((_, i) => (
                        <Star key={i} className="size-3.5 fill-amber-400" />
                      ))}
                    </div>
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        t.active
                          ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300"
                          : "bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400"
                      }`}
                    >
                      {t.active ? "Affiché" : "Masqué"}
                    </span>
                  </div>

                  <p className="text-sm text-slate-700 dark:text-slate-200 italic leading-relaxed">
                    &laquo; {t.quote} &raquo;
                  </p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800">
                  <div>
                    <p className="text-xs font-bold text-slate-900 dark:text-white">
                      {t.authorName}
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      {t.authorRole} {t.program ? `• ${t.program}` : ""}
                    </p>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => toggleTestimonialActiveAction(t.id)}
                      className="size-7 rounded-lg flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 cursor-pointer"
                    >
                      {t.active ? <Eye className="size-3.5" /> : <EyeOff className="size-3.5" />}
                    </button>
                    <button
                      type="button"
                      onClick={() => openTestEdit(t)}
                      className="size-7 rounded-lg flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 cursor-pointer"
                    >
                      <PencilLine className="size-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setDeleteError(null);
                        setDeletingTest(t);
                      }}
                      title="Supprimer le témoignage"
                      aria-label={`Supprimer le témoignage de ${t.authorName}`}
                      className="size-7 rounded-lg flex items-center justify-center hover:bg-red-50 dark:hover:bg-red-500/10 text-slate-500 hover:text-red-600 cursor-pointer"
                    >
                      <Trash2 className="size-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Modale Partenaire */}
      {partnerModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="w-full max-w-lg rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4 max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
              <div className="flex items-center gap-2.5">
                <div className="size-9 rounded-xl bg-[#836182]/10 border border-[#836182]/25 flex items-center justify-center text-[#836182]">
                  <Handshake className="size-4" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    {editingPartner ? "Modifier le partenaire" : "Ajouter un partenaire"}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Gérez les partenaires affichés sur la page d&apos;accueil
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setPartnerModalOpen(false)}
                className="text-slate-500 hover:text-slate-900 dark:hover:text-white cursor-pointer"
              >
                <X className="size-4" />
              </button>
            </div>

            <FormValidationSummary fieldErrors={partnerFieldErrors} serverError={errorMsg} />

            <form onSubmit={handleSavePartner} noValidate className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="partner-name" className="text-xs text-slate-700 dark:text-slate-300 font-semibold">
                  Nom du partenaire <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="partner-name"
                  required
                  value={pName}
                  onChange={(e) => {
                    setPName(e.target.value);
                    setPartnerFieldErrors((prev) => clearFieldError(prev, "name"));
                  }}
                  aria-invalid={Boolean(partnerFieldErrors.name)}
                  aria-describedby={partnerFieldErrors.name ? "partner-name-error" : undefined}
                  className={fieldControlClass(Boolean(partnerFieldErrors.name), "h-10")}
                />
                <FormFieldError id="partner-name-error" message={partnerFieldErrors.name} />
              </div>

              <ImageUploader
                id="partner-logo"
                label="Logo du partenaire"
                folder="partners"
                required
                value={pLogoUrl}
                onChange={(url) => {
                  setPLogoUrl(url);
                  setPartnerFieldErrors((prev) => clearFieldError(prev, "logoUrl"));
                }}
                error={partnerFieldErrors.logoUrl}
              />

              <div className="space-y-1.5">
                <Label htmlFor="partner-description" className="text-xs text-slate-700 dark:text-slate-300 font-semibold">
                  Description courte
                </Label>
                <Input
                  id="partner-description"
                  value={pDescription}
                  onChange={(e) => {
                    setPDescription(e.target.value);
                    setPartnerFieldErrors((prev) => clearFieldError(prev, "description"));
                  }}
                  aria-invalid={Boolean(partnerFieldErrors.description)}
                  aria-describedby={partnerFieldErrors.description ? "partner-description-error" : undefined}
                  className={fieldControlClass(Boolean(partnerFieldErrors.description), "h-10")}
                />
                <FormFieldError id="partner-description-error" message={partnerFieldErrors.description} />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label htmlFor="partner-website" className="text-xs text-slate-700 dark:text-slate-300 font-semibold">
                    Site web <span className="text-slate-400 font-normal">(optionnel)</span>
                  </Label>
                  <Input
                    id="partner-website"
                    type="url"
                    placeholder="https://..."
                    value={pWebsite}
                    onChange={(e) => {
                      setPWebsite(e.target.value);
                      setPartnerFieldErrors((prev) => clearFieldError(prev, "website"));
                    }}
                    aria-invalid={Boolean(partnerFieldErrors.website)}
                    aria-describedby={partnerFieldErrors.website ? "partner-website-error" : undefined}
                    className={fieldControlClass(Boolean(partnerFieldErrors.website), "h-10")}
                  />
                  <FormFieldError id="partner-website-error" message={partnerFieldErrors.website} />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="partner-order" className="text-xs text-slate-700 dark:text-slate-300 font-semibold">
                    Ordre d&apos;affichage
                  </Label>
                  <Input
                    id="partner-order"
                    type="number"
                    min={0}
                    value={pOrder}
                    onChange={(e) => {
                      setPOrder(e.target.value === "" ? 0 : Number(e.target.value));
                      setPartnerFieldErrors((prev) => clearFieldError(prev, "displayOrder"));
                    }}
                    aria-invalid={Boolean(partnerFieldErrors.displayOrder)}
                    aria-describedby={partnerFieldErrors.displayOrder ? "partner-order-error" : undefined}
                    className={fieldControlClass(Boolean(partnerFieldErrors.displayOrder), "h-10")}
                  />
                  <FormFieldError id="partner-order-error" message={partnerFieldErrors.displayOrder} />
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <input
                  id="p-active"
                  type="checkbox"
                  checked={pActive}
                  onChange={(e) => setPActive(e.target.checked)}
                  className="size-4 accent-[#836182]"
                />
                <Label htmlFor="p-active" className="text-xs text-slate-800 dark:text-slate-200 cursor-pointer">
                  Afficher sur le site public
                </Label>
              </div>

              <div className="flex justify-end gap-3 pt-2 border-t border-slate-200 dark:border-slate-800">
                <Button type="button" variant="outline" onClick={() => setPartnerModalOpen(false)}>
                  Annuler
                </Button>
                <Button type="submit" disabled={loading} className="bg-[#836182] hover:bg-[#6f4f6e] text-white cursor-pointer">
                  {loading ? <Loader2 className="size-4 animate-spin" /> : "Enregistrer"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modale Témoignage */}
      {testModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="w-full max-w-lg rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4 max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
              <div className="flex items-center gap-2.5">
                <div className="size-9 rounded-xl bg-[#836182]/10 border border-[#836182]/25 flex items-center justify-center text-[#836182]">
                  <Quote className="size-4" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    {editingTest ? "Modifier le témoignage" : "Ajouter un témoignage"}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Mettez en valeur les retours d&apos;expérience des bénéficiaires
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setTestModalOpen(false)}
                className="text-slate-500 hover:text-slate-900 dark:hover:text-white cursor-pointer"
              >
                <X className="size-4" />
              </button>
            </div>

            <FormValidationSummary fieldErrors={testFieldErrors} serverError={errorMsg} />

            <form onSubmit={handleSaveTestimonial} noValidate className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label htmlFor="test-authorName" className="text-xs text-slate-700 dark:text-slate-300 font-semibold">
                    Nom complet <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="test-authorName"
                    required
                    value={tAuthorName}
                    onChange={(e) => {
                      setTAuthorName(e.target.value);
                      setTestFieldErrors((prev) => clearFieldError(prev, "authorName"));
                    }}
                    aria-invalid={Boolean(testFieldErrors.authorName)}
                    aria-describedby={testFieldErrors.authorName ? "test-authorName-error" : undefined}
                    placeholder="ex: Awa Diatta"
                    className={fieldControlClass(Boolean(testFieldErrors.authorName), "h-10")}
                  />
                  <FormFieldError id="test-authorName-error" message={testFieldErrors.authorName} />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="test-authorRole" className="text-xs text-slate-700 dark:text-slate-300 font-semibold">
                    Qualité / Rôle <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="test-authorRole"
                    required
                    value={tAuthorRole}
                    onChange={(e) => {
                      setTAuthorRole(e.target.value);
                      setTestFieldErrors((prev) => clearFieldError(prev, "authorRole"));
                    }}
                    aria-invalid={Boolean(testFieldErrors.authorRole)}
                    aria-describedby={testFieldErrors.authorRole ? "test-authorRole-error" : undefined}
                    placeholder="ex: Fondatrice de EcoCasamance"
                    className={fieldControlClass(Boolean(testFieldErrors.authorRole), "h-10")}
                  />
                  <FormFieldError id="test-authorRole-error" message={testFieldErrors.authorRole} />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="space-y-1.5">
                  <Label htmlFor="test-program" className="text-xs text-slate-700 dark:text-slate-300 font-semibold">
                    Programme suivi
                  </Label>
                  <Input
                    id="test-program"
                    value={tProgram}
                    onChange={(e) => {
                      setTProgram(e.target.value);
                      setTestFieldErrors((prev) => clearFieldError(prev, "program"));
                    }}
                    aria-invalid={Boolean(testFieldErrors.program)}
                    aria-describedby={testFieldErrors.program ? "test-program-error" : undefined}
                    placeholder="ex: ACCEENT Incub"
                    className={fieldControlClass(Boolean(testFieldErrors.program), "h-10")}
                  />
                  <FormFieldError id="test-program-error" message={testFieldErrors.program} />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="test-rating" className="text-xs text-slate-700 dark:text-slate-300 font-semibold">
                    Note (1 à 5)
                  </Label>
                  <select
                    id="test-rating"
                    value={tRating}
                    onChange={(e) => {
                      setTRating(Number(e.target.value));
                      setTestFieldErrors((prev) => clearFieldError(prev, "rating"));
                    }}
                    aria-invalid={Boolean(testFieldErrors.rating)}
                    aria-describedby={testFieldErrors.rating ? "test-rating-error" : undefined}
                    className={fieldSelectClass(Boolean(testFieldErrors.rating), "text-xs")}
                  >
                    {[5, 4, 3, 2, 1].map((n) => (
                      <option key={n} value={n}>
                        {n} étoile{n > 1 ? "s" : ""}
                      </option>
                    ))}
                  </select>
                  <FormFieldError id="test-rating-error" message={testFieldErrors.rating} />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="test-order" className="text-xs text-slate-700 dark:text-slate-300 font-semibold">
                    Ordre
                  </Label>
                  <Input
                    id="test-order"
                    type="number"
                    min={0}
                    value={tOrder}
                    onChange={(e) => {
                      setTOrder(e.target.value === "" ? 0 : Number(e.target.value));
                      setTestFieldErrors((prev) => clearFieldError(prev, "displayOrder"));
                    }}
                    aria-invalid={Boolean(testFieldErrors.displayOrder)}
                    aria-describedby={testFieldErrors.displayOrder ? "test-order-error" : undefined}
                    className={fieldControlClass(Boolean(testFieldErrors.displayOrder), "h-10")}
                  />
                  <FormFieldError id="test-order-error" message={testFieldErrors.displayOrder} />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <Label htmlFor="test-quote" className="text-xs text-slate-700 dark:text-slate-300 font-semibold">
                    Témoignage <span className="text-red-500">*</span>
                  </Label>
                  <FormCharCounter value={tQuote} min={15} max={1000} />
                </div>
                <Textarea
                  id="test-quote"
                  required
                  rows={4}
                  value={tQuote}
                  onChange={(e) => {
                    setTQuote(e.target.value);
                    setTestFieldErrors((prev) => clearFieldError(prev, "quote"));
                  }}
                  aria-invalid={Boolean(testFieldErrors.quote)}
                  aria-describedby={testFieldErrors.quote ? "test-quote-error" : undefined}
                  placeholder="Partagez le retour d'expérience du bénéficiaire (minimum 15 caractères)…"
                  className={fieldControlClass(Boolean(testFieldErrors.quote))}
                />
                <FormFieldError id="test-quote-error" message={testFieldErrors.quote} />
              </div>

              <ImageUploader
                id="test-avatar"
                label="Photo portrait (optionnel)"
                folder="testimonials"
                value={tAvatarUrl}
                onChange={(url) => {
                  setTAvatarUrl(url);
                  setTestFieldErrors((prev) => clearFieldError(prev, "avatarUrl"));
                }}
                error={testFieldErrors.avatarUrl}
              />

              <div className="flex items-center gap-2.5">
                <input
                  id="t-active"
                  type="checkbox"
                  checked={tActive}
                  onChange={(e) => setTActive(e.target.checked)}
                  className="size-4 accent-[#836182]"
                />
                <Label htmlFor="t-active" className="text-xs text-slate-800 dark:text-slate-200 cursor-pointer">
                  Afficher sur le site public
                </Label>
              </div>

              <div className="flex justify-end gap-3 pt-2 border-t border-slate-200 dark:border-slate-800">
                <Button type="button" variant="outline" onClick={() => setTestModalOpen(false)}>
                  Annuler
                </Button>
                <Button type="submit" disabled={loading} className="bg-[#836182] hover:bg-[#6f4f6e] text-white cursor-pointer">
                  {loading ? <Loader2 className="size-4 animate-spin" /> : "Enregistrer"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmDeleteDialog
        open={Boolean(deletingPartner)}
        onOpenChange={(open) => {
          if (!open) setDeletingPartner(null);
        }}
        title="Supprimer le partenaire"
        subtitle="Le logo et la fiche du partenaire seront retirés du site public."
        description={
          deletingPartner && (
            <>
              Voulez-vous vraiment supprimer le partenaire{" "}
              <strong className="text-slate-900 dark:text-white">{deletingPartner.name}</strong> ?
            </>
          )
        }
        loading={deleteLoading}
        error={deleteError}
        onConfirm={handleConfirmDeletePartner}
      />

      <ConfirmDeleteDialog
        open={Boolean(deletingTest)}
        onOpenChange={(open) => {
          if (!open) setDeletingTest(null);
        }}
        title="Supprimer le témoignage"
        subtitle="Ce témoignage ne sera plus visible sur le site."
        description={
          deletingTest && (
            <>
              Voulez-vous vraiment supprimer le témoignage de{" "}
              <strong className="text-slate-900 dark:text-white">{deletingTest.authorName}</strong> ?
            </>
          )
        }
        loading={deleteLoading}
        error={deleteError}
        onConfirm={handleConfirmDeleteTestimonial}
      />
    </div>
  );
}
