"use client";

import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import Link from "next/link";
import Sidebar from "@/app/components/sidebar";
import {
  UserRound,
  Mail,
  Phone,
  MapPin,
  Camera,
  ShieldCheck,
  Bell,
  LockKeyhole,
  Save,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  CalendarDays,
} from "lucide-react";

type ProfileForm = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  location: string;
  bio: string;
};

const initialProfile: ProfileForm = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  location: "",
  bio: "",
};

export default function Profile() {
  const [profile, setProfile] = useState<ProfileForm>(initialProfile);
  const [avatar, setAvatar] = useState("");
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [eventReminders, setEventReminders] = useState(true);
  const [saving, setSaving] = useState(false);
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
        setMessage("");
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
      // Dummy implementation. Connect your profile API later.

      setMessageType("success");
      setMessage(
        "Your changes are ready. Connect your profile API to save them permanently."
      );
    } catch {
      setMessageType("error");
      setMessage("We could not save your changes. Please try again.");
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
                  <div className="min-w-0">
                    <label htmlFor="firstName" className={labelClass}>
                      First name
                    </label>

                    <input
                      id="firstName"
                      value={profile.firstName}
                      onChange={(event) =>
                        updateField("firstName", event.target.value)
                      }
                      placeholder="Enter your first name"
                      autoComplete="given-name"
                      className={inputClass}
                    />
                  </div>

                  <div className="min-w-0">
                    <label htmlFor="lastName" className={labelClass}>
                      Last name
                    </label>

                    <input
                      id="lastName"
                      value={profile.lastName}
                      onChange={(event) =>
                        updateField("lastName", event.target.value)
                      }
                      placeholder="Enter your last name"
                      autoComplete="family-name"
                      className={inputClass}
                    />
                  </div>

                  <div className="min-w-0">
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
                        type="email"
                        value={profile.email}
                        onChange={(event) =>
                          updateField("email", event.target.value)
                        }
                        placeholder="you@example.com"
                        autoComplete="email"
                        className={`${inputClass} pl-11`}
                      />
                    </div>
                  </div>

                  <div className="min-w-0">
                    <label htmlFor="phone" className={labelClass}>
                      Phone number
                    </label>

                    <div className="relative">
                      <Phone
                        size={17}
                        className="absolute left-4 top-[26px] text-[#858a82]"
                      />

                      <input
                        id="phone"
                        type="tel"
                        value={profile.phone}
                        onChange={(event) =>
                          updateField("phone", event.target.value)
                        }
                        placeholder="Enter your phone number"
                        autoComplete="tel"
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

                  <div className="min-w-0 sm:col-span-2">
                    <label htmlFor="bio" className={labelClass}>
                      About you
                      <span className="ml-2 font-normal text-[#858a82]">
                        Optional
                      </span>
                    </label>

                    <textarea
                      id="bio"
                      value={profile.bio}
                      onChange={(event) =>
                        updateField("bio", event.target.value)
                      }
                      placeholder="Tell people a little about yourself..."
                      rows={4}
                      maxLength={300}
                      className="mt-2 w-full resize-y rounded-xl border border-[#e4e7e0] bg-white px-4 py-3 text-sm outline-none transition placeholder:text-[#a0a49c] focus:border-[#59F033] focus:ring-2 focus:ring-[#59F033]/10"
                    />

                    <p className="mt-1 text-right text-xs text-[#858a82]">
                      {profile.bio.length}/300
                    </p>
                  </div>
                </div>
              </div>
            </section>

            <section className="overflow-hidden rounded-2xl border border-[#e8eae5] bg-white">
              <div className="border-b border-[#eff0ed] px-5 py-5 sm:px-7">
                <h2 className="text-lg font-semibold">Notifications</h2>

                <p className="mt-1 text-sm text-[#737970]">
                  Choose which updates you want to receive.
                </p>
              </div>

              <div className="divide-y divide-[#eff0ed] px-5 sm:px-7">
                <div className="flex items-center justify-between gap-4 py-5">
                  <div className="flex min-w-0 items-start gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f1f3ee]">
                      <Bell size={18} className="text-[#343b31]" />
                    </span>

                    <div className="min-w-0">
                      <p className="text-sm font-medium">Email notifications</p>

                      <p className="mt-1 text-xs leading-5 text-[#858a82]">
                        Receive important updates about your account and events.
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    role="switch"
                    aria-checked={emailNotifications}
                    aria-label="Email notifications"
                    onClick={() => setEmailNotifications((current) => !current)}
                    className={`relative h-6 w-11 shrink-0 rounded-full transition ${
                      emailNotifications ? "bg-[#59F033]" : "bg-[#d9ddd5]"
                    }`}
                  >
                    <span
                      className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition ${
                        emailNotifications ? "left-[22px]" : "left-0.5"
                      }`}
                    />
                  </button>
                </div>

                <div className="flex items-center justify-between gap-4 py-5">
                  <div className="flex min-w-0 items-start gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f1f3ee]">
                      <CalendarDays size={18} className="text-[#343b31]" />
                    </span>

                    <div className="min-w-0">
                      <p className="text-sm font-medium">Event reminders</p>

                      <p className="mt-1 text-xs leading-5 text-[#858a82]">
                        Get reminders before events you have registered for.
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    role="switch"
                    aria-checked={eventReminders}
                    aria-label="Event reminders"
                    onClick={() => setEventReminders((current) => !current)}
                    className={`relative h-6 w-11 shrink-0 rounded-full transition ${
                      eventReminders ? "bg-[#59F033]" : "bg-[#d9ddd5]"
                    }`}
                  >
                    <span
                      className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition ${
                        eventReminders ? "left-[22px]" : "left-0.5"
                      }`}
                    />
                  </button>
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
                disabled={saving}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#59F033] px-6 text-sm font-semibold text-[#142510] transition hover:bg-[#49dc27] disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Save size={17} />
                {saving ? "Saving..." : "Save changes"}
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
