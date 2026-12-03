"use client";

import {
  useEffect,
  useState,
  type ChangeEvent,
  type FormEvent,
  type ReactNode,
} from "react";
import Link from "next/link";
import Sidebar from "@/app/components/sidebar";
import {
  ArrowLeft,
  Building2,
  Mail,
  CheckCircle2,
  LoaderCircle,
  AlertCircle,
  Upload,
  X,
} from "lucide-react";

const industries = [
  "Technology",
  "Finance",
  "Education",
  "Healthcare",
  "Media and Entertainment",
  "Marketing",
  "Consulting",
  "Manufacturing",
  "Retail and E-commerce",
  "Real Estate",
  "Hospitality and Tourism",
  "Agriculture",
  "Nonprofit",
  "Other",
];

type CompanyForm = {
  name: string;
  description: string;
  email: string;
  industry: string;
};

export default function CreateCompany() {
  const [form, setForm] = useState<CompanyForm>({
    name: "",
    description: "",
    email: "",
    industry: "",
  });

  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [logoPreview, setLogoPreview] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    return () => {
      if (logoPreview) {
        URL.revokeObjectURL(logoPreview);
      }
    };
  }, [logoPreview]);

  function updateField(field: keyof CompanyForm, value: string) {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [field]: "",
    }));

    setSubmitError("");
  }

  function handleLogoChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setErrors((previous) => ({
        ...previous,
        logo: "Choose a valid image file.",
      }));

      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setErrors((previous) => ({
        ...previous,
        logo: "The logo must be smaller than 5 MB.",
      }));

      event.target.value = "";
      return;
    }

    setLogoFile(file);
    setLogoPreview(URL.createObjectURL(file));

    setErrors((previous) => ({
      ...previous,
      logo: "",
    }));

    setSubmitError("");
  }

  function removeLogo() {
    setLogoFile(null);
    setLogoPreview("");

    setErrors((previous) => ({
      ...previous,
      logo: "",
    }));
  }

  function validateForm() {
    const nextErrors: Record<string, string> = {};

    if (!form.name.trim()) {
      nextErrors.name = "Enter your company name.";
    } else if (form.name.trim().length > 150) {
      nextErrors.name = "Company name must not exceed 150 characters.";
    }

    if (!form.description.trim()) {
      nextErrors.description = "Enter your company description.";
    }

    if (!form.email.trim()) {
      nextErrors.email = "Enter your company email.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = "Enter a valid email address.";
    }

    if (!form.industry) {
      nextErrors.industry = "Select your company's industry.";
    }

    setErrors(nextErrors);

    return Object.keys(nextErrors).length === 0;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitError("");

    if (!validateForm()) {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
      return;
    }

    setSubmitting(true);

    try {
      const data = new FormData();

      data.append("name", form.name.trim());
      data.append("description", form.description.trim());
      data.append("email", form.email.trim());
      data.append("industry", form.industry);

      if (logoFile) {
        data.append("logo", logoFile);
      }

      /*
       * Connect your company creation API here.
       *
       * The request is prepared as multipart/form-data because
       * the logo is an uploaded file.
       *
       * The backend should set owner_id using the authenticated
       * user and allow the schema to handle followers,
       * subscription defaults and creation_timestamp.
       *
       * No API endpoint has been provided yet, so this page
       * does not pretend that the company was saved.
       */

      console.info("Company form is ready to submit", {
        fields: [
          "name",
          "description",
          "email",
          "industry",
          ...(logoFile ? ["logo"] : []),
        ],
        multipartReady: true,
      });

      setSubmitError(
        "The form is valid, but the company creation API has not been connected yet."
      );
    } catch {
      setSubmitError("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-white font-[family-name:var(--font-montserrat)] text-[#172019]">
      <Sidebar accountType="company" />

      <main className="min-h-screen bg-white pb-12 lg:ml-[250px]">
        <div className="mx-auto max-w-[1000px] px-4 py-6 sm:px-6 lg:px-9 lg:py-9">
          <Link
            href="/dashboard/company"
            className="mb-7 inline-flex items-center gap-2 text-sm font-semibold text-[#747b74] transition hover:text-[#172019]"
          >
            <ArrowLeft size={17} />
            Back to dashboard
          </Link>

          <div className="mb-8">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#effbea] text-[#287d20]">
              <Building2 size={23} />
            </div>

            <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              Create your company
            </h1>

            <p className="mt-3 max-w-2xl text-sm leading-7 text-[#737b73]">
              Set up your company on Summits. Create your profile, host events
              and connect with your audience.
            </p>
          </div>

          {success ? (
            <div className="rounded-3xl border border-[#e5eae2] bg-white px-6 py-14 text-center sm:px-12">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#effbea] text-[#287d20]">
                <CheckCircle2 size={32} />
              </div>

              <h2 className="mt-6 text-2xl font-extrabold">Company created</h2>

              <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-[#737b73]">
                Your company has been created successfully.
              </p>

              <Link
                href="/dashboard/company"
                className="mt-7 inline-flex items-center justify-center rounded-xl bg-[#59F033] px-5 py-3 text-sm font-bold text-[#14230f] transition hover:bg-[#48df25]"
              >
                Go to dashboard
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <div className="space-y-6">
                <section className="overflow-hidden rounded-3xl border border-[#e5e7eb] bg-white">
                  <div className="border-b border-[#edf0ec] px-5 py-5 sm:px-7">
                    <h2 className="text-base font-extrabold">
                      Company identity
                    </h2>

                    <p className="mt-1 text-sm text-[#737b73]">
                      Add the name and logo people will recognize.
                    </p>
                  </div>

                  <div className="space-y-6 p-5 sm:p-7">
                    <Field label="Company name" required error={errors.name}>
                      <input
                        type="text"
                        value={form.name}
                        onChange={(event) =>
                          updateField("name", event.target.value)
                        }
                        placeholder="e.g. TechPoint Africa"
                        maxLength={150}
                        className={inputClass(Boolean(errors.name))}
                      />
                    </Field>

                    <Field
                      label="Company logo"
                      hint="Optional · PNG, JPG, WebP · Max 5 MB"
                      error={errors.logo}
                    >
                      <div className="flex flex-col gap-4 rounded-2xl border border-dashed border-[#d8dfd5] p-5 sm:flex-row sm:items-center">
                        <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-[#e5e7eb] bg-white">
                          {logoPreview ? (
                            <img
                              src={logoPreview}
                              alt="Company logo preview"
                              className="h-full w-full object-contain"
                            />
                          ) : (
                            <Building2 size={32} className="text-[#a1aaa0]" />
                          )}
                        </div>

                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-bold">
                            Upload your company logo
                          </p>

                          <p className="mt-1 text-xs leading-5 text-[#858b85]">
                            Choose an image from your device. Your selected logo
                            will be previewed here.
                          </p>

                          <div className="mt-3 flex flex-wrap gap-2">
                            <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#59F033] px-4 py-2.5 text-xs font-bold text-[#14230f] transition hover:bg-[#48df25]">
                              <Upload size={15} />

                              {logoFile
                                ? "Choose another file"
                                : "Choose logo file"}

                              <input
                                type="file"
                                accept="image/png,image/jpeg,image/webp,image/gif"
                                className="hidden"
                                onChange={handleLogoChange}
                              />
                            </label>

                            {logoFile && (
                              <button
                                type="button"
                                onClick={removeLogo}
                                className="inline-flex items-center gap-2 rounded-xl border border-[#e1e7de] px-4 py-2.5 text-xs font-bold transition hover:bg-[#f7f9f6]"
                              >
                                <X size={14} />
                                Remove
                              </button>
                            )}
                          </div>

                          {logoFile && (
                            <p className="mt-2 break-all text-xs text-[#737b73]">
                              {logoFile.name}
                            </p>
                          )}
                        </div>
                      </div>
                    </Field>
                  </div>
                </section>

                <section className="rounded-3xl border border-[#e5e7eb] bg-white">
                  <div className="border-b border-[#edf0ec] px-5 py-5 sm:px-7">
                    <h2 className="text-base font-extrabold">
                      Company details
                    </h2>

                    <p className="mt-1 text-sm text-[#737b73]">
                      Tell people what your company does.
                    </p>
                  </div>

                  <div className="space-y-6 p-5 sm:p-7">
                    <Field label="Industry" required error={errors.industry}>
                      <select
                        value={form.industry}
                        onChange={(event) =>
                          updateField("industry", event.target.value)
                        }
                        className={inputClass(Boolean(errors.industry))}
                      >
                        <option value="">Select an industry</option>

                        {industries.map((industry) => (
                          <option key={industry} value={industry}>
                            {industry}
                          </option>
                        ))}
                      </select>
                    </Field>

                    <Field
                      label="Company description"
                      required
                      error={errors.description}
                      hint={`${form.description.length}/1000 characters`}
                    >
                      <textarea
                        value={form.description}
                        onChange={(event) =>
                          updateField(
                            "description",
                            event.target.value.slice(0, 1000)
                          )
                        }
                        rows={6}
                        placeholder="Describe your company, the work you do and what people can expect from your organization."
                        className={`${inputClass(
                          Boolean(errors.description)
                        )} resize-y leading-6`}
                      />
                    </Field>
                  </div>
                </section>

                <section className="rounded-3xl border border-[#e5e7eb] bg-white">
                  <div className="border-b border-[#edf0ec] px-5 py-5 sm:px-7">
                    <h2 className="text-base font-extrabold">
                      Contact information
                    </h2>

                    <p className="mt-1 text-sm text-[#737b73]">
                      Provide the email address associated with your company.
                    </p>
                  </div>

                  <div className="p-5 sm:p-7">
                    <Field label="Company email" required error={errors.email}>
                      <div className="relative">
                        <Mail
                          size={17}
                          className="absolute left-3 top-1/2 -translate-y-1/2 text-[#929a91]"
                        />

                        <input
                          type="email"
                          value={form.email}
                          onChange={(event) =>
                            updateField("email", event.target.value)
                          }
                          placeholder="hello@yourcompany.com"
                          autoComplete="email"
                          className={`${inputClass(
                            Boolean(errors.email)
                          )} pl-10`}
                        />
                      </div>
                    </Field>
                  </div>
                </section>

                {submitError && (
                  <div
                    role="alert"
                    className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-900"
                  >
                    <AlertCircle size={19} className="mt-0.5 shrink-0" />

                    <p>{submitError}</p>
                  </div>
                )}

                <div className="flex flex-col gap-3 border-t border-[#e5e7eb] bg-white py-5 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs leading-5 text-[#858b85]">
                    Fields marked with * are required.
                  </p>

                  <div className="flex flex-col-reverse gap-3 sm:flex-row">
                    <Link
                      href="/dashboard/company"
                      className="inline-flex items-center justify-center rounded-xl border border-[#e1e7de] bg-white px-5 py-3 text-sm font-bold transition hover:bg-[#f7f9f6]"
                    >
                      Cancel
                    </Link>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#59F033] px-6 py-3 text-sm font-extrabold text-[#14230f] transition hover:bg-[#48df25] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {submitting ? (
                        <>
                          <LoaderCircle size={17} className="animate-spin" />
                          Creating company...
                        </>
                      ) : (
                        <>
                          <CheckCircle2 size={17} />
                          Create company
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </form>
          )}
        </div>
      </main>
    </div>
  );
}

function Field({
  label,
  required = false,
  error,
  hint,
  children,
}: {
  label: string;
  required?: boolean;
  error?: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <div className="min-w-0">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <label className="text-sm font-bold">
          {label}
          {required && <span className="ml-1 text-[#287d20]">*</span>}
        </label>

        {hint && <span className="text-[11px] text-[#929a91]">{hint}</span>}
      </div>

      {children}

      {error && (
        <p className="mt-2 text-xs font-medium text-red-600">{error}</p>
      )}
    </div>
  );
}

function inputClass(hasError: boolean) {
  return `w-full rounded-xl border bg-white px-3 py-3 text-sm text-[#172019] outline-none transition placeholder:text-[#a0a5a0] focus:border-[#a8d99b] focus:ring-2 focus:ring-[#59F033]/10 ${
    hasError ? "border-red-400" : "border-[#e3e8e1]"
  }`;
}
