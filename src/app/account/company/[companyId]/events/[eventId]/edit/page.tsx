"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  CalendarDays,
  Check,
  ChevronDown,
  Clock3,
  ImagePlus,
  MapPin,
  Save,
  Ticket,
  Trash2,
  Users,
  Video,
  X,
} from "lucide-react";

type EventForm = {
  title: string;
  category: string;
  description: string;
  date: string;
  startTime: string;
  endTime: string;
  venueType: "In person" | "Online" | "Hybrid";
  venue: string;
  address: string;
  meetingLink: string;
  ticketType: "Free" | "Paid";
  ticketPrice: string;
  capacity: string;
  registrationDeadline: string;
  banner: string;
  status: "Draft" | "Published";
};

const sampleEvents: Record<string, EventForm> = {
  "techpoint-build": {
    title: "Techpoint Build",
    category: "Conference",
    description:
      "A gathering for founders, technology professionals, investors, and the people building Africa's next generation of businesses.",
    date: "",
    startTime: "",
    endTime: "",
    venueType: "In person",
    venue: "",
    address: "Lagos, Nigeria",
    meetingLink: "",
    ticketType: "Free",
    ticketPrice: "0",
    capacity: "",
    registrationDeadline: "",
    banner:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1600&q=85",
    status: "Draft",
  },
  "techpoint-inspired": {
    title: "Techpoint Inspired",
    category: "Technology",
    description:
      "Ideas, conversations, and perspectives from people shaping technology and business across Africa.",
    date: "",
    startTime: "",
    endTime: "",
    venueType: "In person",
    venue: "",
    address: "Lagos, Nigeria",
    meetingLink: "",
    ticketType: "Free",
    ticketPrice: "0",
    capacity: "",
    registrationDeadline: "",
    banner:
      "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=1600&q=85",
    status: "Draft",
  },
};

const emptyEvent: EventForm = {
  title: "",
  category: "Conference",
  description: "",
  date: "",
  startTime: "",
  endTime: "",
  venueType: "In person",
  venue: "",
  address: "",
  meetingLink: "",
  ticketType: "Free",
  ticketPrice: "0",
  capacity: "",
  registrationDeadline: "",
  banner: "",
  status: "Draft",
};

const categories = [
  "Conference",
  "Workshop",
  "Networking",
  "Technology",
  "Business",
  "Education",
  "Community",
  "Entertainment",
  "Other",
];

const inputClass =
  "w-full rounded-xl border border-[#e3e8df] bg-white px-4 py-3 text-sm text-[#172019] outline-none transition placeholder:text-[#a0a69b] focus:border-[#59F033] focus:ring-2 focus:ring-[#59F033]/20";

const labelClass = "mb-2 block text-sm font-bold text-[#273025]";

export default function Edit() {
  const params = useParams<{ eventid: string }>();
  const router = useRouter();

  const eventId = Array.isArray(params.eventid)
    ? params.eventid[0]
    : params.eventid;

  const [form, setForm] = useState<EventForm>(() => ({
    ...(sampleEvents[eventId] ?? emptyEvent),
  }));

  const [activeSection, setActiveSection] = useState("details");
  const [savedMessage, setSavedMessage] = useState("");
  const [saving, setSaving] = useState(false);
  const [bannerPreview, setBannerPreview] = useState(form.banner);
  const [bannerFile, setBannerFile] = useState<File | null>(null);
  const [showDeleteConfirmation, setShowDeleteConfirmation] = useState(false);

  function updateField<K extends keyof EventForm>(
    field: K,
    value: EventForm[K]
  ) {
    setForm((previous) => ({ ...previous, [field]: value }));
    setSavedMessage("");
  }

  function handleBannerChange(file: File | undefined) {
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setSavedMessage("Please select a valid image file.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setSavedMessage("The banner image must be 5 MB or smaller.");
      return;
    }

    setBannerFile(file);
    setBannerPreview(URL.createObjectURL(file));
    setSavedMessage("");
  }

  async function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setSavedMessage("");

    try {
      /*
       * Connect this handler to your backend.
       *
       * Send the event fields and bannerFile to your event update API.
       * Do not treat this demo's local state as a persisted update.
       */

      await new Promise((resolve) => window.setTimeout(resolve, 350));

      setSavedMessage(
        "Preview only. Connect your event update API to save these changes."
      );
    } catch {
      setSavedMessage("Unable to save the event. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  function handlePublish() {
    setForm((previous) => ({ ...previous, status: "Published" }));
    setSavedMessage(
      "Preview only. Connect your event update API to publish this event."
    );
  }

  function handleDelete() {
    /*
     * Connect this action to your backend's event deletion endpoint.
     * No event is deleted by this frontend preview.
     */
    setShowDeleteConfirmation(false);
    setSavedMessage(
      "No event was deleted. Connect your event deletion API to enable this action."
    );
  }

  const sections = [
    { id: "details", label: "Event details" },
    { id: "schedule", label: "Date and time" },
    { id: "location", label: "Location" },
    { id: "tickets", label: "Tickets and registration" },
    { id: "banner", label: "Event banner" },
  ];

  return (
    <main className="min-h-screen bg-[#f8faf7] font-[family-name:var(--font-montserrat)] text-[#172019]">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-[#e7ebe4] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex min-h-[72px] max-w-[1440px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
          <div className="flex min-w-0 items-center gap-3">
            <Link
              href={`/company/${eventId}`}
              aria-label="Back to event"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#e5e9e2] transition hover:bg-[#f5f8f2]"
            >
              <ArrowLeft size={18} />
            </Link>

            <div className="min-w-0">
              <h1 className="truncate text-base font-extrabold sm:text-lg">
                Edit event
              </h1>
              <p className="mt-0.5 truncate text-xs text-[#818a7b]">
                {form.title || "Untitled event"}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <span
              className={`hidden rounded-lg px-3 py-2 text-xs font-bold sm:inline-flex ${
                form.status === "Published"
                  ? "bg-[#effbea] text-[#287d20]"
                  : "bg-[#f1f2ee] text-[#626b5e]"
              }`}
            >
              {form.status}
            </span>

            <button
              type="button"
              onClick={() => router.push(`/company/${eventId}`)}
              className="hidden rounded-xl border border-[#e3e8df] px-4 py-2.5 text-sm font-bold transition hover:bg-[#f8faf7] sm:inline-flex"
            >
              Cancel
            </button>

            <button
              type="submit"
              form="edit-event-form"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-xl bg-[#59F033] px-4 py-2.5 text-sm font-extrabold text-[#14230f] transition hover:bg-[#48df25] disabled:cursor-not-allowed disabled:opacity-60 sm:px-5"
            >
              <Save size={16} />
              <span>{saving ? "Saving..." : "Save changes"}</span>
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-[1440px] gap-8 px-5 py-7 sm:px-8 sm:py-9 lg:grid-cols-[230px_minmax(0,1fr)] lg:px-12 lg:py-10">
        {/* Section navigation */}
        <aside className="lg:sticky lg:top-[100px] lg:self-start">
          <p className="mb-3 px-3 text-xs font-bold uppercase tracking-wide text-[#899186]">
            Event settings
          </p>

          <nav className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
            {sections.map((section) => (
              <button
                key={section.id}
                type="button"
                onClick={() => {
                  setActiveSection(section.id);
                  document.getElementById(section.id)?.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                  });
                }}
                className={`shrink-0 rounded-xl px-3.5 py-3 text-left text-sm font-semibold transition lg:w-full ${
                  activeSection === section.id
                    ? "bg-[#eaf9e5] text-[#287d20]"
                    : "text-[#626b5e] hover:bg-white hover:text-[#172019]"
                }`}
              >
                {section.label}
              </button>
            ))}
          </nav>

          <div className="mt-8 hidden rounded-2xl border border-[#e5e9e2] bg-white p-4 lg:block">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#effbea] text-[#287d20]">
              <Check size={19} />
            </div>
            <p className="mt-4 text-sm font-extrabold">Keep your event clear</p>
            <p className="mt-2 text-xs leading-6 text-[#737b73]">
              Accurate dates, venue details, and ticket information help
              attendees plan ahead.
            </p>
          </div>
        </aside>

        {/* Form */}
        <form
          id="edit-event-form"
          onSubmit={handleSave}
          className="min-w-0 space-y-6"
        >
          {savedMessage && (
            <div
              role="status"
              className="rounded-xl border border-[#dfe8d9] bg-white px-4 py-3 text-sm leading-6 text-[#465041]"
            >
              {savedMessage}
            </div>
          )}

          {/* Event details */}
          <section
            id="details"
            className="scroll-mt-28 rounded-2xl border border-[#e5e9e2] bg-white p-5 sm:p-7"
          >
            <div className="mb-6">
              <h2 className="text-xl font-extrabold tracking-tight">
                Event details
              </h2>
              <p className="mt-2 text-sm leading-6 text-[#737b73]">
                Give attendees the essential information about your event.
              </p>
            </div>

            <div className="space-y-5">
              <div>
                <label htmlFor="title" className={labelClass}>
                  Event title <span className="text-red-500">*</span>
                </label>
                <input
                  id="title"
                  name="title"
                  required
                  maxLength={120}
                  value={form.title}
                  onChange={(event) => updateField("title", event.target.value)}
                  placeholder="Give your event a name"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="category" className={labelClass}>
                  Event category
                </label>
                <div className="relative">
                  <select
                    id="category"
                    name="category"
                    value={form.category}
                    onChange={(event) =>
                      updateField("category", event.target.value)
                    }
                    className={`${inputClass} appearance-none pr-10`}
                  >
                    {categories.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    size={17}
                    className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#737b73]"
                  />
                </div>
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between gap-3">
                  <label htmlFor="description" className={labelClass}>
                    Event description <span className="text-red-500">*</span>
                  </label>
                  <span className="text-xs text-[#899186]">
                    {form.description.length}/2000
                  </span>
                </div>
                <textarea
                  id="description"
                  name="description"
                  required
                  maxLength={2000}
                  rows={6}
                  value={form.description}
                  onChange={(event) =>
                    updateField("description", event.target.value)
                  }
                  placeholder="Describe the event, who should attend, and what people can expect."
                  className={`${inputClass} resize-y leading-7`}
                />
              </div>
            </div>
          </section>

          {/* Schedule */}
          <section
            id="schedule"
            className="scroll-mt-28 rounded-2xl border border-[#e5e9e2] bg-white p-5 sm:p-7"
          >
            <div className="mb-6 flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#effbea] text-[#287d20]">
                <CalendarDays size={20} />
              </div>
              <div>
                <h2 className="text-xl font-extrabold tracking-tight">
                  Date and time
                </h2>
                <p className="mt-2 text-sm leading-6 text-[#737b73]">
                  Set when your event begins and ends.
                </p>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="date" className={labelClass}>
                  Event date
                </label>
                <input
                  id="date"
                  name="date"
                  type="date"
                  value={form.date}
                  onChange={(event) => updateField("date", event.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="deadline" className={labelClass}>
                  Registration deadline
                </label>
                <input
                  id="deadline"
                  name="registrationDeadline"
                  type="date"
                  value={form.registrationDeadline}
                  onChange={(event) =>
                    updateField("registrationDeadline", event.target.value)
                  }
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="startTime" className={labelClass}>
                  Start time
                </label>
                <div className="relative">
                  <input
                    id="startTime"
                    name="startTime"
                    type="time"
                    value={form.startTime}
                    onChange={(event) =>
                      updateField("startTime", event.target.value)
                    }
                    className={`${inputClass} pl-10`}
                  />
                  <Clock3
                    size={17}
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#899186]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="endTime" className={labelClass}>
                  End time
                </label>
                <div className="relative">
                  <input
                    id="endTime"
                    name="endTime"
                    type="time"
                    value={form.endTime}
                    onChange={(event) =>
                      updateField("endTime", event.target.value)
                    }
                    className={`${inputClass} pl-10`}
                  />
                  <Clock3
                    size={17}
                    className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#899186]"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Location */}
          <section
            id="location"
            className="scroll-mt-28 rounded-2xl border border-[#e5e9e2] bg-white p-5 sm:p-7"
          >
            <div className="mb-6 flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#effbea] text-[#287d20]">
                <MapPin size={20} />
              </div>
              <div>
                <h2 className="text-xl font-extrabold tracking-tight">
                  Location
                </h2>
                <p className="mt-2 text-sm leading-6 text-[#737b73]">
                  Choose how people will attend your event.
                </p>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              {(
                [
                  {
                    value: "In person",
                    label: "In person",
                    description: "At a physical venue",
                    icon: MapPin,
                  },
                  {
                    value: "Online",
                    label: "Online",
                    description: "Join remotely",
                    icon: Video,
                  },
                  {
                    value: "Hybrid",
                    label: "Hybrid",
                    description: "Physical and online",
                    icon: Globe2Icon,
                  },
                ] as const
              ).map((option) => {
                const Icon = option.icon;
                const selected = form.venueType === option.value;

                return (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => updateField("venueType", option.value)}
                    className={`rounded-xl border p-4 text-left transition ${
                      selected
                        ? "border-[#59F033] bg-[#f6fff2] ring-1 ring-[#59F033]"
                        : "border-[#e3e8df] hover:bg-[#fafcf8]"
                    }`}
                  >
                    <Icon
                      size={20}
                      className={selected ? "text-[#287d20]" : "text-[#737b73]"}
                    />
                    <p className="mt-3 text-sm font-extrabold">
                      {option.label}
                    </p>
                    <p className="mt-1 text-xs leading-5 text-[#737b73]">
                      {option.description}
                    </p>
                  </button>
                );
              })}
            </div>

            {(form.venueType === "In person" ||
              form.venueType === "Hybrid") && (
              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="venue" className={labelClass}>
                    Venue name
                  </label>
                  <input
                    id="venue"
                    name="venue"
                    value={form.venue}
                    onChange={(event) =>
                      updateField("venue", event.target.value)
                    }
                    placeholder="e.g. Convention centre"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="address" className={labelClass}>
                    Venue address
                  </label>
                  <input
                    id="address"
                    name="address"
                    value={form.address}
                    onChange={(event) =>
                      updateField("address", event.target.value)
                    }
                    placeholder="Street, city, country"
                    className={inputClass}
                  />
                </div>
              </div>
            )}

            {(form.venueType === "Online" || form.venueType === "Hybrid") && (
              <div className="mt-5">
                <label htmlFor="meetingLink" className={labelClass}>
                  Online meeting link
                </label>
                <input
                  id="meetingLink"
                  name="meetingLink"
                  type="url"
                  value={form.meetingLink}
                  onChange={(event) =>
                    updateField("meetingLink", event.target.value)
                  }
                  placeholder="https://..."
                  className={inputClass}
                />
                <p className="mt-2 text-xs leading-5 text-[#899186]">
                  Avoid publishing private meeting links publicly. You can share
                  them with registered attendees instead.
                </p>
              </div>
            )}
          </section>

          {/* Tickets */}
          <section
            id="tickets"
            className="scroll-mt-28 rounded-2xl border border-[#e5e9e2] bg-white p-5 sm:p-7"
          >
            <div className="mb-6 flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#effbea] text-[#287d20]">
                <Ticket size={20} />
              </div>
              <div>
                <h2 className="text-xl font-extrabold tracking-tight">
                  Tickets and registration
                </h2>
                <p className="mt-2 text-sm leading-6 text-[#737b73]">
                  Configure ticket pricing and attendee limits.
                </p>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="ticketType" className={labelClass}>
                  Ticket type
                </label>
                <div className="relative">
                  <select
                    id="ticketType"
                    name="ticketType"
                    value={form.ticketType}
                    onChange={(event) => {
                      const value = event.target.value as "Free" | "Paid";
                      setForm((previous) => ({
                        ...previous,
                        ticketType: value,
                        ticketPrice:
                          value === "Free"
                            ? "0"
                            : previous.ticketPrice === "0"
                            ? ""
                            : previous.ticketPrice,
                      }));
                      setSavedMessage("");
                    }}
                    className={`${inputClass} appearance-none pr-10`}
                  >
                    <option value="Free">Free event</option>
                    <option value="Paid">Paid event</option>
                  </select>
                  <ChevronDown
                    size={17}
                    className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#737b73]"
                  />
                </div>
              </div>

              {form.ticketType === "Paid" && (
                <div>
                  <label htmlFor="ticketPrice" className={labelClass}>
                    Ticket price (NGN)
                  </label>
                  <input
                    id="ticketPrice"
                    name="ticketPrice"
                    type="number"
                    min="0"
                    step="0.01"
                    required
                    value={form.ticketPrice}
                    onChange={(event) =>
                      updateField("ticketPrice", event.target.value)
                    }
                    placeholder="e.g. 5000"
                    className={inputClass}
                  />
                </div>
              )}

              <div>
                <label htmlFor="capacity" className={labelClass}>
                  Maximum attendees
                </label>
                <input
                  id="capacity"
                  name="capacity"
                  type="number"
                  min="1"
                  value={form.capacity}
                  onChange={(event) =>
                    updateField("capacity", event.target.value)
                  }
                  placeholder="Leave blank for unlimited"
                  className={inputClass}
                />
              </div>
            </div>

            <div className="mt-6 rounded-xl bg-[#f8faf7] p-4">
              <div className="flex items-start gap-3">
                <Users size={19} className="mt-0.5 shrink-0 text-[#626b5e]" />
                <div>
                  <p className="text-sm font-bold">Registration capacity</p>
                  <p className="mt-1 text-xs leading-6 text-[#737b73]">
                    Set a maximum number of attendees if this event has limited
                    seating. Actual registration limits must also be enforced by
                    your backend.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Banner */}
          <section
            id="banner"
            className="scroll-mt-28 rounded-2xl border border-[#e5e9e2] bg-white p-5 sm:p-7"
          >
            <div className="mb-6">
              <h2 className="text-xl font-extrabold tracking-tight">
                Event banner
              </h2>
              <p className="mt-2 text-sm leading-6 text-[#737b73]">
                Choose the image visitors will see on your event page.
              </p>
            </div>

            <div className="overflow-hidden rounded-2xl border border-[#e3e8df] bg-[#f8faf7]">
              {bannerPreview ? (
                <div className="relative">
                  <img
                    src={bannerPreview}
                    alt="Event banner preview"
                    className="h-[220px] w-full object-cover sm:h-[300px]"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setBannerPreview("");
                      setBannerFile(null);
                      updateField("banner", "");
                    }}
                    className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-lg bg-white text-[#4d5849] shadow-sm transition hover:bg-[#f1f4ee]"
                    aria-label="Remove banner"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ) : (
                <label className="flex min-h-[220px] cursor-pointer flex-col items-center justify-center p-6 text-center sm:min-h-[260px]">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[#287d20]">
                    <ImagePlus size={25} />
                  </div>
                  <p className="mt-4 text-sm font-extrabold">
                    Upload your event banner
                  </p>
                  <p className="mt-2 text-xs text-[#737b73]">
                    JPG, PNG or WebP, up to 5 MB
                  </p>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    className="sr-only"
                    onChange={(event) =>
                      handleBannerChange(event.target.files?.[0])
                    }
                  />
                </label>
              )}
            </div>

            {bannerPreview && (
              <label className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#e3e8df] px-4 py-3 text-sm font-bold transition hover:bg-[#f8faf7]">
                <ImagePlus size={17} />
                Replace banner
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  className="sr-only"
                  onChange={(event) =>
                    handleBannerChange(event.target.files?.[0])
                  }
                />
              </label>
            )}
          </section>

          {/* Publishing */}
          <section className="rounded-2xl border border-[#e5e9e2] bg-white p-5 sm:p-7">
            <h2 className="text-xl font-extrabold tracking-tight">
              Publishing
            </h2>
            <p className="mt-2 text-sm leading-6 text-[#737b73]">
              Choose whether this event is a draft or ready to publish.
            </p>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {(
                [
                  {
                    value: "Draft",
                    title: "Save as draft",
                    description: "Keep working before making the event public.",
                  },
                  {
                    value: "Published",
                    title: "Published",
                    description:
                      "Mark the event as ready to be shown publicly.",
                  },
                ] as const
              ).map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => updateField("status", option.value)}
                  className={`rounded-xl border p-4 text-left transition ${
                    form.status === option.value
                      ? "border-[#59F033] bg-[#f6fff2] ring-1 ring-[#59F033]"
                      : "border-[#e3e8df] hover:bg-[#fafcf8]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-sm font-extrabold">{option.title}</p>
                    {form.status === option.value && (
                      <Check size={17} className="text-[#287d20]" />
                    )}
                  </div>
                  <p className="mt-2 text-xs leading-6 text-[#737b73]">
                    {option.description}
                  </p>
                </button>
              ))}
            </div>

            <div className="mt-6 flex flex-col gap-3 border-t border-[#edf0eb] pt-5 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="button"
                onClick={() => setShowDeleteConfirmation(true)}
                className="inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold text-[#b42318] transition hover:bg-[#fff1f0] sm:justify-start"
              >
                <Trash2 size={16} />
                Delete event
              </button>

              <div className="flex flex-col-reverse gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => router.push(`/company/${eventId}`)}
                  className="rounded-xl border border-[#e3e8df] px-5 py-3 text-sm font-bold transition hover:bg-[#f8faf7]"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#59F033] px-5 py-3 text-sm font-extrabold text-[#14230f] transition hover:bg-[#48df25] disabled:opacity-60"
                >
                  <Save size={16} />
                  {saving ? "Saving..." : "Save changes"}
                </button>
              </div>
            </div>
          </section>
        </form>
      </div>

      {/* Delete confirmation */}
      {showDeleteConfirmation && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          onClick={() => setShowDeleteConfirmation(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-title"
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl sm:p-7"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#fff1f0] text-[#b42318]">
                <Trash2 size={20} />
              </div>
              <button
                type="button"
                onClick={() => setShowDeleteConfirmation(false)}
                aria-label="Close dialog"
                className="rounded-lg p-2 text-[#737b73] hover:bg-[#f5f6f3]"
              >
                <X size={18} />
              </button>
            </div>

            <h2 id="delete-title" className="mt-5 text-xl font-extrabold">
              Delete this event?
            </h2>
            <p className="mt-3 text-sm leading-7 text-[#737b73]">
              This action should permanently remove the event and its associated
              data. In this frontend preview, no event will be deleted until you
              connect the backend action.
            </p>

            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={() => setShowDeleteConfirmation(false)}
                className="flex-1 rounded-xl border border-[#e3e8df] px-4 py-3 text-sm font-bold"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDelete}
                className="flex-1 rounded-xl bg-[#b42318] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#921c13]"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

function Globe2Icon({
  size = 20,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <span className={className}>
      <MapPin size={size} />
    </span>
  );
}
