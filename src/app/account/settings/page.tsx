"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import Sidebar from "@/app/components/sidebar";
import {
  ArrowLeft,
  Bell,
  ShieldCheck,
  LockKeyhole,
  Eye,
  EyeOff,
  Globe,
  Mail,
  Smartphone,
  Monitor,
  Save,
  CheckCircle2,
  AlertCircle,
  ChevronRight,
  UserRound,
  Trash2,
} from "lucide-react";

type Preferences = {
  emailUpdates: boolean;
  eventReminders: boolean;
  registrationUpdates: boolean;
  productUpdates: boolean;
  publicProfile: boolean;
  showAttendingEvents: boolean;
  twoFactorEnabled: boolean;
  language: string;
  timezone: string;
};

const initialPreferences: Preferences = {
  emailUpdates: true,
  eventReminders: true,
  registrationUpdates: true,
  productUpdates: false,
  publicProfile: false,
  showAttendingEvents: false,
  twoFactorEnabled: false,
  language: "en",
  timezone: "Africa/Lagos",
};

const inputClass =
  "mt-2 h-12 w-full rounded-xl border border-[#e5e7e3] bg-white px-4 text-sm text-[#171917] outline-none transition placeholder:text-[#a0a49c] focus:border-[#59F033] focus:ring-2 focus:ring-[#59F033]/20";

export default function Settings() {
  const [preferences, setPreferences] =
    useState<Preferences>(initialPreferences);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);

  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"success" | "error">(
    "success"
  );

  function updatePreference<K extends keyof Preferences>(
    key: K,
    value: Preferences[K]
  ) {
    setPreferences((current) => ({
      ...current,
      [key]: value,
    }));

    setMessage("");
  }

  async function handleSavePreferences(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setSaving(true);
    setMessage("");

    try {
      // Connect this handler to your preferences update API.
      setMessageType("success");
      setMessage(
        "Your preferences have been updated locally. Connect your settings API to save them permanently."
      );
    } catch {
      setMessageType("error");
      setMessage("We could not save your settings. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  function handlePasswordUpdate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");

    if (!currentPassword || !newPassword || !confirmPassword) {
      setMessageType("error");
      setMessage("Please complete all password fields.");
      return;
    }

    if (newPassword.length < 8) {
      setMessageType("error");
      setMessage("Your new password must contain at least 8 characters.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setMessageType("error");
      setMessage("Your new passwords do not match.");
      return;
    }

    setMessageType("success");
    setMessage(
      "Your password passed validation. Connect your password update API to change it securely."
    );

    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
  }

  function handleDeleteAccount() {
    setMessageType("error");
    setMessage(
      "Account deletion is not connected yet. A secure confirmation flow and backend endpoint are required."
    );

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  return (
    <div className="min-h-screen bg-white lg:flex">
      <Sidebar />

      <main className="min-w-0 flex-1 bg-white px-4 py-6 text-[#171917] sm:px-6 sm:py-8 lg:px-10">
        <div className="mx-auto max-w-5xl">
          <Link
            href="/account/user"
            className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-[#737970] transition hover:text-[#171917]"
          >
            <ArrowLeft size={16} />
            Back to dashboard
          </Link>

          <header className="mb-8 border-b border-[#eff0ed] pb-7">
            <p className="mb-2 text-sm font-medium text-[#737970]">
              Your account
            </p>

            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Settings
            </h1>

            <p className="mt-2 max-w-xl text-sm leading-6 text-[#737970] sm:text-base">
              Manage your preferences, privacy, and account security in one
              place.
            </p>
          </header>

          {message && (
            <div
              role="status"
              className={`mb-6 flex items-start gap-3 rounded-xl border p-4 text-sm ${
                messageType === "success"
                  ? "border-[#d5edcd] bg-[#f5fbf2] text-[#286b1d]"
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

          <form onSubmit={handleSavePreferences} className="space-y-6">
            {/* Notifications */}

            <SettingsSection
              icon={<Bell size={19} />}
              title="Notifications"
              description="Choose the updates you want to receive from Summits."
              iconBackground="bg-[#effbea]"
              iconColor="text-[#286b1d]"
            >
              <SettingSwitch
                icon={<Mail size={18} />}
                title="Email notifications"
                description="Receive important updates and announcements by email."
                checked={preferences.emailUpdates}
                onChange={(value) => updatePreference("emailUpdates", value)}
              />

              <SettingSwitch
                icon={<Bell size={18} />}
                title="Event reminders"
                description="Get reminders before events you have registered for."
                checked={preferences.eventReminders}
                onChange={(value) => updatePreference("eventReminders", value)}
              />

              <SettingSwitch
                icon={<CheckCircle2 size={18} />}
                title="Registration updates"
                description="Know when your registration or ticket status changes."
                checked={preferences.registrationUpdates}
                onChange={(value) =>
                  updatePreference("registrationUpdates", value)
                }
              />

              <SettingSwitch
                icon={<Globe size={18} />}
                title="Product updates"
                description="Hear about new features and improvements to Summits."
                checked={preferences.productUpdates}
                onChange={(value) => updatePreference("productUpdates", value)}
              />
            </SettingsSection>

            {/* Privacy */}

            <SettingsSection
              icon={<ShieldCheck size={19} />}
              title="Privacy"
              description="Choose what other people can see about you."
            >
              <SettingSwitch
                icon={<Eye size={18} />}
                title="Public profile"
                description="Allow other users to view your public profile information."
                checked={preferences.publicProfile}
                onChange={(value) => updatePreference("publicProfile", value)}
              />

              <SettingSwitch
                icon={<UserRound size={18} />}
                title="Show events you attend"
                description="Let others see events you have registered for."
                checked={preferences.showAttendingEvents}
                onChange={(value) =>
                  updatePreference("showAttendingEvents", value)
                }
              />
            </SettingsSection>

            {/* Regional preferences */}

            <SettingsSection
              icon={<Globe size={19} />}
              title="Regional preferences"
              description="Set how dates and times are displayed for you."
            >
              <div className="grid grid-cols-1 gap-6 p-5 sm:grid-cols-2 sm:p-7">
                <div>
                  <label
                    htmlFor="language"
                    className="text-sm font-medium text-[#343b31]"
                  >
                    Language
                  </label>

                  <select
                    id="language"
                    value={preferences.language}
                    onChange={(event) =>
                      updatePreference("language", event.target.value)
                    }
                    className={inputClass}
                  >
                    <option value="en">English</option>
                  </select>

                  <p className="mt-2 text-xs text-[#858a82]">
                    More languages can be added later.
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="timezone"
                    className="text-sm font-medium text-[#343b31]"
                  >
                    Time zone
                  </label>

                  <select
                    id="timezone"
                    value={preferences.timezone}
                    onChange={(event) =>
                      updatePreference("timezone", event.target.value)
                    }
                    className={inputClass}
                  >
                    <option value="Africa/Lagos">
                      West Africa Time (Lagos)
                    </option>
                    <option value="UTC">
                      Coordinated Universal Time (UTC)
                    </option>
                    <option value="Europe/London">United Kingdom</option>
                    <option value="America/New_York">Eastern Time (US)</option>
                  </select>
                </div>
              </div>
            </SettingsSection>

            <div className="flex justify-end pb-2">
              <button
                type="submit"
                disabled={saving}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#59F033] px-6 text-sm font-semibold text-[#142510] transition hover:bg-[#49dc27] disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Save size={17} />
                {saving ? "Saving..." : "Save preferences"}
              </button>
            </div>
          </form>

          {/* Security */}

          <section className="mb-6 overflow-hidden rounded-2xl border border-[#e8eae5] bg-white">
            <SectionHeader
              icon={<LockKeyhole size={19} />}
              title="Security"
              description="Keep your account secure."
            />

            <div className="p-5 sm:p-7">
              <form onSubmit={handlePasswordUpdate} className="space-y-5">
                <div>
                  <label
                    htmlFor="currentPassword"
                    className="text-sm font-medium text-[#343b31]"
                  >
                    Current password
                  </label>

                  <div className="relative">
                    <input
                      id="currentPassword"
                      type={showCurrentPassword ? "text" : "password"}
                      value={currentPassword}
                      onChange={(event) =>
                        setCurrentPassword(event.target.value)
                      }
                      autoComplete="current-password"
                      placeholder="Enter current password"
                      className={`${inputClass} pr-12`}
                    />

                    <button
                      type="button"
                      onClick={() =>
                        setShowCurrentPassword((current) => !current)
                      }
                      aria-label={
                        showCurrentPassword
                          ? "Hide current password"
                          : "Show current password"
                      }
                      className="absolute right-3 top-[22px] rounded-lg p-1.5 text-[#858a82] transition hover:bg-[#f5f6f3] hover:text-[#171917]"
                    >
                      {showCurrentPassword ? (
                        <EyeOff size={17} />
                      ) : (
                        <Eye size={17} />
                      )}
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="newPassword"
                      className="text-sm font-medium text-[#343b31]"
                    >
                      New password
                    </label>

                    <div className="relative">
                      <input
                        id="newPassword"
                        type={showNewPassword ? "text" : "password"}
                        value={newPassword}
                        onChange={(event) => setNewPassword(event.target.value)}
                        autoComplete="new-password"
                        placeholder="At least 8 characters"
                        className={`${inputClass} pr-12`}
                      />

                      <button
                        type="button"
                        onClick={() =>
                          setShowNewPassword((current) => !current)
                        }
                        aria-label={
                          showNewPassword
                            ? "Hide new password"
                            : "Show new password"
                        }
                        className="absolute right-3 top-[22px] rounded-lg p-1.5 text-[#858a82] transition hover:bg-[#f5f6f3] hover:text-[#171917]"
                      >
                        {showNewPassword ? (
                          <EyeOff size={17} />
                        ) : (
                          <Eye size={17} />
                        )}
                      </button>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="confirmPassword"
                      className="text-sm font-medium text-[#343b31]"
                    >
                      Confirm new password
                    </label>

                    <input
                      id="confirmPassword"
                      type={showNewPassword ? "text" : "password"}
                      value={confirmPassword}
                      onChange={(event) =>
                        setConfirmPassword(event.target.value)
                      }
                      autoComplete="new-password"
                      placeholder="Repeat new password"
                      className={inputClass}
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-[#e4e7e0] px-5 text-sm font-semibold text-[#343b31] transition hover:border-[#59F033] hover:bg-[#f8fff5]"
                >
                  <LockKeyhole size={16} />
                  Update password
                </button>
              </form>

              <div className="mt-7 border-t border-[#eff0ed] pt-2">
                <SettingSwitch
                  icon={<Smartphone size={18} />}
                  title="Two factor authentication"
                  description="Add another verification step when signing in. Activation requires backend support."
                  checked={preferences.twoFactorEnabled}
                  onChange={(value) =>
                    updatePreference("twoFactorEnabled", value)
                  }
                />
              </div>
            </div>
          </section>

          {/* Account management */}

          <section className="mb-6 overflow-hidden rounded-2xl border border-[#e8eae5] bg-white">
            <SectionHeader
              title="Account management"
              description="Manage your profile and account access."
            />

            <div className="divide-y divide-[#eff0ed]">
              <AccountLink
                href="/account/user/profile"
                icon={<UserRound size={18} />}
                title="Edit profile"
                description="Update your personal information."
              />

              <AccountLink
                href="/account/user"
                icon={<Monitor size={18} />}
                title="Back to dashboard"
                description="Return to your Summits account."
              />
            </div>
          </section>

          {/* Delete account */}

          <section className="mb-8 rounded-2xl border border-red-200 bg-white p-5 sm:p-7">
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-red-50">
                <Trash2 size={18} className="text-red-600" />
              </span>

              <div className="min-w-0 flex-1">
                <h2 className="text-base font-semibold text-[#171917]">
                  Delete account
                </h2>

                <p className="mt-1 max-w-xl text-sm leading-6 text-[#737970]">
                  Permanently deleting your account can affect your profile,
                  registrations, and access to tickets. This action requires
                  confirmation and secure server side processing.
                </p>

                <button
                  type="button"
                  onClick={handleDeleteAccount}
                  className="mt-4 inline-flex min-h-10 items-center justify-center gap-2 rounded-xl border border-red-200 px-4 text-sm font-semibold text-red-600 transition hover:bg-red-50"
                >
                  <Trash2 size={15} />
                  Delete account
                </button>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

type SectionHeaderProps = {
  icon?: ReactNode;
  title: string;
  description: string;
  iconBackground?: string;
  iconColor?: string;
};

function SectionHeader({
  icon,
  title,
  description,
  iconBackground = "bg-[#f1f3ee]",
  iconColor = "text-[#343b31]",
}: SectionHeaderProps) {
  return (
    <div className="border-b border-[#eff0ed] px-5 py-5 sm:px-7">
      <div className="flex items-start gap-3">
        {icon && (
          <span
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${iconBackground} ${iconColor}`}
          >
            {icon}
          </span>
        )}

        <div>
          <h2 className="text-lg font-semibold">{title}</h2>
          <p className="mt-1 text-sm leading-5 text-[#737970]">{description}</p>
        </div>
      </div>
    </div>
  );
}

type SettingsSectionProps = SectionHeaderProps & {
  children: ReactNode;
};

function SettingsSection({
  icon,
  title,
  description,
  iconBackground,
  iconColor,
  children,
}: SettingsSectionProps) {
  return (
    <section className="overflow-hidden rounded-2xl border border-[#e8eae5] bg-white">
      <SectionHeader
        icon={icon}
        title={title}
        description={description}
        iconBackground={iconBackground}
        iconColor={iconColor}
      />

      <div className="divide-y divide-[#eff0ed] px-5 sm:px-7">{children}</div>
    </section>
  );
}

type SettingSwitchProps = {
  icon: ReactNode;
  title: string;
  description: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
};

function SettingSwitch({
  icon,
  title,
  description,
  checked,
  onChange,
}: SettingSwitchProps) {
  return (
    <div className="flex items-center justify-between gap-4 py-5">
      <div className="flex min-w-0 items-start gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f5f6f3] text-[#343b31]">
          {icon}
        </span>

        <div className="min-w-0">
          <p className="text-sm font-medium text-[#171917]">{title}</p>
          <p className="mt-1 max-w-xl text-xs leading-5 text-[#858a82]">
            {description}
          </p>
        </div>
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={title}
        onClick={() => onChange(!checked)}
        className={`relative h-6 w-11 shrink-0 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#59F033] focus-visible:ring-offset-2 ${
          checked ? "bg-[#59F033]" : "bg-[#d9ddd5]"
        }`}
      >
        <span
          className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-all ${
            checked ? "left-[22px]" : "left-0.5"
          }`}
        />
      </button>
    </div>
  );
}

type AccountLinkProps = {
  href: string;
  icon: ReactNode;
  title: string;
  description: string;
};

function AccountLink({ href, icon, title, description }: AccountLinkProps) {
  return (
    <Link
      href={href}
      className="flex items-center justify-between gap-4 px-5 py-5 transition hover:bg-[#fafbf9] sm:px-7"
    >
      <div className="flex min-w-0 items-center gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f5f6f3] text-[#343b31]">
          {icon}
        </span>

        <div className="min-w-0">
          <p className="text-sm font-medium text-[#171917]">{title}</p>
          <p className="mt-1 text-xs text-[#858a82]">{description}</p>
        </div>
      </div>

      <ChevronRight size={18} className="shrink-0 text-[#858a82]" />
    </Link>
  );
}
