"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  CalendarDays,
  Clock3,
  MapPin,
  Users,
  Bookmark,
  Share2,
  Heart,
  Check,
  Ticket,
  Building2,
  Globe,
  ChevronRight,
  Sparkles,
  CalendarPlus,
  ShieldCheck,
} from "lucide-react";

import Footer from "@/app/components/footer";

const event = {
  title: "The Future of Digital Experiences",
  category: "Technology",
  date: "Saturday, December 12, 2026",
  time: "10:00 AM",
  endTime: "4:00 PM",
  venue: "Landmark Event Centre",
  location: "Victoria Island, Lagos, Nigeria",
  type: "In person",
  price: "₦15,000",
  capacity: 500,
  attendees: 284,
  image: "/images/event-banner.jpg",
  slug: "future-of-digital-experiences",
  description:
    "Join a community of creatives, founders, developers, and digital thinkers exploring what comes next. Discover fresh ideas, meet people building exciting things, and leave with practical insights you can put to work.",
  highlights: [
    "Meet founders, creatives, and industry professionals",
    "Discover emerging technology and digital trends",
    "Join practical sessions and conversations",
    "Build meaningful connections with other attendees",
  ],
};

const company = {
  name: "OPEX Consulting",
  slug: "opex-consulting",
  description:
    "Helping businesses build better systems, embrace innovation, and create meaningful experiences.",
  logo: "/images/logo.png",
  website: "https://opexconsult.com",
  followers: "2.4k",
};

const attendees = [
  { initials: "AK", color: "bg-purple-100 text-purple-700" },
  { initials: "TO", color: "bg-orange-100 text-orange-700" },
  { initials: "MI", color: "bg-blue-100 text-blue-700" },
  { initials: "JO", color: "bg-pink-100 text-pink-700" },
  { initials: "DE", color: "bg-green-100 text-green-700" },
];

export default function EventDetailsPage() {
  const [isFollowing, setIsFollowing] = useState(false);
  const [isInterested, setIsInterested] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [showShareMessage, setShowShareMessage] = useState(false);

  const attendeeCount = event.attendees + (isInterested ? 1 : 0);

  async function handleShare() {
    const url = window.location.href;

    try {
      if (navigator.share) {
        await navigator.share({
          title: event.title,
          text: event.description,
          url,
        });
      } else {
        await navigator.clipboard.writeText(url);
        setShowShareMessage(true);
        window.setTimeout(() => setShowShareMessage(false), 2000);
      }
    } catch {
      // Sharing was cancelled or is unavailable.
    }
  }

  return (
    <main className="min-h-screen overflow-hidden bg-white text-[#111827]">
      {/* Navigation */}
      <nav className="relative z-20 border-b border-gray-100 bg-white">
        <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
          <Link
            href="/"
            aria-label="Summits home"
            className="flex shrink-0 items-center gap-2"
          >
            <Image
              src="/images/logo.png"
              alt="Summits logo"
              width={90}
              height={32}
              priority
              className="h-auto w-[75px] object-contain brightness-0 blur-[0.5px] sm:w-[90px]"
            />

            <span className="text-lg font-extrabold tracking-tight text-black sm:text-xl">
              Summits
            </span>
          </Link>

          <div className="hidden items-center gap-8 md:flex">
            <Link
              href="/events"
              className="text-sm font-medium text-gray-600 transition hover:text-black"
            >
              Explore events
            </Link>
            <Link
              href="/companies"
              className="text-sm font-medium text-gray-600 transition hover:text-black"
            >
              Companies
            </Link>
            <Link
              href="/events/create"
              className="text-sm font-medium text-gray-600 transition hover:text-black"
            >
              Host an event
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/authentication"
              className="hidden text-sm font-semibold text-gray-700 transition hover:text-black sm:inline-flex"
            >
              Sign in
            </Link>
            <Link
              href="/authentication"
              className="inline-flex h-10 items-center justify-center rounded-full bg-[#59F033] px-5 text-sm font-bold text-black transition hover:bg-[#48df25]"
            >
              Get started
            </Link>
          </div>
        </div>
      </nav>

      {/* Event hero with blurred backdrop */}
      <section className="relative isolate">
        <div className="absolute inset-0 -z-20 overflow-hidden">
          <Image
            src={event.image}
            alt=""
            fill
            priority
            sizes="100vw"
            className="scale-110 object-cover blur-2xl"
          />
        </div>

        <div className="absolute inset-0 -z-10 bg-white/80" />

        <div className="mx-auto max-w-7xl px-5 pb-10 pt-7 sm:px-8 sm:pb-14 sm:pt-10 lg:px-12">
          <Link
            href="/events"
            className="mb-7 inline-flex items-center gap-2 text-sm font-medium text-gray-600 transition hover:text-black"
          >
            <ArrowLeft size={17} />
            Back to events
          </Link>

          <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_350px] lg:gap-12">
            <div className="min-w-0">
              {/* Event banner */}
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[26px] bg-gray-200 shadow-sm sm:rounded-[32px]">
                <Image
                  src={event.image}
                  alt={event.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 70vw"
                  className="object-cover"
                />

                <div className="absolute left-4 top-4">
                  <span className="inline-flex items-center rounded-full border border-white/50 bg-white/95 px-4 py-2 text-xs font-bold text-gray-900 shadow-sm">
                    {event.category}
                  </span>
                </div>

                <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-end justify-between gap-3 sm:bottom-6 sm:left-6 sm:right-6">
                  <span className="inline-flex items-center gap-2 rounded-full bg-black/65 px-4 py-2 text-xs font-semibold text-white backdrop-blur-md">
                    <span className="h-2 w-2 rounded-full bg-[#59F033]" />
                    {event.type}
                  </span>

                  <button
                    type="button"
                    onClick={handleShare}
                    aria-label="Share event"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-gray-900 shadow-sm transition hover:scale-105"
                  >
                    <Share2 size={18} />
                  </button>
                </div>
              </div>

              {/* Event title and actions */}
              <div className="pt-7 sm:pt-9">
                <div className="flex flex-wrap items-center gap-2 text-sm text-gray-500">
                  <span>{event.category}</span>
                  <span className="h-1 w-1 rounded-full bg-gray-400" />
                  <span>{event.type}</span>
                </div>

                <h1 className="mt-3 max-w-4xl text-3xl font-bold leading-tight tracking-tight text-gray-950 sm:text-4xl lg:text-5xl">
                  {event.title}
                </h1>

                <p className="mt-4 max-w-3xl text-base leading-7 text-gray-600 sm:text-lg sm:leading-8">
                  {event.description}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setIsInterested((value) => !value)}
                    aria-pressed={isInterested}
                    className={`inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-bold transition ${
                      isInterested
                        ? "bg-[#e8ffe1] text-gray-900"
                        : "bg-[#59F033] text-black hover:bg-[#48df25]"
                    }`}
                  >
                    {isInterested ? (
                      <>
                        <Check size={18} />
                        You&apos;re interested
                      </>
                    ) : (
                      <>
                        <Heart size={18} />
                        I&apos;m interested
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsSaved((value) => !value)}
                    aria-pressed={isSaved}
                    className={`inline-flex h-12 items-center justify-center gap-2 rounded-full border px-5 text-sm font-semibold transition ${
                      isSaved
                        ? "border-[#59F033] bg-[#f0ffeb] text-gray-900"
                        : "border-gray-200 bg-white text-gray-700 hover:border-gray-400"
                    }`}
                  >
                    {isSaved ? <Check size={17} /> : <Bookmark size={17} />}
                    {isSaved ? "Saved" : "Save event"}
                  </button>

                  <button
                    type="button"
                    onClick={handleShare}
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-gray-200 bg-white px-5 text-sm font-semibold text-gray-700 transition hover:border-gray-400"
                  >
                    <Share2 size={17} />
                    Share
                  </button>
                </div>

                {showShareMessage && (
                  <p className="mt-3 text-sm font-medium text-green-700">
                    Event link copied.
                  </p>
                )}
              </div>

              {/* Attendees */}
              <section className="mt-9 rounded-[24px] border border-gray-100 bg-white p-5 sm:p-6">
                <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
                  <div className="flex items-center gap-4">
                    <div className="flex -space-x-3">
                      {attendees.map((attendee) => (
                        <div
                          key={attendee.initials}
                          className={`flex h-11 w-11 items-center justify-center rounded-full border-[3px] border-white text-xs font-bold ${attendee.color}`}
                        >
                          {attendee.initials}
                        </div>
                      ))}
                    </div>

                    <div>
                      <p className="font-bold text-gray-950">
                        {attendeeCount.toLocaleString()} people going
                      </p>
                      <p className="mt-1 text-sm text-gray-500">
                        Join people who are excited about this event
                      </p>
                    </div>
                  </div>

                  <Link
                    href="/authentication"
                    className="inline-flex items-center gap-1 text-sm font-bold text-gray-900 transition hover:text-green-700"
                  >
                    Meet the community
                    <ChevronRight size={17} />
                  </Link>
                </div>
              </section>

              {/* Event details */}
              <section className="mt-10">
                <h2 className="text-2xl font-bold tracking-tight text-gray-950">
                  Event details
                </h2>

                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <DetailCard
                    icon={<CalendarDays size={21} />}
                    title="Date"
                    value={event.date}
                    secondary="Mark your calendar"
                  />
                  <DetailCard
                    icon={<Clock3 size={21} />}
                    title="Time"
                    value={`${event.time} to ${event.endTime}`}
                    secondary="Local time"
                  />
                  <DetailCard
                    icon={<MapPin size={21} />}
                    title="Location"
                    value={event.venue}
                    secondary={event.location}
                  />
                  <DetailCard
                    icon={<Users size={21} />}
                    title="Attendance"
                    value={`${event.capacity} spots available`}
                    secondary={`${attendeeCount.toLocaleString()} people going`}
                  />
                </div>
              </section>

              {/* About */}
              <section className="mt-11">
                <h2 className="text-2xl font-bold tracking-tight text-gray-950">
                  About this event
                </h2>

                <div className="mt-4 space-y-4 text-base leading-8 text-gray-600">
                  <p>{event.description}</p>
                  <p>
                    Whether you are building a business, growing your career, or
                    simply curious about what is changing in the digital world,
                    this is an opportunity to learn from others and become part
                    of the conversation.
                  </p>
                </div>
              </section>

              {/* Highlights */}
              <section className="mt-11">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#efffe9] text-gray-900">
                    <Sparkles size={20} />
                  </div>
                  <h2 className="text-2xl font-bold tracking-tight text-gray-950">
                    What to expect
                  </h2>
                </div>

                <div className="mt-5 space-y-4">
                  {event.highlights.map((highlight) => (
                    <div key={highlight} className="flex items-start gap-3">
                      <div className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#eaffdf] text-green-800">
                        <Check size={15} />
                      </div>
                      <p className="leading-7 text-gray-600">{highlight}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Host company */}
              <section className="mb-10 mt-12">
                <h2 className="text-2xl font-bold tracking-tight text-gray-950">
                  Meet the host
                </h2>

                <div className="mt-5 rounded-[26px] border border-gray-100 bg-white p-5 sm:p-7">
                  <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                    <Link
                      href={`/${company.slug}`}
                      aria-label={`View ${company.name} profile`}
                      className="flex h-[76px] w-[76px] shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-gray-100 bg-gray-50 p-2"
                    >
                      <Image
                        src={company.logo}
                        alt={`${company.name} logo`}
                        width={100}
                        height={100}
                        className="h-full w-full object-contain blur-[0.5px]"
                      />
                    </Link>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <Link
                          href={`/companies/${company.slug}`}
                          className="text-lg font-bold text-gray-950 transition hover:text-green-700"
                        >
                          {company.name}
                        </Link>

                        <span className="inline-flex items-center gap-1 rounded-full bg-[#efffe9] px-2.5 py-1 text-xs font-semibold text-green-900">
                          <ShieldCheck size={13} />
                          Event host
                        </span>
                      </div>

                      <p className="mt-2 text-sm leading-6 text-gray-600">
                        {company.description}
                      </p>

                      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-gray-500">
                        <span className="inline-flex items-center gap-1.5">
                          <Users size={15} />
                          {company.followers} followers
                        </span>

                        <a
                          href={company.website}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 transition hover:text-black"
                        >
                          <Globe size={15} />
                          Website
                        </a>
                      </div>

                      <div className="mt-5 flex flex-wrap gap-3">
                        <button
                          type="button"
                          onClick={() => setIsFollowing((value) => !value)}
                          aria-pressed={isFollowing}
                          className={`inline-flex h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-bold transition ${
                            isFollowing
                              ? "border border-gray-200 bg-white text-gray-800"
                              : "bg-[#59F033] text-black hover:bg-[#48df25]"
                          }`}
                        >
                          {isFollowing ? (
                            <>
                              <Check size={16} />
                              Following
                            </>
                          ) : (
                            <>
                              <Users size={16} />
                              Follow company
                            </>
                          )}
                        </button>

                        <Link
                          href={`/${company.slug}`}
                          className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-gray-200 px-5 text-sm font-semibold text-gray-800 transition hover:border-gray-400"
                        >
                          View company
                          <ChevronRight size={16} />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            </div>

            {/* Registration card */}
            <aside className="lg:sticky lg:top-6">
              <div className="overflow-hidden rounded-[28px] border border-gray-100 bg-white shadow-[0_12px_50px_rgba(0,0,0,0.06)]">
                <div className="border-b border-gray-100 p-6 sm:p-7">
                  <p className="text-sm font-medium text-gray-500">
                    Ticket price
                  </p>

                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="text-3xl font-bold tracking-tight text-gray-950">
                      {event.price}
                    </span>
                    <span className="text-sm text-gray-500">per person</span>
                  </div>

                  <p className="mt-3 text-sm leading-6 text-gray-500">
                    Reserve your spot and get ready for a great experience.
                  </p>

                  <Link
                    href={`/events/${event.slug}/register`}
                    className="mt-6 inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-[#59F033] px-5 text-sm font-bold text-black transition hover:bg-[#48df25]"
                  >
                    <Ticket size={18} />
                    Get your ticket
                  </Link>

                  <p className="mt-3 text-center text-xs text-gray-400">
                    Secure your place at this event
                  </p>
                </div>

                <div className="space-y-5 p-6 sm:p-7">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gray-50 text-gray-700">
                      <CalendarDays size={19} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-gray-900">
                        {event.date}
                      </p>
                      <p className="mt-1 text-sm text-gray-500">
                        {event.time} to {event.endTime}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gray-50 text-gray-700">
                      <MapPin size={19} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-gray-900">
                        {event.venue}
                      </p>
                      <p className="mt-1 text-sm leading-5 text-gray-500">
                        {event.location}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gray-50 text-gray-700">
                      <Users size={19} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-gray-900">
                        {attendeeCount.toLocaleString()} people going
                      </p>
                      <p className="mt-1 text-sm text-gray-500">
                        Connect with other attendees
                      </p>
                    </div>
                  </div>

                  <div className="rounded-2xl bg-[#f5fff1] p-4">
                    <div className="flex items-center gap-2 text-sm font-bold text-gray-900">
                      <CalendarPlus size={17} />
                      Make plans to attend
                    </div>
                    <p className="mt-2 text-sm leading-6 text-gray-600">
                      Save the event and register early to secure your place.
                    </p>
                  </div>

                  <Link
                    href={`/companies/${company.slug}/events`}
                    className="flex items-center justify-between border-t border-gray-100 pt-5 text-sm font-semibold text-gray-700 transition hover:text-black"
                  >
                    More events from {company.name}
                    <ChevronRight size={17} />
                  </Link>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-center gap-2 px-4 text-center text-xs leading-5 text-gray-400">
                <Building2 size={15} />
                Hosted by {company.name}
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Reusable footer component */}
      <Footer />

      {/* Mobile ticket bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-gray-100 bg-white/95 p-4 backdrop-blur-xl lg:hidden">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="truncate text-xs text-gray-500">Ticket price</p>
            <p className="text-lg font-bold text-gray-950">{event.price}</p>
          </div>

          <Link
            href={`/events/${event.slug}/register`}
            className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-[#59F033] px-6 text-sm font-bold text-black transition hover:bg-[#48df25]"
          >
            <Ticket size={17} />
            Get ticket
          </Link>
        </div>
      </div>
    </main>
  );
}

function DetailCard({
  icon,
  title,
  value,
  secondary,
}: {
  icon: React.ReactNode;
  title: string;
  value: string;
  secondary: string;
}) {
  return (
    <div className="rounded-[22px] border border-gray-100 bg-white p-5 transition hover:border-gray-200">
      <div className="flex items-start gap-4">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#efffe9] text-gray-900">
          {icon}
        </div>

        <div className="min-w-0">
          <p className="text-sm text-gray-500">{title}</p>
          <p className="mt-1 font-bold leading-6 text-gray-950">{value}</p>
          <p className="mt-1 text-sm leading-5 text-gray-500">{secondary}</p>
        </div>
      </div>
    </div>
  );
}
