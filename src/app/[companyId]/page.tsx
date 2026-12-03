"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  CalendarDays,
  MapPin,
  Search,
  Clock3,
  Users,
  CheckCircle2,
  Share2,
  SlidersHorizontal,
  Globe,
  ExternalLink,
} from "lucide-react";
import EventCard from "../components/eventcard";

type Event = {
  id: string;
  title: string;
  category: string;
  date: string;
  time: string;
  venue: string;
  format: "In person" | "Online";
  price: string;
  image: string;
  attendees: number;
  featured?: boolean;
  slug: string;
};

const company = {
  name: "OPEX Consulting",
  category: "Business and Technology",
  description:
    "We bring people, ideas and industries together to create meaningful conversations, share knowledge and build what comes next.",
  logo: "/images/logo.png",
  website: "https://opexconsult.com",
  location: "Lagos, Nigeria",
  followers: "2.4k",
  verified: true,
};

const events: Event[] = [
  {
    id: "1",
    title: "The Future of Digital Experiences",
    category: "Technology",
    date: "Sat, Dec 12, 2026",
    time: "10:00 AM",
    venue: "Landmark Event Centre, Lagos",
    format: "In person",
    price: "₦15,000",
    image: "/images/event-banner.jpg",
    attendees: 284,
    featured: true,
    slug: "future-of-digital-experiences",
  },
  {
    id: "2",
    title: "From Manual Risk Assessment to Intelligent Risk Operations",
    category: "Finance",
    date: "Thu, Dec 17, 2026",
    time: "11:00 AM",
    venue: "Online event",
    format: "Online",
    price: "Free",
    image: "/images/webinarflyer.jpeg",
    attendees: 156,
    slug: "intelligent-risk-operations",
  },
  {
    id: "3",
    title: "Building Better Business Operations",
    category: "Business",
    date: "Sat, Jan 16, 2027",
    time: "9:00 AM",
    venue: "Victoria Island, Lagos",
    format: "In person",
    price: "₦10,000",
    image: "/images/event-banner.jpg",
    attendees: 92,
    slug: "better-business-operations",
  },
  {
    id: "4",
    title: "AI and the Next Generation of Work",
    category: "Technology",
    date: "Thu, Jan 28, 2027",
    time: "12:00 PM",
    venue: "Online event",
    format: "Online",
    price: "Free",
    image: "/images/webinarflyer.jpeg",
    attendees: 310,
    slug: "ai-next-generation-work",
  },
];

const filters = ["All events", "In person", "Online"];

export default function Page() {
  const [activeFilter, setActiveFilter] = useState("All events");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("Upcoming");
  const [showAllEvents, setShowAllEvents] = useState(false);
  const [copied, setCopied] = useState(false);

  const featuredEvent = events.find((event) => event.featured) ?? events[0]!;

  const filteredEvents = useMemo(() => {
    let result = events.filter((event) => {
      const matchesFilter =
        activeFilter === "All events" || event.format === activeFilter;

      const query = searchQuery.trim().toLowerCase();

      const matchesSearch =
        !query ||
        event.title.toLowerCase().includes(query) ||
        event.category.toLowerCase().includes(query) ||
        event.venue.toLowerCase().includes(query);

      return matchesFilter && matchesSearch;
    });

    if (sortBy === "Most popular") {
      result = [...result].sort((a, b) => b.attendees - a.attendees);
    }

    if (sortBy === "Price: low to high") {
      result = [...result].sort((a, b) => {
        const priceA =
          a.price === "Free" ? 0 : Number(a.price.replace(/[₦,]/g, ""));
        const priceB =
          b.price === "Free" ? 0 : Number(b.price.replace(/[₦,]/g, ""));
        return priceA - priceB;
      });
    }

    return result;
  }, [activeFilter, searchQuery, sortBy]);

  const displayedEvents = showAllEvents
    ? filteredEvents
    : filteredEvents.slice(0, 3);

  async function handleShare() {
    const shareUrl = window.location.href;

    try {
      if (navigator.share) {
        await navigator.share({
          title: company.name,
          text: company.description,
          url: shareUrl,
        });
      } else {
        await navigator.clipboard.writeText(shareUrl);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2000);
      }
    } catch {
      // Sharing was cancelled or unavailable.
    }
  }

  return (
    <main className="min-h-screen bg-white text-neutral-950">
      {/* Hero */}
      <section className="relative isolate min-h-[700px] overflow-hidden bg-neutral-100 sm:min-h-[760px]">
        <div className="absolute inset-0 -z-30">
          <Image
            src={featuredEvent.image}
            alt={featuredEvent.title}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>

        <div className="absolute inset-0 -z-20 bg-white/65" />

        <nav className="absolute inset-x-0 top-0 z-50 border-b border-white/20 bg-transparent">
          <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
            <Link
              href="/"
              aria-label={`${company.name} home`}
              className="relative flex h-12 w-40 items-center"
            >
              <Image
                src={company.logo}
                alt={company.name}
                fill
                priority
                sizes="160px"
                className="object-contain object-left"
              />
            </Link>

            <div className="hidden items-center gap-8 md:flex">
              <a
                href="#events"
                className="text-sm font-medium text-neutral-800 transition hover:text-black"
              >
                Events
              </a>
              <a
                href="#community"
                className="text-sm font-medium text-neutral-800 transition hover:text-black"
              >
                Community
              </a>
            </div>

            <button
              type="button"
              onClick={handleShare}
              className="inline-flex h-10 items-center gap-2 rounded-full border border-neutral-300/80 bg-white/20 px-4 text-sm font-medium text-neutral-900 transition hover:bg-white/60"
            >
              <Share2 size={15} strokeWidth={1.8} />
              <span>{copied ? "Copied" : "Share"}</span>
            </button>
          </div>
        </nav>

        <div className="relative mx-auto grid min-h-[700px] max-w-7xl grid-cols-1 items-center gap-12 px-5 pb-16 pt-32 sm:min-h-[760px] sm:px-8 sm:pb-20 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:px-12">
          <div className="max-w-2xl">
            <div className="mb-7 flex items-center gap-3">
              <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-2xl border border-neutral-200 bg-white">
                <Image
                  src={company.logo}
                  alt={company.name}
                  fill
                  sizes="48px"
                  className="object-contain p-1.5"
                />
              </div>

              <div>
                <div className="flex items-center gap-1.5">
                  <span className="text-sm font-semibold text-neutral-900">
                    {company.name}
                  </span>
                  {company.verified && (
                    <CheckCircle2
                      size={15}
                      className="text-green-600"
                      fill="currentColor"
                      stroke="white"
                    />
                  )}
                </div>
                <p className="mt-0.5 text-sm text-neutral-600">
                  {company.category}
                </p>
              </div>
            </div>

            <h1 className="max-w-2xl text-5xl font-semibold leading-[1.04] tracking-[-0.055em] text-neutral-950 sm:text-6xl lg:text-7xl">
              {featuredEvent.title}
            </h1>

            <p className="mt-6 max-w-xl text-base leading-7 text-neutral-700 sm:text-lg sm:leading-8">
              {company.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href={`/events/${featuredEvent.slug}`}
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#59F033] px-7 py-3 text-sm font-semibold text-neutral-950 transition hover:bg-[#49df25] active:scale-[0.98]"
              >
                Explore event
              </Link>

              <a
                href="#events"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-neutral-300 bg-white/70 px-7 py-3 text-sm font-semibold text-neutral-900 transition hover:bg-white"
              >
                Browse all events
              </a>
            </div>

            <div className="mt-10 flex flex-wrap gap-x-7 gap-y-4 border-t border-neutral-300/80 pt-6">
              <div className="flex items-center gap-2 text-sm text-neutral-700">
                <CalendarDays size={17} strokeWidth={1.7} />
                <span>{events.length} upcoming events</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-neutral-700">
                <MapPin size={17} strokeWidth={1.7} />
                <span>{company.location}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-neutral-700">
                <Users size={17} strokeWidth={1.7} />
                <span>{company.followers} followers</span>
              </div>
            </div>
          </div>

          <div className="hidden lg:block">
            <Link
              href={`/events/${featuredEvent.slug}`}
              className="group block"
            >
              <div className="relative aspect-[4/5] max-h-[460px] overflow-hidden rounded-[28px] border border-white/70 bg-white shadow-[0_24px_80px_rgba(0,0,0,0.12)]">
                <Image
                  src={featuredEvent.image}
                  alt={featuredEvent.title}
                  fill
                  sizes="(max-width: 1280px) 40vw, 480px"
                  className="object-cover transition duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-x-0 bottom-0 bg-white/95 p-6">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-sm text-neutral-500">
                        {featuredEvent.category}
                      </p>
                      <h2 className="mt-1 text-xl font-semibold tracking-tight text-neutral-950">
                        {featuredEvent.title}
                      </h2>
                    </div>
                    <span className="shrink-0 rounded-full bg-[#59F033] px-3 py-1.5 text-xs font-semibold text-neutral-950">
                      {featuredEvent.price}
                    </span>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-neutral-600">
                    <span className="flex items-center gap-2">
                      <CalendarDays size={15} />
                      {featuredEvent.date}
                    </span>
                    <span className="flex items-center gap-2">
                      <Clock3 size={15} />
                      {featuredEvent.time}
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Events */}
      <section
        id="events"
        className="scroll-mt-24 bg-white px-5 py-20 sm:px-8 sm:py-24 lg:px-12"
      >
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">
                Upcoming events
              </h2>
              <p className="mt-3 max-w-xl text-base leading-7 text-neutral-500">
                Find your next opportunity to learn, connect and share ideas.
              </p>
            </div>

            <div className="text-sm text-neutral-500">
              {filteredEvents.length}{" "}
              {filteredEvents.length === 1 ? "event" : "events"}
            </div>
          </div>

          <div className="mt-9 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2">
              {filters.map((filter) => {
                const isActive = activeFilter === filter;

                return (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setActiveFilter(filter)}
                    className={`rounded-full px-5 py-2.5 text-sm font-medium transition ${
                      isActive
                        ? "bg-neutral-950 text-white"
                        : "border border-neutral-200 bg-white text-neutral-600 hover:border-neutral-400 hover:text-neutral-950"
                    }`}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="relative min-w-0 sm:w-64">
                <Search
                  size={17}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder="Search events"
                  aria-label="Search events"
                  className="h-11 w-full rounded-full border border-neutral-200 bg-white pl-11 pr-4 text-sm outline-none transition placeholder:text-neutral-400 focus:border-neutral-500"
                />
              </div>

              <div className="relative">
                <SlidersHorizontal
                  size={16}
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500"
                />
                <select
                  value={sortBy}
                  onChange={(event) => setSortBy(event.target.value)}
                  aria-label="Sort events"
                  className="h-11 w-full appearance-none rounded-full border border-neutral-200 bg-white py-2 pl-10 pr-5 text-sm text-neutral-700 outline-none transition focus:border-neutral-500 sm:w-48"
                >
                  <option value="Upcoming">Upcoming</option>
                  <option value="Most popular">Most popular</option>
                  <option value="Price: low to high">Price: low to high</option>
                </select>
              </div>
            </div>
          </div>

          {displayedEvents.length > 0 ? (
            <div className="mt-9 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {displayedEvents.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          ) : (
            <div className="mt-9 rounded-3xl border border-neutral-200 px-6 py-16 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-neutral-100">
                <Search size={20} className="text-neutral-500" />
              </div>
              <h3 className="mt-4 text-lg font-semibold">No events found</h3>
              <p className="mt-2 text-sm text-neutral-500">
                Try another search or choose a different event filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setActiveFilter("All events");
                }}
                className="mt-5 rounded-full bg-neutral-950 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-neutral-800"
              >
                Clear filters
              </button>
            </div>
          )}

          {!showAllEvents && filteredEvents.length > 3 && (
            <div className="mt-10 flex justify-center">
              <button
                type="button"
                onClick={() => setShowAllEvents(true)}
                className="rounded-full border border-neutral-300 px-7 py-3 text-sm font-semibold transition hover:border-neutral-500 hover:bg-neutral-50"
              >
                View all events
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Community */}
      <section
        id="community"
        className="scroll-mt-24 bg-white px-5 pb-20 sm:px-8 sm:pb-24 lg:px-12"
      >
        <div className="mx-auto max-w-7xl">
          <div className="relative overflow-hidden rounded-[32px] border border-neutral-200 bg-neutral-50 px-6 py-12 sm:px-12 sm:py-16 lg:px-16">
            <div className="relative flex flex-col justify-between gap-8 md:flex-row md:items-center">
              <div className="max-w-2xl">
                <p className="text-sm font-medium text-neutral-500">
                  OPEX Consulting community
                </p>
                <h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">
                  Bring ideas to life.
                </h2>
                <p className="mt-4 max-w-xl text-base leading-7 text-neutral-600">
                  Meet professionals, learn from industry conversations and
                  discover events designed to help you move forward.
                </p>
              </div>

              <Link
                href="#events"
                className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-full bg-[#59F033] px-7 py-3 text-sm font-semibold text-neutral-950 transition hover:bg-[#49df25] active:scale-[0.98]"
              >
                Explore events
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* OPEX Consulting footer */}
      <footer className="border-t border-neutral-200 bg-white">
        <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-14 lg:px-12">
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.7fr_0.8fr] lg:gap-16">
            <div className="max-w-md">
              <a
                href={company.website}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${company.name} website`}
                className="relative block h-14 w-48"
              >
                <Image
                  src={company.logo}
                  alt={company.name}
                  fill
                  sizes="192px"
                  className="object-contain object-left"
                />
              </a>

              <p className="mt-5 max-w-sm text-sm leading-7 text-neutral-500">
                Business transformation, technology and practical insights that
                help organisations navigate change and discover new
                opportunities.
              </p>

              <a
                href={company.website}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-neutral-900 transition hover:text-neutral-600"
              >
                opexconsult.com
                <ExternalLink size={14} />
              </a>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-neutral-950">
                Explore
              </h3>
              <ul className="mt-5 space-y-4">
                <li>
                  <a
                    href="#events"
                    className="text-sm text-neutral-500 transition hover:text-neutral-950"
                  >
                    Events
                  </a>
                </li>
                <li>
                  <a
                    href="#community"
                    className="text-sm text-neutral-500 transition hover:text-neutral-950"
                  >
                    Community
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-neutral-950">
                Get in touch
              </h3>
              <div className="mt-5 space-y-4">
                <p className="flex items-start gap-3 text-sm leading-6 text-neutral-500">
                  <MapPin
                    size={17}
                    className="mt-0.5 shrink-0 text-neutral-700"
                  />
                  {company.location}
                </p>

                <a
                  href={company.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-neutral-500 transition hover:text-neutral-950"
                >
                  <Globe size={17} className="shrink-0 text-neutral-700" />
                  Official website
                </a>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-4 border-t border-neutral-200 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-neutral-500">
              © {new Date().getFullYear()} {company.name}. All rights reserved.
            </p>

            <a
              href={company.website}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-neutral-500 transition hover:text-neutral-950"
            >
              <Globe size={15} />
              opexconsult.com
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
