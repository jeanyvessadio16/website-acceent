"use client";

import { useState } from "react";
import {
  User,
  Mail,
  Lock,
  Phone,
  CheckCircle2,
  Loader2,
  Save,
  Eye,
  EyeOff,
} from "lucide-react";
import { updateProfileAction } from "@/actions/user";
import { updateProfileSchema } from "@/validation/user";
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

interface ProfileFormProps {
  initialUser: {
    firstname: string;
    lastname: string;
    email: string;
    role: string;
    age: number;
    sexe: "HOMME" | "FEMME";
    milieuResidence: "RURAL" | "URBAIN";
    telephone: string;
    sdh: boolean;
  };
}

export function ProfileForm({ initialUser }: ProfileFormProps) {
  const [firstname, setFirstname] = useState(initialUser.firstname);
  const [lastname, setLastname] = useState(initialUser.lastname);
  const [ageStr, setAgeStr] = useState(String(initialUser.age));
  const [sexe, setSexe] = useState<"HOMME" | "FEMME">(initialUser.sexe);
  const [milieuResidence, setMilieuResidence] = useState<"RURAL" | "URBAIN">(
    initialUser.milieuResidence
  );
  const [telephone, setTelephone] = useState(initialUser.telephone || "");
  const [sdh, setSdh] = useState<boolean>(initialUser.sdh);
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setSuccessMsg(null);
    setErrorMsg(null);
    setFieldErrors({});

    const trimmedAge = ageStr.trim();
    const parsedAge = trimmedAge === "" ? undefined : Number(trimmedAge);

    const payload = {
      firstname,
      lastname,
      age: parsedAge,
      sexe,
      milieuResidence,
      telephone: telephone.trim(),
      sdh,
      password: password || undefined,
    };

    const validation = updateProfileSchema.safeParse(payload);
    if (!validation.success) {
      setFieldErrors(extractZodFieldErrors(validation.error));
      focusFirstInvalidField(form);
      return;
    }

    setLoading(true);
    try {
      const res = await updateProfileAction(validation.data);
      if (res.success) {
        setSuccessMsg(res.message);
        setPassword("");
      } else {
        const mapped = applyServerActionErrors(res);
        setFieldErrors(mapped.fieldErrors);
        setErrorMsg(mapped.formError);
        if (Object.keys(mapped.fieldErrors).length > 0) {
          focusFirstInvalidField(form);
        }
      }
    } catch {
      setErrorMsg("Une erreur inattendue est survenue.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-6 shadow-xs">
      <div className="flex items-center gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
        <div className="size-10 rounded-full bg-gradient-to-br from-[#836182] to-[#a57da4] flex items-center justify-center text-white font-bold text-sm shadow-xs">
          {firstname[0] || "U"}
          {lastname[0] || ""}
        </div>
        <div>
          <h3 className="text-slate-900 dark:text-white font-bold text-base">
            Informations personnelles &amp; Profil
          </h3>
          <p className="text-slate-500 dark:text-slate-400 text-xs mt-0.5">
            Modifiez votre identité, vos coordonnées et votre profil socio-démographique
          </p>
        </div>
      </div>

      {successMsg && (
        <div
          role="status"
          className="flex items-start gap-2.5 p-4 rounded-xl border text-xs bg-emerald-50 border-emerald-200 text-emerald-800 dark:bg-emerald-500/10 dark:border-emerald-500/25 dark:text-emerald-300 animate-in fade-in slide-in-from-top-1 duration-150"
        >
          <CheckCircle2 className="size-4 shrink-0 mt-0.5" aria-hidden />
          <span>{successMsg}</span>
        </div>
      )}

      <FormValidationSummary fieldErrors={fieldErrors} serverError={errorMsg} />

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label htmlFor="profile-firstname" className="text-slate-700 dark:text-slate-300 text-xs font-semibold">
              Prénom <span className="text-red-500">*</span>
            </Label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-400 pointer-events-none" />
              <Input
                id="profile-firstname"
                type="text"
                value={firstname}
                onChange={(e) => {
                  setFirstname(e.target.value);
                  setFieldErrors((prev) => clearFieldError(prev, "firstname"));
                }}
                aria-invalid={Boolean(fieldErrors.firstname)}
                aria-describedby={fieldErrors.firstname ? "profile-firstname-error" : undefined}
                required
                className={fieldControlClass(Boolean(fieldErrors.firstname), "h-10 pl-10")}
              />
            </div>
            <FormFieldError id="profile-firstname-error" message={fieldErrors.firstname} />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="profile-lastname" className="text-slate-700 dark:text-slate-300 text-xs font-semibold">
              Nom <span className="text-red-500">*</span>
            </Label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-400 pointer-events-none" />
              <Input
                id="profile-lastname"
                type="text"
                value={lastname}
                onChange={(e) => {
                  setLastname(e.target.value);
                  setFieldErrors((prev) => clearFieldError(prev, "lastname"));
                }}
                aria-invalid={Boolean(fieldErrors.lastname)}
                aria-describedby={fieldErrors.lastname ? "profile-lastname-error" : undefined}
                required
                className={fieldControlClass(Boolean(fieldErrors.lastname), "h-10 pl-10")}
              />
            </div>
            <FormFieldError id="profile-lastname-error" message={fieldErrors.lastname} />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <Label htmlFor="profile-email" className="text-slate-700 dark:text-slate-300 text-xs font-semibold">
              Adresse e-mail
            </Label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-400 pointer-events-none" />
              <Input
                id="profile-email"
                type="email"
                value={initialUser.email}
                readOnly
                disabled
                aria-readonly="true"
                className="h-10 pl-10 pr-9 rounded-xl bg-slate-100 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 cursor-not-allowed"
              />
              <Lock className="absolute right-3 top-1/2 -translate-y-1/2 size-3.5 text-slate-400 pointer-events-none" aria-hidden />
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              L&apos;adresse e-mail ne peut plus être modifiée après la confirmation du compte.
            </p>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="profile-telephone" className="text-slate-700 dark:text-slate-300 text-xs font-semibold">
              Téléphone <span className="text-red-500">*</span>
            </Label>
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-400 pointer-events-none" />
              <Input
                id="profile-telephone"
                type="tel"
                value={telephone}
                onChange={(e) => {
                  setTelephone(e.target.value);
                  setFieldErrors((prev) => clearFieldError(prev, "telephone"));
                }}
                aria-invalid={Boolean(fieldErrors.telephone)}
                aria-describedby={fieldErrors.telephone ? "profile-telephone-error" : undefined}
                placeholder="+221 77 123 45 67"
                required
                className={fieldControlClass(Boolean(fieldErrors.telephone), "h-10 pl-10")}
              />
            </div>
            <FormFieldError id="profile-telephone-error" message={fieldErrors.telephone} />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <div className="space-y-1.5">
            <Label htmlFor="profile-age" className="text-slate-700 dark:text-slate-300 text-xs font-semibold">
              Âge <span className="text-red-500">*</span>
            </Label>
            <Input
              id="profile-age"
              type="number"
              min={10}
              max={120}
              step={1}
              value={ageStr}
              onChange={(e) => {
                setAgeStr(e.target.value);
                setFieldErrors((prev) => clearFieldError(prev, "age"));
              }}
              aria-invalid={Boolean(fieldErrors.age)}
              aria-describedby={fieldErrors.age ? "profile-age-error" : undefined}
              placeholder="22"
              required
              className={fieldControlClass(Boolean(fieldErrors.age), "h-10")}
            />
            <FormFieldError id="profile-age-error" message={fieldErrors.age} />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="profile-sexe" className="text-slate-700 dark:text-slate-300 text-xs font-semibold">
              Sexe <span className="text-red-500">*</span>
            </Label>
            <select
              id="profile-sexe"
              value={sexe}
              onChange={(e) => {
                setSexe(e.target.value as "HOMME" | "FEMME");
                setFieldErrors((prev) => clearFieldError(prev, "sexe"));
              }}
              aria-invalid={Boolean(fieldErrors.sexe)}
              aria-describedby={fieldErrors.sexe ? "profile-sexe-error" : undefined}
              required
              className={fieldSelectClass(Boolean(fieldErrors.sexe))}
            >
              <option value="HOMME">Homme</option>
              <option value="FEMME">Femme</option>
            </select>
            <FormFieldError id="profile-sexe-error" message={fieldErrors.sexe} />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="profile-milieu" className="text-slate-700 dark:text-slate-300 text-xs font-semibold">
              Milieu de résidence <span className="text-red-500">*</span>
            </Label>
            <select
              id="profile-milieu"
              value={milieuResidence}
              onChange={(e) => {
                setMilieuResidence(e.target.value as "RURAL" | "URBAIN");
                setFieldErrors((prev) => clearFieldError(prev, "milieuResidence"));
              }}
              aria-invalid={Boolean(fieldErrors.milieuResidence)}
              aria-describedby={fieldErrors.milieuResidence ? "profile-milieu-error" : undefined}
              required
              className={fieldSelectClass(Boolean(fieldErrors.milieuResidence))}
            >
              <option value="URBAIN">Urbain</option>
              <option value="RURAL">Rural</option>
            </select>
            <FormFieldError id="profile-milieu-error" message={fieldErrors.milieuResidence} />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="profile-sdh" className="text-slate-700 dark:text-slate-300 text-xs font-semibold">
              SDH (Handicap) <span className="text-red-500">*</span>
            </Label>
            <select
              id="profile-sdh"
              value={sdh ? "OUI" : "NON"}
              onChange={(e) => {
                setSdh(e.target.value === "OUI");
                setFieldErrors((prev) => clearFieldError(prev, "sdh"));
              }}
              aria-invalid={Boolean(fieldErrors.sdh)}
              aria-describedby={fieldErrors.sdh ? "profile-sdh-error" : undefined}
              required
              className={fieldSelectClass(Boolean(fieldErrors.sdh))}
            >
              <option value="NON">Non</option>
              <option value="OUI">Oui</option>
            </select>
            <FormFieldError id="profile-sdh-error" message={fieldErrors.sdh} />
          </div>
        </div>

        <div className="space-y-1.5 pt-3 border-t border-slate-200 dark:border-slate-800">
          <Label htmlFor="profile-password" className="text-slate-700 dark:text-slate-300 text-xs font-semibold">
            Nouveau mot de passe{" "}
            <span className="text-slate-400 font-normal">(optionnel)</span>
          </Label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-400 pointer-events-none" />
            <Input
              id="profile-password"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setFieldErrors((prev) => clearFieldError(prev, "password"));
              }}
              aria-invalid={Boolean(fieldErrors.password)}
              aria-describedby={fieldErrors.password ? "profile-password-error" : undefined}
              placeholder="Min. 8 caractères (A-z, 0-9, @$!%*?&)"
              className={fieldControlClass(Boolean(fieldErrors.password), "h-10 pl-10 pr-10")}
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? "Masquer le mot de passe" : "Afficher le mot de passe"}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
            >
              {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
            </button>
          </div>
          <FormFieldError id="profile-password-error" message={fieldErrors.password} />
        </div>

        <div className="pt-2 flex justify-end">
          <Button
            type="submit"
            disabled={loading}
            className="bg-[#836182] hover:bg-[#6f4f6e] text-white font-semibold shadow-xs px-5 cursor-pointer"
          >
            {loading ? (
              <>
                <Loader2 className="size-4 animate-spin mr-2" />
                Mise à jour…
              </>
            ) : (
              <>
                <Save className="size-4 mr-2" />
                Enregistrer
              </>
            )}
          </Button>
        </div>
      </form>
    </div>
  );
}
