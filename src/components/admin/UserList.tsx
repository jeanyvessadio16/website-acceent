"use client";

import { useState } from "react";
import {
  Search,
  ShieldCheck,
  User,
  Mail,
  Calendar,
  Eye,
  Trash2,
  X,
  Loader2,
  Save,
  AlertCircle,
  UserPlus,
  Lock,
  FileSpreadsheet,
  Phone,
  MapPin,
  EyeOff,
} from "lucide-react";
import { updateUserAction, deleteUserAction, createUserAction } from "@/actions/user";
import { adminCreateUserSchema, adminUpdateUserSchema } from "@/validation/user";
import {
  applyServerActionErrors,
  clearFieldError,
  extractZodFieldErrors,
  type FieldErrors,
} from "@/lib/core/form-errors";
import {
  FormFieldError,
  FormValidationSummary,
  fieldControlClass,
  fieldSelectClass,
  focusFirstInvalidField,
} from "@/components/shared/FormFieldError";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

const PAGE_SIZE = 10;

export interface UserItem {
  id: string;
  firstname: string;
  lastname: string;
  email: string;
  role: string;
  age: number;
  sexe: "HOMME" | "FEMME";
  milieuResidence: "RURAL" | "URBAIN";
  telephone: string;
  sdh: boolean;
  createdAt: string;
}

interface UserListProps {
  users: UserItem[];
  currentUserEmail?: string;
  initialOpenCreate?: boolean;
}

export function UserList({
  users,
  currentUserEmail,
  initialOpenCreate = false,
}: UserListProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const [editingUser, setEditingUser] = useState<UserItem | null>(null);
  const [editRole, setEditRole] = useState<"USER" | "AUTHOR" | "ADMIN">("USER");

  const [isCreateOpen, setIsCreateOpen] = useState(initialOpenCreate);
  const [createFirstname, setCreateFirstname] = useState("");
  const [createLastname, setCreateLastname] = useState("");
  const [createEmail, setCreateEmail] = useState("");
  const [createPassword, setCreatePassword] = useState("");
  const [createRole, setCreateRole] = useState<"USER" | "AUTHOR" | "ADMIN">("USER");
  const [createAgeStr, setCreateAgeStr] = useState("");
  const [createSexe, setCreateSexe] = useState<"HOMME" | "FEMME">("HOMME");
  const [createMilieu, setCreateMilieu] = useState<"RURAL" | "URBAIN">("URBAIN");
  const [createTelephone, setCreateTelephone] = useState("");
  const [createSdh, setCreateSdh] = useState(false);
  const [showCreatePassword, setShowCreatePassword] = useState(false);

  const [deletingUser, setDeletingUser] = useState<UserItem | null>(null);

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [createFieldErrors, setCreateFieldErrors] = useState<FieldErrors>({});
  const [roleFieldErrors, setRoleFieldErrors] = useState<FieldErrors>({});

  const handleOpenEdit = (user: UserItem) => {
    setEditingUser(user);
    setEditRole(user.role as "USER" | "AUTHOR" | "ADMIN");
    setErrorMsg(null);
    setRoleFieldErrors({});
  };

  const handleSaveEdit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!editingUser) return;
    const form = e.currentTarget;
    setErrorMsg(null);
    setRoleFieldErrors({});

    const payload = {
      id: editingUser.id,
      role: editRole,
    };

    const parsed = adminUpdateUserSchema.safeParse(payload);
    if (!parsed.success) {
      setRoleFieldErrors(extractZodFieldErrors(parsed.error));
      focusFirstInvalidField(form);
      return;
    }

    setLoading(true);
    const res = await updateUserAction(parsed.data);
    setLoading(false);

    if (res.success) {
      setEditingUser(null);
    } else {
      const mapped = applyServerActionErrors(res);
      setRoleFieldErrors(mapped.fieldErrors);
      setErrorMsg(mapped.formError);
    }
  };

  const handleCreateUser = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setErrorMsg(null);
    setCreateFieldErrors({});

    const trimmedAge = createAgeStr.trim();
    const parsedAge = trimmedAge === "" ? undefined : Number(trimmedAge);

    const payload = {
      firstname: createFirstname,
      lastname: createLastname,
      email: createEmail,
      password: createPassword,
      role: createRole,
      age: parsedAge,
      sexe: createSexe,
      milieuResidence: createMilieu,
      telephone: createTelephone.trim(),
      sdh: createSdh,
    };

    const parsed = adminCreateUserSchema.safeParse(payload);
    if (!parsed.success) {
      setCreateFieldErrors(extractZodFieldErrors(parsed.error));
      focusFirstInvalidField(form);
      return;
    }

    setLoading(true);
    const res = await createUserAction(parsed.data);
    setLoading(false);

    if (res.success) {
      setIsCreateOpen(false);
      setCreateFirstname("");
      setCreateLastname("");
      setCreateEmail("");
      setCreatePassword("");
      setCreateRole("USER");
      setCreateAgeStr("");
      setCreateSexe("HOMME");
      setCreateMilieu("URBAIN");
      setCreateTelephone("");
      setCreateSdh(false);
      setCreateFieldErrors({});
    } else {
      const mapped = applyServerActionErrors(res);
      setCreateFieldErrors(mapped.fieldErrors);
      setErrorMsg(mapped.formError);
      if (Object.keys(mapped.fieldErrors).length > 0) {
        focusFirstInvalidField(form);
      }
    }
  };

  const handleConfirmDelete = async () => {
    if (!deletingUser) return;
    setLoading(true);
    setErrorMsg(null);

    const res = await deleteUserAction(deletingUser.id);
    setLoading(false);

    if (res.success) {
      setDeletingUser(null);
    } else {
      setErrorMsg(res.message);
    }
  };

  const filteredUsers = users.filter((u) => {
    const fullName = `${u.firstname} ${u.lastname}`.toLowerCase();
    const email = u.email.toLowerCase();
    const phone = (u.telephone || "").toLowerCase();
    const query = searchTerm.toLowerCase().trim();
    return (
      fullName.includes(query) ||
      email.includes(query) ||
      phone.includes(query) ||
      u.role.toLowerCase().includes(query)
    );
  });

  const totalPages = Math.max(1, Math.ceil(filteredUsers.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedUsers = filteredUsers.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  return (
    <div className="space-y-5 max-w-6xl">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs">
        <div>
          <h2 className="text-slate-900 dark:text-white font-bold text-base flex items-center gap-2">
            Membres de la plateforme
            <span className="text-slate-600 dark:text-slate-300 text-xs font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
              {filteredUsers.length} au total
            </span>
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-xs mt-0.5">
            Ajoutez de nouveaux comptes, consultez les profils (âge, sexe, milieu, SDH) ou exportez l&apos;annuaire Excel
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <a
            href="/api/admin/export/excel?type=users"
            download
            className="inline-flex items-center gap-1.5 h-10 px-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-50 dark:hover:bg-emerald-500/10 text-xs font-bold transition-colors"
          >
            <FileSpreadsheet className="size-4" />
            <span>Excel (.xlsx)</span>
          </a>
          <Button
            onClick={() => {
              setIsCreateOpen(true);
              setErrorMsg(null);
              setCreateFieldErrors({});
            }}
            className="bg-[#836182] hover:bg-[#6f4f6e] text-white font-bold text-xs h-10 px-5 rounded-xl flex items-center gap-2 cursor-pointer"
          >
            <UserPlus className="size-4" />
            Ajouter un utilisateur
          </Button>
        </div>
      </div>

      <div className="flex items-center gap-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-3.5 py-2.5 shadow-2xs">
        <Search className="size-4 text-slate-400 shrink-0" />
        <input
          type="search"
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setCurrentPage(1);
          }}
          placeholder="Rechercher par nom, e-mail, téléphone ou rôle…"
          className="bg-transparent text-slate-900 dark:text-white text-sm placeholder:text-slate-400 outline-none flex-1"
        />
      </div>

      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-xs">
        <div className="hidden sm:grid grid-cols-[auto_1fr_auto_auto_auto] gap-4 px-5 py-3 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/80 text-slate-500 dark:text-slate-400 text-[11px] font-bold uppercase tracking-wider">
          <span>Avatar</span>
          <span>Utilisateur &amp; Profil</span>
          <span>Rôle</span>
          <span>Rejoint</span>
          <span>Actions</span>
        </div>

        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {paginatedUsers.length === 0 ? (
            <div className="p-8 text-center text-slate-500 dark:text-slate-400 text-sm">
              Aucun utilisateur ne correspond à votre recherche.
            </div>
          ) : (
            paginatedUsers.map((u) => {
              const fullName = `${u.firstname} ${u.lastname}`;
              const initials =
                `${u.firstname[0] || ""}${u.lastname[0] || ""}`.toUpperCase() || "U";
              const isCurrentUser =
                currentUserEmail &&
                u.email.toLowerCase() === currentUserEmail.toLowerCase();

              return (
                <div
                  key={u.id}
                  className={`grid grid-cols-[auto_1fr_auto] sm:grid-cols-[auto_1fr_auto_auto_auto] gap-4 items-center px-5 py-3.5 transition-colors ${
                    isCurrentUser
                      ? "bg-[#836182]/5 dark:bg-[#836182]/10"
                      : "hover:bg-slate-50 dark:hover:bg-slate-800/50"
                  }`}
                >
                  <div className="size-8 rounded-full bg-gradient-to-br from-[#836182] to-[#a57da4] flex items-center justify-center text-white text-xs font-bold shrink-0">
                    {initials}
                  </div>

                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-slate-900 dark:text-white text-sm font-semibold truncate">
                        {fullName}
                      </p>
                      {isCurrentUser && (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#836182]/15 text-[#6d4c6c] dark:text-[#f4e6ea] border border-[#836182]/30 shrink-0">
                          Vous
                        </span>
                      )}
                      {u.sexe && (
                        <span className="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                          {u.sexe === "HOMME" ? "Homme" : "Femme"}
                        </span>
                      )}
                      {u.age ? (
                        <span className="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                          {u.age} ans
                        </span>
                      ) : null}
                      {u.milieuResidence && (
                        <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[10px] font-semibold bg-cyan-50 text-cyan-800 dark:bg-cyan-500/15 dark:text-cyan-300">
                          <MapPin className="size-2.5" />
                          {u.milieuResidence === "RURAL" ? "Rural" : "Urbain"}
                        </span>
                      )}
                      {u.sdh && (
                        <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-purple-50 text-purple-800 border border-purple-200 dark:bg-purple-500/15 dark:text-purple-300 dark:border-purple-500/30">
                          SDH
                        </span>
                      )}
                    </div>
                    <div className="flex flex-wrap items-center gap-3 text-slate-500 dark:text-slate-400 text-xs">
                      <span className="flex items-center gap-1 truncate">
                        <Mail className="size-3 shrink-0" />
                        {u.email}
                      </span>
                      {u.telephone && (
                        <span className="flex items-center gap-1">
                          <Phone className="size-3 shrink-0" />
                          {u.telephone}
                        </span>
                      )}
                    </div>
                  </div>

                  <span
                    className={`hidden sm:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold shrink-0 border ${
                      u.role === "ADMIN"
                        ? "bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-500/15 dark:text-rose-300 dark:border-rose-500/30"
                        : u.role === "AUTHOR"
                        ? "bg-cyan-50 text-cyan-700 border-cyan-200 dark:bg-cyan-500/15 dark:text-cyan-300 dark:border-cyan-500/30"
                        : "bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700"
                    }`}
                  >
                    {u.role === "ADMIN" ? (
                      <ShieldCheck className="size-3.5" />
                    ) : (
                      <User className="size-3.5" />
                    )}
                    {u.role}
                  </span>

                  <span className="hidden sm:inline-flex text-slate-500 dark:text-slate-400 text-xs shrink-0 items-center gap-1">
                    <Calendar className="size-3" />
                    {u.createdAt}
                  </span>

                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleOpenEdit(u)}
                      title="Consulter le profil et gérer le rôle"
                      className="size-8 rounded-lg flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                    >
                      <Eye className="size-3.5" />
                    </button>
                    {!isCurrentUser ? (
                      <button
                        type="button"
                        onClick={() => {
                          setDeletingUser(u);
                          setErrorMsg(null);
                        }}
                        title="Supprimer l'utilisateur"
                        className="size-8 rounded-lg flex items-center justify-center text-slate-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-500/10 cursor-pointer"
                      >
                        <Trash2 className="size-3.5" />
                      </button>
                    ) : (
                      <div className="size-8" />
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {totalPages > 1 && (
        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious
                href="#"
                text="Précédent"
                onClick={(e) => {
                  e.preventDefault();
                  setCurrentPage((p) => Math.max(1, p - 1));
                }}
              />
            </PaginationItem>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <PaginationItem key={page}>
                <PaginationLink
                  href="#"
                  isActive={page === safePage}
                  onClick={(e) => {
                    e.preventDefault();
                    setCurrentPage(page);
                  }}
                >
                  {page}
                </PaginationLink>
              </PaginationItem>
            ))}
            <PaginationItem>
              <PaginationNext
                href="#"
                text="Suivant"
                onClick={(e) => {
                  e.preventDefault();
                  setCurrentPage((p) => Math.min(totalPages, p + 1));
                }}
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      )}

      {/* Modal Suppression */}
      {deletingUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
          <div className="w-full max-w-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-2xl space-y-5">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
              <h3 className="text-red-600 dark:text-red-400 font-bold text-base flex items-center gap-2">
                <Trash2 className="size-4" />
                Confirmer la suppression
              </h3>
              <button
                type="button"
                onClick={() => setDeletingUser(null)}
                className="text-slate-500 hover:text-slate-900 dark:hover:text-white rounded-lg p-1 cursor-pointer"
              >
                <X className="size-4" />
              </button>
            </div>

            {errorMsg && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 dark:bg-red-500/10 dark:border-red-500/20 dark:text-red-300 text-xs flex items-center gap-2">
                <AlertCircle className="size-4 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            <p className="text-slate-700 dark:text-slate-300 text-sm">
              Voulez-vous vraiment supprimer l&apos;utilisateur{" "}
              <strong className="text-slate-900 dark:text-white">
                {deletingUser.firstname} {deletingUser.lastname}
              </strong>{" "}
              ({deletingUser.email}) ?
            </p>

            <div className="pt-3 flex justify-end gap-2 border-t border-slate-200 dark:border-slate-800">
              <Button type="button" variant="outline" onClick={() => setDeletingUser(null)}>
                Annuler
              </Button>
              <Button
                type="button"
                disabled={loading}
                onClick={handleConfirmDelete}
                className="bg-red-600 hover:bg-red-700 text-white"
              >
                {loading ? "Suppression…" : "Supprimer définitivement"}
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Création */}
      {isCreateOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
          <div className="w-full max-w-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
              <div className="flex items-center gap-2.5">
                <div className="size-9 rounded-xl bg-[#836182]/10 border border-[#836182]/25 flex items-center justify-center text-[#836182]">
                  <UserPlus className="size-4" />
                </div>
                <div>
                  <h3 className="text-slate-900 dark:text-white font-bold text-base">
                    Ajouter un nouvel utilisateur
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Créez un compte membre, rédacteur ou administrateur
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsCreateOpen(false)}
                className="text-slate-500 hover:text-slate-900 dark:hover:text-white rounded-lg p-1 cursor-pointer"
              >
                <X className="size-4" />
              </button>
            </div>

            <FormValidationSummary fieldErrors={createFieldErrors} serverError={errorMsg} />

            <form onSubmit={handleCreateUser} noValidate className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label htmlFor="admin-create-firstname" className="text-slate-700 dark:text-slate-300 text-xs font-semibold">
                    Prénom <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="admin-create-firstname"
                    type="text"
                    value={createFirstname}
                    onChange={(e) => {
                      setCreateFirstname(e.target.value);
                      setCreateFieldErrors((prev) => clearFieldError(prev, "firstname"));
                    }}
                    aria-invalid={Boolean(createFieldErrors.firstname)}
                    aria-describedby={createFieldErrors.firstname ? "admin-create-firstname-error" : undefined}
                    placeholder="Marie"
                    required
                    className={fieldControlClass(Boolean(createFieldErrors.firstname), "h-10")}
                  />
                  <FormFieldError id="admin-create-firstname-error" message={createFieldErrors.firstname} />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="admin-create-lastname" className="text-slate-700 dark:text-slate-300 text-xs font-semibold">
                    Nom <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="admin-create-lastname"
                    type="text"
                    value={createLastname}
                    onChange={(e) => {
                      setCreateLastname(e.target.value);
                      setCreateFieldErrors((prev) => clearFieldError(prev, "lastname"));
                    }}
                    aria-invalid={Boolean(createFieldErrors.lastname)}
                    aria-describedby={createFieldErrors.lastname ? "admin-create-lastname-error" : undefined}
                    placeholder="Dupont"
                    required
                    className={fieldControlClass(Boolean(createFieldErrors.lastname), "h-10")}
                  />
                  <FormFieldError id="admin-create-lastname-error" message={createFieldErrors.lastname} />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label htmlFor="admin-create-email" className="text-slate-700 dark:text-slate-300 text-xs font-semibold">
                    Adresse e-mail <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="admin-create-email"
                    type="email"
                    value={createEmail}
                    onChange={(e) => {
                      setCreateEmail(e.target.value);
                      setCreateFieldErrors((prev) => clearFieldError(prev, "email"));
                    }}
                    aria-invalid={Boolean(createFieldErrors.email)}
                    aria-describedby={createFieldErrors.email ? "admin-create-email-error" : undefined}
                    placeholder="exemple@acceent.org"
                    required
                    className={fieldControlClass(Boolean(createFieldErrors.email), "h-10")}
                  />
                  <FormFieldError id="admin-create-email-error" message={createFieldErrors.email} />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="admin-create-telephone" className="text-slate-700 dark:text-slate-300 text-xs font-semibold">
                    Téléphone <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="admin-create-telephone"
                    type="tel"
                    value={createTelephone}
                    onChange={(e) => {
                      setCreateTelephone(e.target.value);
                      setCreateFieldErrors((prev) => clearFieldError(prev, "telephone"));
                    }}
                    aria-invalid={Boolean(createFieldErrors.telephone)}
                    aria-describedby={createFieldErrors.telephone ? "admin-create-telephone-error" : undefined}
                    placeholder="+221 77 123 45 67"
                    required
                    className={fieldControlClass(Boolean(createFieldErrors.telephone), "h-10")}
                  />
                  <FormFieldError id="admin-create-telephone-error" message={createFieldErrors.telephone} />
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="space-y-1.5">
                  <Label htmlFor="admin-create-age" className="text-slate-700 dark:text-slate-300 text-xs font-semibold">
                    Âge <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="admin-create-age"
                    type="number"
                    min={10}
                    max={120}
                    value={createAgeStr}
                    onChange={(e) => {
                      setCreateAgeStr(e.target.value);
                      setCreateFieldErrors((prev) => clearFieldError(prev, "age"));
                    }}
                    aria-invalid={Boolean(createFieldErrors.age)}
                    aria-describedby={createFieldErrors.age ? "admin-create-age-error" : undefined}
                    placeholder="24"
                    required
                    className={fieldControlClass(Boolean(createFieldErrors.age), "h-10")}
                  />
                  <FormFieldError id="admin-create-age-error" message={createFieldErrors.age} />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="admin-create-sexe" className="text-slate-700 dark:text-slate-300 text-xs font-semibold">
                    Sexe <span className="text-red-500">*</span>
                  </Label>
                  <select
                    id="admin-create-sexe"
                    value={createSexe}
                    onChange={(e) => {
                      setCreateSexe(e.target.value as "HOMME" | "FEMME");
                      setCreateFieldErrors((prev) => clearFieldError(prev, "sexe"));
                    }}
                    aria-invalid={Boolean(createFieldErrors.sexe)}
                    aria-describedby={createFieldErrors.sexe ? "admin-create-sexe-error" : undefined}
                    required
                    className={fieldSelectClass(Boolean(createFieldErrors.sexe), "px-2.5 text-xs")}
                  >
                    <option value="HOMME">Homme</option>
                    <option value="FEMME">Femme</option>
                  </select>
                  <FormFieldError id="admin-create-sexe-error" message={createFieldErrors.sexe} />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="admin-create-milieu" className="text-slate-700 dark:text-slate-300 text-xs font-semibold">
                    Milieu <span className="text-red-500">*</span>
                  </Label>
                  <select
                    id="admin-create-milieu"
                    value={createMilieu}
                    onChange={(e) => {
                      setCreateMilieu(e.target.value as "RURAL" | "URBAIN");
                      setCreateFieldErrors((prev) => clearFieldError(prev, "milieuResidence"));
                    }}
                    aria-invalid={Boolean(createFieldErrors.milieuResidence)}
                    aria-describedby={createFieldErrors.milieuResidence ? "admin-create-milieu-error" : undefined}
                    required
                    className={fieldSelectClass(Boolean(createFieldErrors.milieuResidence), "px-2.5 text-xs")}
                  >
                    <option value="URBAIN">Urbain</option>
                    <option value="RURAL">Rural</option>
                  </select>
                  <FormFieldError id="admin-create-milieu-error" message={createFieldErrors.milieuResidence} />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="admin-create-sdh" className="text-slate-700 dark:text-slate-300 text-xs font-semibold">
                    SDH <span className="text-red-500">*</span>
                  </Label>
                  <select
                    id="admin-create-sdh"
                    value={createSdh ? "OUI" : "NON"}
                    onChange={(e) => {
                      setCreateSdh(e.target.value === "OUI");
                      setCreateFieldErrors((prev) => clearFieldError(prev, "sdh"));
                    }}
                    aria-invalid={Boolean(createFieldErrors.sdh)}
                    aria-describedby={createFieldErrors.sdh ? "admin-create-sdh-error" : undefined}
                    required
                    className={fieldSelectClass(Boolean(createFieldErrors.sdh), "px-2.5 text-xs")}
                  >
                    <option value="NON">Non</option>
                    <option value="OUI">Oui</option>
                  </select>
                  <FormFieldError id="admin-create-sdh-error" message={createFieldErrors.sdh} />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div className="space-y-1.5">
                  <Label htmlFor="admin-create-password" className="text-slate-700 dark:text-slate-300 text-xs font-semibold">
                    Mot de passe initial <span className="text-red-500">*</span>
                  </Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-400 pointer-events-none" />
                    <Input
                      id="admin-create-password"
                      type={showCreatePassword ? "text" : "password"}
                      value={createPassword}
                      onChange={(e) => {
                        setCreatePassword(e.target.value);
                        setCreateFieldErrors((prev) => clearFieldError(prev, "password"));
                      }}
                      aria-invalid={Boolean(createFieldErrors.password)}
                      aria-describedby={createFieldErrors.password ? "admin-create-password-error" : undefined}
                      placeholder="A-z, 0-9, @$!%*?&"
                      required
                      className={fieldControlClass(Boolean(createFieldErrors.password), "h-10 pl-10 pr-10")}
                    />
                    <button
                      type="button"
                      onClick={() => setShowCreatePassword((prev) => !prev)}
                      aria-label={showCreatePassword ? "Masquer le mot de passe" : "Afficher le mot de passe"}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
                    >
                      {showCreatePassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                    </button>
                  </div>
                  <FormFieldError id="admin-create-password-error" message={createFieldErrors.password} />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="admin-create-role" className="text-slate-700 dark:text-slate-300 text-xs font-semibold">
                    Rôle attribué
                  </Label>
                  <select
                    id="admin-create-role"
                    value={createRole}
                    onChange={(e) => {
                      setCreateRole(e.target.value as "USER" | "AUTHOR" | "ADMIN");
                      setCreateFieldErrors((prev) => clearFieldError(prev, "role"));
                    }}
                    aria-invalid={Boolean(createFieldErrors.role)}
                    aria-describedby={createFieldErrors.role ? "admin-create-role-error" : undefined}
                    className={fieldSelectClass(Boolean(createFieldErrors.role), "px-3 text-xs")}
                  >
                    <option value="USER">USER (Membre classique)</option>
                    <option value="AUTHOR">AUTHOR (Rédacteur d&apos;articles)</option>
                    <option value="ADMIN">ADMIN (Administrateur complet)</option>
                  </select>
                  <FormFieldError id="admin-create-role-error" message={createFieldErrors.role} />
                </div>
              </div>

              <div className="pt-3 flex justify-end gap-2 border-t border-slate-200 dark:border-slate-800">
                <Button type="button" variant="outline" onClick={() => setIsCreateOpen(false)}>
                  Annuler
                </Button>
                <Button
                  type="submit"
                  disabled={loading}
                  className="bg-[#836182] hover:bg-[#6f4f6e] text-white cursor-pointer"
                >
                  {loading ? <Loader2 className="size-4 animate-spin mr-1.5" /> : <UserPlus className="size-4 mr-1.5" />}
                  {loading ? "Création…" : "Créer l'utilisateur"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal Consultation Profil & Gestion du Rôle */}
      {editingUser && (() => {
        const isEditingSelf = Boolean(
          currentUserEmail &&
            editingUser.email.toLowerCase() === currentUserEmail.toLowerCase()
        );

        return (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
            <div className="w-full max-w-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
                <h3 className="text-slate-900 dark:text-white font-bold text-base flex items-center gap-2">
                  <Eye className="size-4 text-[#836182]" />
                  Profil du membre
                </h3>
                <button
                  type="button"
                  onClick={() => setEditingUser(null)}
                  className="text-slate-500 hover:text-slate-900 dark:hover:text-white rounded-lg p-1 cursor-pointer"
                >
                  <X className="size-4" />
                </button>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 text-xs flex items-start gap-2">
                <Lock className="size-4 text-[#836182] shrink-0 mt-0.5" />
                <span>
                  Consultation uniquement : les informations personnelles du membre ne sont pas modifiables. Seul le rôle d&apos;accès peut être modifié.
                </span>
              </div>

              <FormValidationSummary fieldErrors={roleFieldErrors} serverError={errorMsg} />

              {/* Informations personnelles en lecture seule */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-800">
                  <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    Prénom &amp; Nom
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-slate-900 dark:text-white">
                    {editingUser.firstname} {editingUser.lastname}
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-800">
                  <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400 flex items-center justify-between">
                    <span>Adresse e-mail</span>
                    <Lock className="size-3 text-slate-400" aria-hidden />
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-slate-700 dark:text-slate-200 break-all">
                    {editingUser.email}
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-800">
                  <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    Téléphone
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-slate-900 dark:text-white">
                    {editingUser.telephone || "Non renseigné"}
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-800">
                  <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    Date d&apos;inscription
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-slate-900 dark:text-white">
                    {editingUser.createdAt}
                  </p>
                </div>

                <div className="sm:col-span-2 grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-800">
                    <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Âge</p>
                    <p className="mt-0.5 text-sm font-semibold text-slate-900 dark:text-white">
                      {editingUser.age} ans
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-800">
                    <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Sexe</p>
                    <p className="mt-0.5 text-sm font-semibold text-slate-900 dark:text-white">
                      {editingUser.sexe === "HOMME" ? "Homme" : "Femme"}
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-800">
                    <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Milieu</p>
                    <p className="mt-0.5 text-sm font-semibold text-slate-900 dark:text-white">
                      {editingUser.milieuResidence === "RURAL" ? "Rural" : "Urbain"}
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-800">
                    <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">SDH</p>
                    <p className="mt-0.5 text-sm font-semibold text-slate-900 dark:text-white">
                      {editingUser.sdh ? "Oui" : "Non"}
                    </p>
                  </div>
                </div>
              </div>

              <form onSubmit={handleSaveEdit} noValidate className="space-y-4 pt-2 border-t border-slate-200 dark:border-slate-800">
                <div className="space-y-1.5">
                  <Label htmlFor="admin-edit-role" className="text-slate-700 dark:text-slate-300 text-xs font-semibold">
                    Rôle d&apos;accès
                  </Label>
                  <select
                    id="admin-edit-role"
                    value={editRole}
                    disabled={isEditingSelf}
                    onChange={(e) => {
                      setEditRole(e.target.value as "USER" | "AUTHOR" | "ADMIN");
                      setRoleFieldErrors((prev) => clearFieldError(prev, "role"));
                    }}
                    aria-invalid={Boolean(roleFieldErrors.role)}
                    aria-describedby={roleFieldErrors.role ? "admin-edit-role-error" : undefined}
                    className={fieldSelectClass(
                      Boolean(roleFieldErrors.role),
                      "text-xs disabled:opacity-60 disabled:cursor-not-allowed"
                    )}
                  >
                    <option value="USER">USER (Membre)</option>
                    <option value="AUTHOR">AUTHOR (Rédacteur)</option>
                    <option value="ADMIN">ADMIN (Administrateur)</option>
                  </select>
                  <FormFieldError id="admin-edit-role-error" message={roleFieldErrors.role} />
                  {isEditingSelf && (
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      Vous ne pouvez pas modifier votre propre rôle administrateur.
                    </p>
                  )}
                </div>

                <div className="pt-3 flex justify-end gap-2 border-t border-slate-200 dark:border-slate-800">
                  <Button type="button" variant="outline" onClick={() => setEditingUser(null)}>
                    Fermer
                  </Button>
                  <Button
                    type="submit"
                    disabled={loading || isEditingSelf || editRole === editingUser.role}
                    className="bg-[#836182] hover:bg-[#6f4f6e] text-white"
                  >
                    {loading ? <Loader2 className="size-4 animate-spin mr-1.5" /> : <Save className="size-4 mr-1.5" />}
                    {loading ? "Sauvegarde…" : "Enregistrer le rôle"}
                  </Button>
                </div>
              </form>
            </div>
          </div>
        );
      })()}
    </div>
  );
}
