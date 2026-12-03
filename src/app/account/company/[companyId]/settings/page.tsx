"use client";

import { useEffect, useRef, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Sidebar from "@/app/components/sidebar";
import {
  Building2,
  Globe,
  Mail,
  MapPin,
  Save,
  Trash2,
  ArrowLeft,
  CheckCircle2,
  X,
  AlertTriangle,
  AtSign,
  FileText,
  BriefcaseBusiness,
  Camera,
  Upload,
  ImagePlus,
  RotateCcw,
} from "lucide-react";

type Company = {
  name: string;
  username: string;
  category: string;
  description: string;
  email: string;
  website: string;
  location: string;
  status: "Active" | "Inactive";
  logo: string;
};

const dummyCompanies: Record<string, Company> = {
  "techpoint-africa": {
    name: "Techpoint Africa",
    username: "techpointafrica",
    category: "Technology",
    description:
      "Techpoint Africa is a technology media and events company connecting Africa's technology ecosystem through news, insights, and industry events.",
    email: "hello@techpoint.africa",
    website: "https://techpoint.africa",
    location: "Lagos, Nigeria",
    status: "Active",
    logo: "",
  },
  "creative-house": {
    name: "Creative House",
    username: "creativehouse",
    category: "Creative",
    description:
      "A creative community bringing designers, artists, and innovative thinkers together through experiences and events.",
    email: "hello@creativehouse.com",
    website: "https://creativehouse.com",
    location: "Lagos, Nigeria",
    status: "Active",
    logo: "",
  },
  "startup-circle": {
    name: "Startup Circle",
    username: "startupcircle",
    category: "Business",
    description:
      "A community for founders, entrepreneurs, and professionals to connect, share ideas, and build meaningful businesses.",
    email: "hello@startupcircle.com",
    website: "https://startupcircle.com",
    location: "Abuja, Nigeria",
    status: "Inactive",
    logo: "",
  },
};

const inputClass =
  "w-full rounded-xl border border-[#e5e7eb] bg-white px-4 py-3 text-sm text-[#171717] outline-none transition placeholder:text-[#a3a3a3] focus:border-[#59F033] focus:ring-2 focus:ring-[#59F033]/20";

const labelClass = "mb-2 block text-sm font-semibold text-[#262626]";

const MAX_LOGO_SIZE = 5 * 1024 * 1024;

export default function CompanySettingsPage() {
  const params = useParams<{ companyid: string }>();
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const companyId = params.companyid;

  const initialCompany: Company = dummyCompanies[companyId] ?? {
    name: "New Company",
    username: "newcompany",
    category: "Technology",
    description: "",
    email: "",
    website: "",
    location: "",
    status: "Active",
    logo: "",
  };

  const [company, setCompany] = useState<Company>(initialCompany);
  const [savedCompany, setSavedCompany] = useState<Company>(initialCompany);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteConfirmation, setDeleteConfirmation] = useState("");
  const [saved, setSaved] = useState(false);
  const [deleted, setDeleted] = useState(false);
  const [logoError, setLogoError] = useState("");

  const hasChanges = JSON.stringify(company) !== JSON.stringify(savedCompany);

  useEffect(() => {
    return () => {
      for (const logo of [company.logo, savedCompany.logo]) {
        if (logo.startsWith("blob:")) {
          URL.revokeObjectURL(logo);
        }
      }
    };
  }, [company.logo, savedCompany.logo]);

  function updateField<K extends keyof Company>(field: K, value: Company[K]) {
    setCompany((current) => ({
      ...current,
      [field]: value,
    }));
    setSaved(false);
  }

  function handleLogoSelection(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (!file) return;

    setLogoError("");

    if (!file.type.startsWith("image/")) {
      setLogoError("Please select a valid image file.");
      event.target.value = "";
      return;
    }

    if (file.size > MAX_LOGO_SIZE) {
      setLogoError("Your logo must be 5 MB or smaller.");
      event.target.value = "";
      return;
    }

    const previewUrl = URL.createObjectURL(file);

    setCompany((current) => ({
      ...current,
      logo: previewUrl,
    }));

    setSaved(false);
    event.target.value = "";
  }

  function removeLogo() {
    setCompany((current) => ({
      ...current,
      logo: "",
    }));
    setLogoError("");
    setSaved(false);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  function handleSave(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!company.name.trim() || !company.username.trim()) {
      return;
    }

    const updatedCompany: Company = {
      ...company,
      name: company.name.trim(),
      username: company.username.trim().replace(/^@/, ""),
      email: company.email.trim(),
      website: company.website.trim(),
      location: company.location.trim(),
    };

    setCompany(updatedCompany);
    setSavedCompany(updatedCompany);
    setSaved(true);
  }

  function handleDelete() {
    if (deleteConfirmation.trim() !== company.name) {
      return;
    }

    setDeleted(true);
    setShowDeleteModal(false);
  }

  if (deleted) {
    return (
      <div className="min-h-screen bg-white text-[#171717]">
        <Sidebar accountType="company" />

        <main className="flex min-h-screen items-center justify-center px-6 py-16 lg:ml-[250px]">
          <div className="w-full max-w-md text-center">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50">
              <Trash2 size={28} className="text-red-600" />
            </div>

            <h1 className="text-2xl font-bold tracking-tight">
              Company deleted
            </h1>

            <p className="mt-3 text-sm leading-6 text-[#737373]">
              {company.name} has been removed from this demo view. Since this
              page uses dummy data, nothing has been deleted from a database.
            </p>

            <button
              type="button"
              onClick={() => router.push("/account/company")}
              className="mt-7 rounded-xl bg-[#59F033] px-5 py-3 text-sm font-semibold text-[#14210f] shadow-[0_3px_0_#35a91b] transition hover:bg-[#4bda28] active:translate-y-[2px] active:shadow-none"
            >
              Back to companies
            </button>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-[#171717]">
      <Sidebar accountType="company" />

      <main className="min-h-screen bg-white px-4 pb-16 pt-8 sm:px-6 lg:ml-[250px] lg:px-10">
        <div className="mx-auto max-w-5xl">
          <button
            type="button"
            onClick={() => router.push(`/account/company/${companyId}`)}
            className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-[#737373] transition hover:text-[#171717]"
          >
            <ArrowLeft size={16} />
            Back to company overview
          </button>

          <div className="flex flex-col justify-between gap-5 border-b border-[#eeeeee] pb-7 sm:flex-row sm:items-center">
            <div>
              <div className="mb-2 flex items-center gap-2 text-sm text-[#737373]">
                <Building2 size={16} />
                Company workspace
              </div>

              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Company settings
              </h1>

              <p className="mt-2 max-w-xl text-sm leading-6 text-[#737373]">
                Manage your company logo, profile, contact details, and
                workspace.
              </p>
            </div>

            <div className="flex h-fit items-center gap-2 self-start rounded-full border border-[#e5e7eb] bg-white px-3 py-2 text-xs font-medium text-[#525252]">
              <span
                className={`h-2 w-2 rounded-full ${
                  company.status === "Active" ? "bg-[#59F033]" : "bg-[#a3a3a3]"
                }`}
              />
              {company.status}
            </div>
          </div>

          {saved && (
            <div className="mt-6 flex items-center gap-2 rounded-xl border border-[#d8f8cf] bg-[#f5fff2] px-4 py-3 text-sm text-[#276b19]">
              <CheckCircle2 size={18} />
              Your company changes have been saved in this demo.
            </div>
          )}

          <form onSubmit={handleSave} className="mt-8 space-y-8">
            <section className="overflow-hidden rounded-2xl border border-[#eaeaea] bg-white">
              <div className="border-b border-[#eeeeee] px-5 py-5 sm:px-7">
                <h2 className="text-lg font-bold">Company logo</h2>
                <p className="mt-1 text-sm text-[#737373]">
                  Upload the image people will recognise as your company brand.
                </p>
              </div>

              <div className="flex flex-col gap-6 px-5 py-6 sm:flex-row sm:items-center sm:px-7">
                <div className="flex h-28 w-28 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-[#e5e7eb] bg-[#f9faf9]">
                  {company.logo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={company.logo}
                      alt={`${company.name} logo preview`}
                      className="h-full w-full object-contain p-2"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-[#a3a3a3]">
                      <Building2 size={30} strokeWidth={1.5} />
                      <span className="text-xs">No logo</span>
                    </div>
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="text-sm font-semibold">
                    {company.name || "Your company"}
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-[#737373]">
                    Choose a square logo for the best appearance. PNG, JPG,
                    WEBP, and other browser supported image formats are
                    accepted, up to 5 MB.
                  </p>

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleLogoSelection}
                    className="hidden"
                    aria-label="Choose company logo"
                  />

                  <div className="mt-4 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#59F033] px-4 py-2.5 text-sm font-semibold text-[#14210f] shadow-[0_3px_0_#35a91b] transition hover:bg-[#4bda28] active:translate-y-[2px] active:shadow-none"
                    >
                      {company.logo ? (
                        <Camera size={16} />
                      ) : (
                        <Upload size={16} />
                      )}
                      {company.logo ? "Change logo" : "Upload logo"}
                    </button>

                    {company.logo && (
                      <button
                        type="button"
                        onClick={removeLogo}
                        className="inline-flex items-center gap-2 rounded-xl border border-[#e5e7eb] bg-white px-4 py-2.5 text-sm font-semibold text-[#525252] transition hover:bg-[#f9f9f9]"
                      >
                        <RotateCcw size={16} />
                        Remove logo
                      </button>
                    )}
                  </div>

                  {logoError && (
                    <p role="alert" className="mt-3 text-sm text-red-600">
                      {logoError}
                    </p>
                  )}
                </div>
              </div>
            </section>

            <section className="overflow-hidden rounded-2xl border border-[#eaeaea] bg-white">
              <div className="border-b border-[#eeeeee] px-5 py-5 sm:px-7">
                <h2 className="text-lg font-bold">Company profile</h2>
                <p className="mt-1 text-sm text-[#737373]">
                  Update the public information associated with your company.
                </p>
              </div>

              <div className="space-y-6 px-5 py-6 sm:px-7">
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label htmlFor="companyName" className={labelClass}>
                      Company name
                    </label>
                    <div className="relative">
                      <Building2
                        size={17}
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#a3a3a3]"
                      />
                      <input
                        id="companyName"
                        className={`${inputClass} pl-10`}
                        value={company.name}
                        onChange={(event) =>
                          updateField("name", event.target.value)
                        }
                        placeholder="Enter company name"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="username" className={labelClass}>
                      Company username
                    </label>
                    <div className="relative">
                      <AtSign
                        size={17}
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#a3a3a3]"
                      />
                      <input
                        id="username"
                        className={`${inputClass} pl-10`}
                        value={company.username}
                        onChange={(event) =>
                          updateField("username", event.target.value)
                        }
                        placeholder="companyusername"
                        required
                      />
                    </div>
                    <p className="mt-2 text-xs text-[#a3a3a3]">
                      Used to identify your company on Summits.
                    </p>
                  </div>

                  <div>
                    <label htmlFor="category" className={labelClass}>
                      Industry
                    </label>
                    <div className="relative">
                      <BriefcaseBusiness
                        size={17}
                        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#a3a3a3]"
                      />
                      <select
                        id="category"
                        className={`${inputClass} appearance-none pl-10`}
                        value={company.category}
                        onChange={(event) =>
                          updateField("category", event.target.value)
                        }
                      >
                        <option value="Technology">Technology</option>
                        <option value="Business">Business</option>
                        <option value="Creative">Creative</option>
                        <option value="Education">Education</option>
                        <option value="Finance">Finance</option>
                        <option value="Health">Health</option>
                        <option value="Media">Media</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="status" className={labelClass}>
                      Company status
                    </label>
                    <select
                      id="status"
                      className={inputClass}
                      value={company.status}
                      onChange={(event) =>
                        updateField(
                          "status",
                          event.target.value as Company["status"]
                        )
                      }
                    >
                      <option value="Active">Active</option>
                      <option value="Inactive">Inactive</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="description" className={labelClass}>
                    Company description
                  </label>
                  <div className="relative">
                    <FileText
                      size={17}
                      className="absolute left-3.5 top-4 text-[#a3a3a3]"
                    />
                    <textarea
                      id="description"
                      className={`${inputClass} min-h-[130px] resize-y pl-10`}
                      value={company.description}
                      onChange={(event) =>
                        updateField("description", event.target.value)
                      }
                      placeholder="Tell people about your company"
                      maxLength={500}
                    />
                  </div>
                  <p className="mt-2 text-right text-xs text-[#a3a3a3]">
                    {company.description.length}/500 characters
                  </p>
                </div>
              </div>
            </section>

            <section className="overflow-hidden rounded-2xl border border-[#eaeaea] bg-white">
              <div className="border-b border-[#eeeeee] px-5 py-5 sm:px-7">
                <h2 className="text-lg font-bold">Contact information</h2>
                <p className="mt-1 text-sm text-[#737373]">
                  Keep your company contact details up to date.
                </p>
              </div>

              <div className="grid gap-6 px-5 py-6 sm:grid-cols-2 sm:px-7">
                <div>
                  <label htmlFor="email" className={labelClass}>
                    Company email
                  </label>
                  <div className="relative">
                    <Mail
                      size={17}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#a3a3a3]"
                    />
                    <input
                      id="email"
                      type="email"
                      className={`${inputClass} pl-10`}
                      value={company.email}
                      onChange={(event) =>
                        updateField("email", event.target.value)
                      }
                      placeholder="hello@company.com"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="website" className={labelClass}>
                    Website
                  </label>
                  <div className="relative">
                    <Globe
                      size={17}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#a3a3a3]"
                    />
                    <input
                      id="website"
                      type="url"
                      className={`${inputClass} pl-10`}
                      value={company.website}
                      onChange={(event) =>
                        updateField("website", event.target.value)
                      }
                      placeholder="https://company.com"
                    />
                  </div>
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="location" className={labelClass}>
                    Location
                  </label>
                  <div className="relative">
                    <MapPin
                      size={17}
                      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#a3a3a3]"
                    />
                    <input
                      id="location"
                      className={`${inputClass} pl-10`}
                      value={company.location}
                      onChange={(event) =>
                        updateField("location", event.target.value)
                      }
                      placeholder="City, Country"
                    />
                  </div>
                </div>
              </div>
            </section>

            <div className="flex flex-col-reverse justify-between gap-4 sm:flex-row sm:items-center">
              <p className="text-xs text-[#a3a3a3]">
                Changes are temporary and reset when the page reloads.
              </p>

              <button
                type="submit"
                disabled={!hasChanges}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#59F033] px-5 py-3 text-sm font-semibold text-[#14210f] shadow-[0_3px_0_#35a91b] transition hover:bg-[#4bda28] active:translate-y-[2px] active:shadow-none disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none"
              >
                <Save size={17} />
                Save changes
              </button>
            </div>
          </form>

          <section className="mt-12 overflow-hidden rounded-2xl border border-red-200 bg-white">
            <div className="border-b border-red-100 px-5 py-5 sm:px-7">
              <div className="flex items-center gap-2">
                <Trash2 size={18} className="text-red-600" />
                <h2 className="text-lg font-bold">Delete company</h2>
              </div>
              <p className="mt-1 text-sm leading-6 text-[#737373]">
                Remove this company from the current demo view. This action
                cannot be undone in the current page state.
              </p>
            </div>

            <div className="flex flex-col justify-between gap-5 px-5 py-6 sm:flex-row sm:items-center sm:px-7">
              <div>
                <p className="text-sm font-semibold">{company.name}</p>
                <p className="mt-1 text-xs text-[#737373]">
                  No database is connected.
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  setDeleteConfirmation("");
                  setShowDeleteModal(true);
                }}
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-red-200 bg-white px-4 py-3 text-sm font-semibold text-red-600 transition hover:border-red-300 hover:bg-red-50"
              >
                <Trash2 size={16} />
                Delete company
              </button>
            </div>
          </section>
        </div>
      </main>

      {showDeleteModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 px-4 py-6">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-title"
            className="w-full max-w-md rounded-2xl border border-[#eeeeee] bg-white p-6 shadow-2xl sm:p-7"
          >
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-red-50">
              <AlertTriangle size={23} className="text-red-600" />
            </div>

            <h2 id="delete-title" className="text-xl font-bold">
              Delete {company.name}?
            </h2>

            <p className="mt-3 text-sm leading-6 text-[#737373]">
              Type the company name exactly as shown to confirm deletion.
            </p>

            <div className="mt-4 rounded-xl border border-[#eeeeee] bg-[#fafafa] px-4 py-3">
              <p className="text-sm font-semibold">{company.name}</p>
            </div>

            <label
              htmlFor="deleteConfirmation"
              className="mb-2 mt-5 block text-sm font-semibold"
            >
              Company name
            </label>

            <input
              id="deleteConfirmation"
              className={inputClass}
              value={deleteConfirmation}
              onChange={(event) => setDeleteConfirmation(event.target.value)}
              placeholder="Type company name to confirm"
              autoComplete="off"
            />

            {deleteConfirmation.length > 0 &&
              deleteConfirmation.trim() !== company.name && (
                <p className="mt-2 text-xs text-red-600">
                  The name does not match.
                </p>
              )}

            <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setShowDeleteModal(false)}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#e5e7eb] px-4 py-3 text-sm font-semibold text-[#525252] transition hover:bg-[#f9f9f9]"
              >
                <X size={16} />
                Cancel
              </button>

              <button
                type="button"
                disabled={deleteConfirmation.trim() !== company.name}
                onClick={handleDelete}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Trash2 size={16} />
                Confirm delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
