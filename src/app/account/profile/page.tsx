"use client";

import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import Link from "next/link";
import Sidebar from "@/app/components/sidebar";
import {
  UserRound,
  Mail,
  MapPin,
  Camera,
  ShieldCheck,
  LockKeyhole,
  Save,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

type ProfileForm = {
  fullName: string;
  email: string;
  location: string;
};

const initialProfile: ProfileForm = {
  fullName: "",
  email: "",
  location: "",
};

const backendUrl = "http://localhost:4053";

export default function Profile() {
  const [profile, setProfile] = useState<ProfileForm>(initialProfile);
  const [avatar, setAvatar] = useState("");
  const [saving, setSaving] = useState(false);
  const [loadingProfile, setLoadingProfile] = useState(true);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"success" | "error">(
    "success"
  );

  const fileInputRef = useRef<HTMLInputElement>(null);

  function updateField(field: keyof ProfileForm, value: string) {
    setProfile((current) => ({
      ...current,
      [field]: value,
    }));

    setMessage("");
  }

  useEffect(() => {
    let cancelled = false;

    async function loadProfile() {
      try {
        const response = await fetch(`${backendUrl}/user/profile/get`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify({}),
        });

        if (response.status === 401) {
          window.location.href = "/authenticate/signin";
          return;
        }

        if (!response.ok) {
          throw new Error("We could not load your profile.");
        }

        const result = await response.json();
        const data = result.profile ?? result;

        if (cancelled) return;

        setProfile({
          fullName: data.full_name ?? "",
          email: data.email ?? data.manual_auth_credentials?.email ?? "",
          location: data.location ?? "",
        });

        setAvatar(data.profile_image ?? "");
      } catch (error) {
        if (!cancelled) {
          console.error("Load profile error:", error);
          setMessageType("error");
          setMessage(
            "We could not load your profile. Please refresh and try again."
          );
        }
      } finally {
        if (!cancelled) {
          setLoadingProfile(false);
        }
      }
    }

    void loadProfile();

    return () => {
      cancelled = true;
    };
  }, []);

  function handleAvatarChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setMessageType("error");
      setMessage("Please select a valid image.");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setMessageType("error");
      setMessage("Your profile image must be 5 MB or smaller.");
      event.target.value = "";
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      if (typeof reader.result === "string") {
        setAvatar(reader.result);
        setMessageType("success");
        setMessage(
          "Photo preview updated. Saving your profile does not upload the photo to the server."
        );
      }
    };

    reader.onerror = () => {
      setMessageType("error");
      setMessage("We could not load your image. Please try again.");
    };

    reader.readAsDataURL(file);
    event.target.value = "";
  }

  async function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setSaving(true);
    setMessage("");

    try {
      const response = await fetch(`${backendUrl}/user/profile/update`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({
          full_name: profile.fullName.trim(),
          email: profile.email.trim().toLowerCase(),
          location: profile.location.trim(),
        }),
      });

      if (response.status === 401) {
        window.location.href = "/authenticate/signin";
        return;
      }

      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          result.message || "We could not save your changes. Please try again."
        );
      }

      const data = result.profile;

      if (data) {
        setProfile({
          fullName: data.full_name ?? profile.fullName,
          email:
            data.email ?? data.manual_auth_credentials?.email ?? profile.email,
          location: data.location ?? profile.location,
        });
      }

      setMessageType("success");
      setMessage("Your profile changes have been saved successfully.");
    } catch (error) {
      console.error("Save profile error:", error);
      setMessageType("error");
      setMessage(
        error instanceof Error
          ? error.message
          : "We could not save your changes. Please try again."
      );
    } finally {
      setSaving(false);
    }
  }

  const inputClass =
    "mt-2 h-12 w-full rounded-xl border border-[#e4e7e0] bg-white px-4 text-sm text-[#20241e] outline-none transition placeholder:text-[#a0a49c] focus:border-[#59F033] focus:ring-2 focus:ring-[#59F033]/10";

  const labelClass = "text-sm font-medium text-[#343b31]";

  return (
    <div className="min-h-screen bg-white text-[#171917]">
      <Sidebar />

      <main
        className="
          min-h-screen min-w-0 bg-white
          px-4 pb-28 pt-6
          sm:px-6 sm:pt-8
          lg:ml-[250px] lg:px-10 lg:pb-10
          xl:px-12
        "
      >
        <div className="mx-auto w-full max-w-5xl">
          <Link
            href="/account/user"
            className="mb-6 inline-flex min-h-10 items-center gap-2 text-sm font-medium text-[#737970] transition hover:text-[#171917]"
          >
            <ArrowLeft size={16} />
            Back to dashboard
          </Link>

          <header className="mb-8 border-b border-[#eff0ed] pb-7">
            <p className="mb-2 text-sm font-medium text-[#737970]">
              Your account
            </p>

            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Profile settings
            </h1>

            <p className="mt-2 max-w-xl text-sm leading-6 text-[#737970] sm:text-base">
              Manage your personal information and how you experience Summits.
            </p>
          </header>

          {message && (
            <div
              role="status"
              className={`mb-6 flex items-start gap-3 rounded-xl border p-4 text-sm ${
                messageType === "success"
                  ? "border-[#d5edcd] bg-[#f1fbea] text-[#286b1d]"
                  : "border-red-200 bg-red-50 text-red-700"
              }`}
            >
              {messageType === "success" ? (
                <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
              ) : (
                <AlertCircle size={18} className="mt-0.5 shrink-0" />
              )}

              <p>{message}</p>
            </div>
          )}

          <form onSubmit={handleSave} className="space-y-6">
            <section className="overflow-hidden rounded-2xl border border-[#e8eae5] bg-white">
              <div className="border-b border-[#eff0ed] px-5 py-5 sm:px-7">
                <h2 className="text-lg font-semibold">Personal information</h2>

                <p className="mt-1 text-sm leading-5 text-[#737970]">
                  Your details help organizers identify your registrations.
                </p>
              </div>

              <div className="p-5 sm:p-7">
                <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center">
                  <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#e8eae5] bg-[#f1f3ee]">
                    {avatar ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={avatar}
                        alt="Profile preview"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <UserRound size={32} className="text-[#737970]" />
                    )}
                  </div>

                  <div className="min-w-0">
                    <p className="font-medium">Profile photo</p>

                    <p className="mt-1 text-xs leading-5 text-[#858a82]">
                      Choose a clear photo. Maximum file size: 5 MB.
                    </p>

                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleAvatarChange}
                      className="hidden"
                    />

                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="mt-3 inline-flex h-10 items-center gap-2 rounded-xl border border-[#e4e7e0] px-4 text-sm font-medium transition hover:bg-[#f7f8f5]"
                    >
                      <Camera size={16} />
                      Upload photo
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-x-5 gap-y-5 sm:grid-cols-2">
                  <div className="min-w-0 sm:col-span-2">
                    <label htmlFor="fullName" className={labelClass}>
                      Full name
                    </label>

                    <div className="relative">
                      <UserRound
                        size={17}
                        className="absolute left-4 top-[26px] text-[#858a82]"
                      />

                      <input
                        id="fullName"
                        name="full_name"
                        value={profile.fullName}
                        onChange={(event) =>
                          updateField("fullName", event.target.value)
                        }
                        placeholder="Enter your full name"
                        autoComplete="name"
                        required
                        className={`${inputClass} pl-11`}
                      />
                    </div>
                  </div>

                  <div className="min-w-0 sm:col-span-2">
                    <label htmlFor="email" className={labelClass}>
                      Email address
                    </label>

                    <div className="relative">
                      <Mail
                        size={17}
                        className="absolute left-4 top-[26px] text-[#858a82]"
                      />

                      <input
                        id="email"
                        name="email"
                        type="email"
                        value={profile.email}
                        onChange={(event) =>
                          updateField("email", event.target.value)
                        }
                        placeholder="you@example.com"
                        autoComplete="email"
                        required
                        className={`${inputClass} pl-11`}
                      />
                    </div>
                  </div>

                  <div className="min-w-0 sm:col-span-2">
                    <label htmlFor="location" className={labelClass}>
                      Location
                    </label>

                    <div className="relative">
                      <MapPin
                        size={17}
                        className="absolute left-4 top-[26px] text-[#858a82]"
                      />

                      <input
                        id="location"
                        name="location"
                        value={profile.location}
                        onChange={(event) =>
                          updateField("location", event.target.value)
                        }
                        placeholder="City, country"
                        autoComplete="address-level2"
                        className={`${inputClass} pl-11`}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section className="overflow-hidden rounded-2xl border border-[#e8eae5] bg-white">
              <div className="border-b border-[#eff0ed] px-5 py-5 sm:px-7">
                <h2 className="text-lg font-semibold">Account and security</h2>

                <p className="mt-1 text-sm text-[#737970]">
                  Manage access to your account.
                </p>
              </div>

              <div className="divide-y divide-[#eff0ed] px-5 sm:px-7">
                <div className="flex items-center justify-between gap-4 py-5">
                  <div className="flex min-w-0 items-start gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f1f3ee]">
                      <ShieldCheck size={18} className="text-[#343b31]" />
                    </span>

                    <div className="min-w-0">
                      <p className="text-sm font-medium">
                        Personal information
                      </p>

                      <p className="mt-1 text-xs leading-5 text-[#858a82]">
                        Keep your details accurate for event registrations.
                      </p>
                    </div>
                  </div>

                  <span className="shrink-0 text-xs text-[#858a82]">
                    Your profile
                  </span>
                </div>

                <Link
                  href="/account/user/settings"
                  className="flex items-center justify-between gap-4 py-5 transition hover:opacity-75"
                >
                  <div className="flex min-w-0 items-start gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f1f3ee]">
                      <LockKeyhole size={18} className="text-[#343b31]" />
                    </span>

                    <div className="min-w-0">
                      <p className="text-sm font-medium">Account settings</p>

                      <p className="mt-1 text-xs leading-5 text-[#858a82]">
                        Manage your wider account preferences.
                      </p>
                    </div>
                  </div>

                  <span className="shrink-0 text-sm text-[#737970]">
                    Manage
                  </span>
                </Link>
              </div>
            </section>

            <div className="flex flex-col-reverse gap-3 pb-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs leading-5 text-[#858a82]">
                Your profile information should be kept up to date.
              </p>

              <button
                type="submit"
                disabled={saving || loadingProfile}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#59F033] px-6 text-sm font-semibold text-[#142510] transition hover:bg-[#49dc27] disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Save size={17} />
                {loadingProfile
                  ? "Loading profile..."
                  : saving
                  ? "Saving..."
                  : "Save changes"}
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
