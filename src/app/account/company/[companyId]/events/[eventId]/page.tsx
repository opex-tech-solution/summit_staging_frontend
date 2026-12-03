"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Check,
  Clock3,
  Globe2,
  MapPin,
  Share2,
  Ticket,
  Users,
} from "lucide-react";

type EventDetails = {
  id: string;
  title: string;
  category: string;
  company: string;
  companySlug: string;
  companyLogo: string;
  companyColor: string;
  description: string;
  date: string;
  time: string;
  venue: string;
  address: string;
  format: "In person" | "Online" | "Hybrid";
  image: string;
  price: string;
  status: "Upcoming" | "Past";
  about: string;
  highlights: string[];
  agenda: { time: string; title: string; description: string }[];
  capacity: string;
  website: string;
};

const events: Record<string, EventDetails> = {
  "techpoint-build": {
    id: "techpoint-build",
    title: "Techpoint Build",
    category: "Conference",
    company: "Techpoint Africa",
    companySlug: "techpoint-africa",
    companyLogo: "T",
    companyColor: "#172f73",
    description:
      "A gathering for founders, technology professionals, investors, and the people building Africa's next generation of businesses.",
    date: "Date to be announced",
    time: "Time to be announced",
    venue: "Venue to be announced",
    address: "Nigeria",
    format: "In person",
    image:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=2200&q=85",
    price: "To be announced",
    status: "Upcoming",
    about:
      "Techpoint Build brings together people building technology businesses and shaping the African startup ecosystem. The event page provides a central place for attendees to discover the experience, learn about the host, and find registration information as it becomes available.",
    highlights: [
      "Technology and startup conversations",
      "Networking with founders and professionals",
      "Insights into business and innovation",
      "Connections across the African tech ecosystem",
    ],
    agenda: [
      {
        time: "Coming soon",
        title: "Opening session",
        description: "The event schedule will be published by the organiser.",
      },
      {
        time: "Coming soon",
        title: "Main sessions",
        description: "Speaker sessions and discussions will be announced.",
      },
      {
        time: "Coming soon",
        title: "Networking",
        description: "More information will be available closer to the event.",
      },
    ],
    capacity: "To be announced",
    website: "https://techpoint.africa",
  },

  "techpoint-inspired": {
    id: "techpoint-inspired",
    title: "Techpoint Inspired",
    category: "Technology",
    company: "Techpoint Africa",
    companySlug: "techpoint-africa",
    companyLogo: "T",
    companyColor: "#172f73",
    description:
      "Ideas, conversations, and perspectives from people shaping technology and business across Africa.",
    date: "Date to be announced",
    time: "Time to be announced",
    venue: "Venue to be announced",
    address: "Nigeria",
    format: "In person",
    image:
      "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=2200&q=85",
    price: "To be announced",
    status: "Upcoming",
    about:
      "Discover conversations about technology, business, and the ideas influencing Africa's future. The organiser will provide the confirmed programme and registration information when available.",
    highlights: [
      "Technology and business insights",
      "Perspectives from industry professionals",
      "Ideas shaping Africa's future",
      "Opportunities to connect with the community",
    ],
    agenda: [
      {
        time: "Coming soon",
        title: "Welcome",
        description: "The organiser will announce the opening programme.",
      },
      {
        time: "Coming soon",
        title: "Featured conversations",
        description: "Session topics and speakers will be announced.",
      },
      {
        time: "Coming soon",
        title: "Community networking",
        description: "Networking details will be announced.",
      },
    ],
    capacity: "To be announced",
    website: "https://techpoint.africa",
  },

  "community-meetup": {
    id: "community-meetup",
    title: "Tech Community Meetup",
    category: "Networking",
    company: "Techpoint Africa",
    companySlug: "techpoint-africa",
    companyLogo: "T",
    companyColor: "#172f73",
    description:
      "A community gathering for people interested in technology, entrepreneurship, and innovation.",
    date: "Past event",
    time: "Event completed",
    venue: "Lagos, Nigeria",
    address: "Lagos, Nigeria",
    format: "In person",
    image:
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=2200&q=85",
    price: "Not available",
    status: "Past",
    about:
      "This event is included as an example of how a completed event can be presented on Summits. Replace this content with the organiser's actual event information.",
    highlights: [
      "Community conversations",
      "Professional networking",
      "Technology discussions",
      "Shared learning",
    ],
    agenda: [],
    capacity: "Not available",
    website: "https://techpoint.africa",
  },
};

function createFallbackEvent(id: string): EventDetails {
  return {
    id,
    title: id
      .split("-")
      .filter(Boolean)
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" "),
    category: "Company event",
    company: "Your Company",
    companySlug: "",
    companyLogo: "C",
    companyColor: "#263a2a",
    description:
      "Discover this event, learn what to expect, and find the information you need before attending.",
    date: "Date to be announced",
    time: "Time to be announced",
    venue: "Venue to be announced",
    address: "Location to be announced",
    format: "In person",
    image:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=2200&q=85",
    price: "To be announced",
    status: "Upcoming",
    about:
      "The organiser will provide more information about this event, including its programme, venue, and registration details.",
    highlights: [
      "Event details from the organiser",
      "Information about the programme",
      "Opportunities to connect with attendees",
    ],
    agenda: [],
    capacity: "To be announced",
    website: "",
  };
}

export default function Page() {
  const params = useParams<{ eventid: string }>();
  const eventId = Array.isArray(params.eventid)
    ? params.eventid[0]
    : params.eventid;

  const event = events[eventId] ?? createFallbackEvent(eventId ?? "event");

  const [copied, setCopied] = useState(false);
  const [showRegistration, setShowRegistration] = useState(false);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  async function shareEvent() {
    try {
      if (navigator.share) {
        await navigator.share({
          title: event.title,
          text: event.description,
          url: window.location.href,
        });
        return;
      }

      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") {
        return;
      }

      try {
        await navigator.clipboard.writeText(window.location.href);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2200);
      } catch {
        setCopied(false);
      }
    }
  }

  function handleRegistration(eventForm: FormEvent<HTMLFormElement>) {
    eventForm.preventDefault();

    // Connect this form to the event registration API before production.
    setSubmitted(true);
  }

  return (
    <main className="min-h-screen bg-white font-[family-name:var(--font-montserrat)] text-[#172019]">
      {/* Navigation */}
      <header className="sticky top-0 z-40 border-b border-[#edf0eb] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <Link
            href={event.companySlug ? `/${event.companySlug}` : "/"}
            className="inline-flex items-center gap-3"
          >
            <div
              className="flex h-10 w-10 items-center justify-center rounded-xl text-lg font-extrabold text-white"
              style={{ backgroundColor: event.companyColor }}
            >
              {event.companyLogo}
            </div>

            <div>
              <p className="text-sm font-extrabold sm:text-base">
                {event.company}
              </p>
              <p className="mt-0.5 text-[10px] font-medium text-[#899186] sm:text-xs">
                Hosted on Summits
              </p>
            </div>
          </Link>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={shareEvent}
              className="inline-flex items-center gap-2 rounded-xl border border-[#e5e9e2] px-3 py-2.5 text-sm font-bold transition hover:bg-[#f8faf7] sm:px-4"
            >
              {copied ? <Check size={16} /> : <Share2 size={16} />}
              <span className="hidden sm:inline">
                {copied ? "Link copied" : "Share event"}
              </span>
            </button>

            <Link
              href={event.companySlug ? `/${event.companySlug}` : "/"}
              className="hidden items-center gap-2 rounded-xl bg-[#59F033] px-4 py-2.5 text-sm font-extrabold text-[#14230f] transition hover:bg-[#48df25] sm:inline-flex"
            >
              View company
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </header>

      {/* Event banner */}
      <section className="mx-auto max-w-[1440px] px-4 pt-5 sm:px-8 sm:pt-8 lg:px-12">
        <div className="relative h-[300px] overflow-hidden rounded-2xl bg-[#e9ede6] sm:h-[400px] sm:rounded-[28px] lg:h-[500px]">
          <img
            src={event.image}
            alt={`${event.title} event`}
            className="h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />

          <div className="absolute inset-x-5 bottom-6 sm:inset-x-9 sm:bottom-9 lg:inset-x-12 lg:bottom-12">
            <span className="inline-flex rounded-lg bg-white px-3 py-2 text-xs font-bold text-[#263a2a]">
              {event.category}
            </span>

            <h1 className="mt-4 max-w-4xl text-3xl font-extrabold leading-tight tracking-[-0.05em] text-white sm:text-5xl lg:text-6xl">
              {event.title}
            </h1>

            <p className="mt-3 max-w-2xl text-sm leading-7 text-white/85 sm:text-base">
              {event.description}
            </p>
          </div>
        </div>
      </section>

      {/* Event content */}
      <section className="mx-auto grid max-w-[1440px] gap-10 px-5 py-10 sm:px-8 sm:py-14 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-14 lg:px-12 lg:py-16">
        <div className="min-w-0">
          <Link
            href={event.companySlug ? `/${event.companySlug}` : "/"}
            className="inline-flex items-center gap-2 text-sm font-bold text-[#687163] transition hover:text-black"
          >
            <ArrowLeft size={16} />
            Back to {event.company}
          </Link>

          {/* Key details */}
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="flex gap-4 rounded-2xl border border-[#e5e9e2] p-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#effbea] text-[#287d20]">
                <CalendarDays size={21} />
              </div>
              <div>
                <p className="text-xs font-semibold text-[#899186]">
                  Event date
                </p>
                <p className="mt-1.5 text-sm font-extrabold">{event.date}</p>
              </div>
            </div>

            <div className="flex gap-4 rounded-2xl border border-[#e5e9e2] p-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#effbea] text-[#287d20]">
                <Clock3 size={21} />
              </div>
              <div>
                <p className="text-xs font-semibold text-[#899186]">
                  Event time
                </p>
                <p className="mt-1.5 text-sm font-extrabold">{event.time}</p>
              </div>
            </div>

            <div className="flex gap-4 rounded-2xl border border-[#e5e9e2] p-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#effbea] text-[#287d20]">
                {event.format === "Online" ? (
                  <Globe2 size={21} />
                ) : (
                  <MapPin size={21} />
                )}
              </div>
              <div>
                <p className="text-xs font-semibold text-[#899186]">
                  Event location
                </p>
                <p className="mt-1.5 text-sm font-extrabold">{event.venue}</p>
                <p className="mt-1 text-xs text-[#737b73]">{event.address}</p>
              </div>
            </div>

            <div className="flex gap-4 rounded-2xl border border-[#e5e9e2] p-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#effbea] text-[#287d20]">
                <Users size={21} />
              </div>
              <div>
                <p className="text-xs font-semibold text-[#899186]">
                  Attendance
                </p>
                <p className="mt-1.5 text-sm font-extrabold">
                  {event.capacity}
                </p>
                <p className="mt-1 text-xs text-[#737b73]">
                  Capacity information
                </p>
              </div>
            </div>
          </div>

          {/* About */}
          <div className="mt-12">
            <h2 className="text-2xl font-extrabold tracking-[-0.04em] sm:text-3xl">
              About this event
            </h2>

            <p className="mt-5 text-sm leading-8 text-[#626b5e] sm:text-base sm:leading-9">
              {event.about}
            </p>
          </div>

          {/* Highlights */}
          <div className="mt-12">
            <h2 className="text-2xl font-extrabold tracking-[-0.04em] sm:text-3xl">
              What to expect
            </h2>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {event.highlights.map((highlight) => (
                <div
                  key={highlight}
                  className="flex items-start gap-3 rounded-xl bg-[#f8faf7] p-4"
                >
                  <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#59F033] text-[#14230f]">
                    <Check size={14} />
                  </div>
                  <p className="text-sm font-semibold leading-6 text-[#465041]">
                    {highlight}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Agenda */}
          {event.agenda.length > 0 && (
            <div className="mt-12">
              <h2 className="text-2xl font-extrabold tracking-[-0.04em] sm:text-3xl">
                Event schedule
              </h2>

              <div className="mt-6">
                {event.agenda.map((item, index) => (
                  <div
                    key={`${item.title}-${index}`}
                    className="relative flex gap-4 pb-8 last:pb-0"
                  >
                    <div className="flex flex-col items-center">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#dce6d7] bg-white text-[#287d20]">
                        <CalendarDays size={17} />
                      </div>
                      {index < event.agenda.length - 1 && (
                        <div className="mt-2 w-px flex-1 bg-[#e5e9e2]" />
                      )}
                    </div>

                    <div className="pb-2">
                      <p className="text-xs font-bold text-[#39862c]">
                        {item.time}
                      </p>
                      <h3 className="mt-1.5 text-base font-extrabold">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-7 text-[#737b73]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Organiser */}
          <div className="mt-12 rounded-2xl border border-[#e5e9e2] p-5 sm:p-7">
            <p className="text-xs font-semibold text-[#899186]">
              EVENT ORGANISER
            </p>

            <div className="mt-4 flex items-center gap-4">
              <div
                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-xl font-extrabold text-white"
                style={{ backgroundColor: event.companyColor }}
              >
                {event.companyLogo}
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="text-base font-extrabold">{event.company}</h3>
                <p className="mt-1 text-sm text-[#737b73]">
                  Hosting this event on Summits
                </p>
              </div>

              {event.companySlug && (
                <Link
                  href={`/${event.companySlug}`}
                  aria-label={`View ${event.company} profile`}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#e5e9e2] transition hover:bg-[#f8faf7]"
                >
                  <ArrowUpRight size={18} />
                </Link>
              )}
            </div>

            <p className="mt-5 text-sm leading-7 text-[#737b73]">
              Learn more about the organiser, discover other events, and explore
              its community.
            </p>

            {event.website && (
              <a
                href={event.website}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 text-sm font-bold transition hover:text-[#39862c]"
              >
                Visit organiser website
                <ArrowUpRight size={15} />
              </a>
            )}
          </div>
        </div>

        {/* Registration card */}
        <aside className="lg:sticky lg:top-[96px] lg:self-start">
          <div className="overflow-hidden rounded-2xl border border-[#e5e9e2] bg-white">
            <div className="border-b border-[#edf0eb] p-6">
              <div className="flex items-center gap-2 text-xs font-bold text-[#39862c]">
                <span className="h-2 w-2 rounded-full bg-[#59F033]" />
                {event.status === "Upcoming"
                  ? "Event information"
                  : "Past event"}
              </div>

              <h2 className="mt-4 text-2xl font-extrabold tracking-[-0.04em]">
                {event.price}
              </h2>
              <p className="mt-2 text-sm leading-6 text-[#737b73]">
                {event.status === "Past"
                  ? "This event has ended. Explore the organiser's profile for other events."
                  : "Review the event information and contact the organiser for confirmed dates and registration details."}
              </p>

              {event.status === "Upcoming" && (
                <button
                  type="button"
                  onClick={() => setShowRegistration((previous) => !previous)}
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#59F033] px-5 py-3.5 text-sm font-extrabold text-[#14230f] transition hover:bg-[#48df25]"
                >
                  {showRegistration ? "Close form" : "Register interest"}
                  <ArrowRight size={17} />
                </button>
              )}

              {event.status === "Past" && event.companySlug && (
                <Link
                  href={`/${event.companySlug}`}
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#59F033] px-5 py-3.5 text-sm font-extrabold text-[#14230f] transition hover:bg-[#48df25]"
                >
                  Explore company events
                  <ArrowRight size={17} />
                </Link>
              )}
            </div>

            {showRegistration && event.status === "Upcoming" && (
              <div className="border-b border-[#edf0eb] p-6">
                {submitted ? (
                  <div className="py-4 text-center">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#effbea] text-[#287d20]">
                      <Check size={23} />
                    </div>
                    <h3 className="mt-4 text-lg font-extrabold">
                      Form preview complete
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-[#737b73]">
                      This demo has not saved your details. Connect the form to
                      your registration API to collect attendee information.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setFullName("");
                        setEmail("");
                      }}
                      className="mt-4 text-sm font-bold text-[#287d20]"
                    >
                      Enter details again
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleRegistration} className="space-y-4">
                    <div>
                      <h3 className="text-lg font-extrabold">
                        Register your interest
                      </h3>
                      <p className="mt-1 text-xs leading-5 text-[#737b73]">
                        Leave your details to preview the registration flow.
                      </p>
                    </div>

                    <div>
                      <label
                        htmlFor="fullName"
                        className="mb-2 block text-xs font-bold"
                      >
                        Full name
                      </label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        autoComplete="name"
                        required
                        value={fullName}
                        onChange={(value) => setFullName(value.target.value)}
                        placeholder="Enter your full name"
                        className="w-full rounded-xl border border-[#dfe5dc] px-3.5 py-3 text-sm outline-none transition placeholder:text-[#a0a69b] focus:border-[#59F033] focus:ring-2 focus:ring-[#59F033]/20"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="mb-2 block text-xs font-bold"
                      >
                        Email address
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        value={email}
                        onChange={(value) => setEmail(value.target.value)}
                        placeholder="you@example.com"
                        className="w-full rounded-xl border border-[#dfe5dc] px-3.5 py-3 text-sm outline-none transition placeholder:text-[#a0a69b] focus:border-[#59F033] focus:ring-2 focus:ring-[#59F033]/20"
                      />
                    </div>

                    <button
                      type="submit"
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#172019] px-4 py-3.5 text-sm font-bold text-white transition hover:bg-[#303c31]"
                    >
                      Continue
                      <ArrowRight size={16} />
                    </button>
                  </form>
                )}
              </div>
            )}

            <div className="space-y-5 p-6">
              <h3 className="text-sm font-extrabold">Event information</h3>

              <div className="flex gap-3">
                <CalendarDays
                  size={18}
                  className="mt-0.5 shrink-0 text-[#737b73]"
                />
                <div>
                  <p className="text-xs text-[#899186]">Date</p>
                  <p className="mt-1 text-sm font-bold">{event.date}</p>
                </div>
              </div>

              <div className="flex gap-3">
                <Clock3 size={18} className="mt-0.5 shrink-0 text-[#737b73]" />
                <div>
                  <p className="text-xs text-[#899186]">Time</p>
                  <p className="mt-1 text-sm font-bold">{event.time}</p>
                </div>
              </div>

              <div className="flex gap-3">
                <MapPin size={18} className="mt-0.5 shrink-0 text-[#737b73]" />
                <div>
                  <p className="text-xs text-[#899186]">Venue</p>
                  <p className="mt-1 text-sm font-bold">{event.venue}</p>
                  <p className="mt-1 text-xs leading-5 text-[#737b73]">
                    {event.address}
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <Ticket size={18} className="mt-0.5 shrink-0 text-[#737b73]" />
                <div>
                  <p className="text-xs text-[#899186]">Ticket price</p>
                  <p className="mt-1 text-sm font-bold">{event.price}</p>
                </div>
              </div>
            </div>
          </div>

          <p className="mt-4 px-2 text-xs leading-6 text-[#899186]">
            Event information is supplied by the organiser. Confirm the schedule
            and ticket availability before making plans.
          </p>
        </aside>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#edf0eb]">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-4 px-5 py-7 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-12">
          <div>
            <p className="text-sm font-extrabold">Summits</p>
            <p className="mt-1 text-xs text-[#899186]">
              Discover events. Find your community.
            </p>
          </div>

          <Link
            href={event.companySlug ? `/${event.companySlug}` : "/"}
            className="inline-flex items-center gap-2 text-sm font-bold text-[#626b5e] transition hover:text-black"
          >
            <ArrowLeft size={15} />
            Return to company profile
          </Link>

          <p className="text-xs text-[#899186]">
            © {new Date().getFullYear()} Summits
          </p>
        </div>
      </footer>
    </main>
  );
}
