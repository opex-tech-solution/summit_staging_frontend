"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Footer from "../components/footer";
import {
  Search,
  Users,
  CalendarDays,
  ArrowUpRight,
  BadgeCheck,
  Check,
  X,
  Heart,
  Plus,
  SlidersHorizontal,
  Menu,
  Bell,
  UserRound,
  Compass,
  Sparkles,
} from "lucide-react";

type Company = {
  id: string;
  name: string;
  initials: string;
  color: string;
  initialsColor: string;
  category: string;
  description: string;
  followers: number;
  events: number;
  upcomingEvent: string;
  eventId: string;
  verified?: boolean;
  featured?: boolean;
};

type ViewMode = "discover" | "following";

const companies: Company[] = [
  {
    id: "techpoint-africa",
    name: "TechPoint Africa",
    initials: "TP",
    color: "#E8F6E9",
    initialsColor: "#245D31",
    category: "Technology",
    description: "Where Africa's tech community comes together.",
    followers: 12400,
    events: 28,
    upcomingEvent: "The Future of African Tech",
    eventId: "REPLACE_WITH_TECHPOINT_EVENT_ID",
    verified: true,
    featured: true,
  },
  {
    id: "creative-house",
    name: "Creative House",
    initials: "CH",
    color: "#F0E8FF",
    initialsColor: "#653B95",
    category: "Arts & Culture",
    description: "For creatives, designers, artists and big ideas.",
    followers: 8200,
    events: 16,
    upcomingEvent: "Creative Connect",
    eventId: "REPLACE_WITH_CREATIVE_EVENT_ID",
    verified: true,
    featured: true,
  },
  {
    id: "startup-circle",
    name: "Startup Circle",
    initials: "SC",
    color: "#E5F0FF",
    initialsColor: "#1754A5",
    category: "Business",
    description: "Meet founders, share ideas and build something great.",
    followers: 6800,
    events: 21,
    upcomingEvent: "Founder Meetup",
    eventId: "REPLACE_WITH_STARTUP_EVENT_ID",
    featured: true,
  },
  {
    id: "social-club",
    name: "The Social Club",
    initials: "TS",
    color: "#FFE8F0",
    initialsColor: "#A23D62",
    category: "Lifestyle",
    description: "Good people, new connections and memorable moments.",
    followers: 5400,
    events: 19,
    upcomingEvent: "Sunday Social",
    eventId: "REPLACE_WITH_SOCIAL_EVENT_ID",
  },
  {
    id: "design-forward",
    name: "Design Forward",
    initials: "DF",
    color: "#FFF2D8",
    initialsColor: "#8A5B12",
    category: "Arts & Culture",
    description: "A home for people who love design and creativity.",
    followers: 4100,
    events: 12,
    upcomingEvent: "Design Thinking Workshop",
    eventId: "REPLACE_WITH_DESIGN_EVENT_ID",
    verified: true,
  },
  {
    id: "money-moves",
    name: "Money Moves",
    initials: "MM",
    color: "#DDF8EC",
    initialsColor: "#176B54",
    category: "Finance",
    description: "Learn about money, grow your skills and plan ahead.",
    followers: 3900,
    events: 10,
    upcomingEvent: "Building Financial Freedom",
    eventId: "REPLACE_WITH_FINANCE_EVENT_ID",
  },
  {
    id: "future-builders",
    name: "Future Builders",
    initials: "FB",
    color: "#E8EBFF",
    initialsColor: "#3447A1",
    category: "Technology",
    description: "For curious minds building the future with technology.",
    followers: 3600,
    events: 14,
    upcomingEvent: "Build for Tomorrow",
    eventId: "REPLACE_WITH_FUTURE_EVENT_ID",
  },
  {
    id: "culture-room",
    name: "Culture Room",
    initials: "CR",
    color: "#FBE8DC",
    initialsColor: "#9A4E26",
    category: "Lifestyle",
    description: "Celebrating culture, local talent and fresh perspectives.",
    followers: 2800,
    events: 8,
    upcomingEvent: "Culture and Conversation",
    eventId: "REPLACE_WITH_CULTURE_EVENT_ID",
  },
  {
    id: "business-lab",
    name: "Business Lab",
    initials: "BL",
    color: "#E1F4FA",
    initialsColor: "#275B72",
    category: "Business",
    description: "Real conversations for people growing real businesses.",
    followers: 2400,
    events: 9,
    upcomingEvent: "The Business Playbook",
    eventId: "REPLACE_WITH_BUSINESS_EVENT_ID",
  },
];

const categories = [
  "All",
  "Technology",
  "Business",
  "Arts & Culture",
  "Lifestyle",
  "Finance",
];

function formatFollowers(count: number) {
  if (count >= 1000) {
    return `${(count / 1000)
      .toFixed(count >= 10000 ? 0 : 1)
      .replace(".0", "")}k`;
  }

  return count.toLocaleString();
}

function CompanyAvatar({
  company,
  size = "large",
}: {
  company: Company;
  size?: "small" | "large";
}) {
  return (
    <div
      className={`flex shrink-0 items-center justify-center rounded-2xl font-bold tracking-tight ${
        size === "large" ? "h-14 w-14 text-base" : "h-11 w-11 text-sm"
      }`}
      style={{
        backgroundColor: company.color,
        color: company.initialsColor,
      }}
    >
      {company.initials}
    </div>
  );
}

function FollowButton({
  isFollowing,
  onClick,
}: {
  isFollowing: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={isFollowing}
      className={`inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-bold transition-all duration-150 active:translate-y-[3px] ${
        isFollowing
          ? "border border-gray-200 bg-white text-gray-700 shadow-[0_3px_0_#D1D5DB] hover:bg-gray-50 hover:text-gray-950 active:shadow-none"
          : "border border-[#43CB21] bg-[#59F033] text-black shadow-[0_4px_0_#35A91A] hover:bg-[#68F747] active:shadow-none"
      }`}
    >
      {isFollowing ? (
        <>
          <Check size={14} strokeWidth={2.5} />
          Following
        </>
      ) : (
        <>
          <Plus size={14} strokeWidth={2.5} />
          Follow
        </>
      )}
    </button>
  );
}

function PrimaryButton({
  children,
  onClick,
  className = "",
}: {
  children: React.ReactNode;
  onClick: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-xl border border-[#43CB21] bg-[#59F033] px-5 py-3 text-sm font-bold text-black shadow-[0_4px_0_#35A91A] transition-all duration-150 hover:bg-[#68F747] active:translate-y-[3px] active:shadow-none ${className}`}
    >
      {children}
    </button>
  );
}

export default function Companies() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [viewMode, setViewMode] = useState<ViewMode>("discover");
  const [sortBy, setSortBy] = useState("popular");
  const [following, setFollowing] = useState<string[]>(["techpoint-africa"]);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleFollow = (companyId: string) => {
    setFollowing((current) =>
      current.includes(companyId)
        ? current.filter((id) => id !== companyId)
        : [...current, companyId]
    );
  };

  const filteredCompanies = useMemo(() => {
    let result = [...companies];

    if (viewMode === "following") {
      result = result.filter((company) => following.includes(company.id));
    }

    if (activeCategory !== "All") {
      result = result.filter((company) => company.category === activeCategory);
    }

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();

      result = result.filter(
        (company) =>
          company.name.toLowerCase().includes(query) ||
          company.description.toLowerCase().includes(query) ||
          company.category.toLowerCase().includes(query) ||
          company.upcomingEvent.toLowerCase().includes(query)
      );
    }

    if (sortBy === "popular") {
      result.sort((a, b) => b.followers - a.followers);
    } else {
      result.sort((a, b) => a.name.localeCompare(b.name));
    }

    return result;
  }, [searchQuery, activeCategory, viewMode, following, sortBy]);

  const featuredCompanies = companies.filter((company) => company.featured);

  const resetFilters = () => {
    setSearchQuery("");
    setActiveCategory("All");
    setViewMode("discover");
    setSortBy("popular");
  };

  return (
    <main className="min-h-screen bg-white text-gray-950">
      <header className="sticky top-0 z-40 border-b border-gray-100 bg-white">
        <div className="mx-auto flex h-[72px] max-w-[1440px] items-center gap-5 px-5 sm:px-8 lg:px-10">
          <Link
            href="/"
            aria-label="Summits home"
            className="flex shrink-0 items-center"
          >
            <Image
              src="/images/logo.png"
              alt="Summits"
              width={145}
              height={44}
              priority
              className="h-9 w-auto object-contain"
              style={{ filter: "brightness(0)" }}
            />
          </Link>

          <div className="hidden flex-1 md:block">
            <div className="relative mx-auto max-w-lg">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Find your people..."
                aria-label="Search companies"
                className="h-11 w-full rounded-2xl border border-gray-200 bg-white pl-11 pr-4 text-sm outline-none transition focus:border-gray-400"
              />
            </div>
          </div>

          <nav className="ml-auto hidden items-center gap-6 md:flex">
            <Link
              href="/events"
              className="text-sm font-medium text-gray-500 transition hover:text-black"
            >
              Events
            </Link>

            <Link
              href="/companies"
              className="rounded-xl bg-gray-100 px-4 py-2.5 text-sm font-bold text-black"
            >
              Communities
            </Link>

            <button
              type="button"
              aria-label="Notifications"
              className="relative flex h-10 w-10 items-center justify-center rounded-xl transition hover:bg-gray-100"
            >
              <Bell size={19} />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#59F033]" />
            </button>

            <Link
              href="/profile"
              aria-label="Your profile"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 bg-white transition hover:bg-gray-50"
            >
              <UserRound size={19} />
            </Link>
          </nav>

          <button
            type="button"
            aria-label="Toggle navigation"
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((open) => !open)}
            className="ml-auto flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 md:hidden"
          >
            {mobileMenuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-gray-100 bg-white px-5 py-4 md:hidden">
            <div className="relative mb-4">
              <Search
                size={17}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search communities..."
                aria-label="Search communities"
                className="h-11 w-full rounded-xl border border-gray-200 bg-white pl-10 pr-3 text-sm outline-none focus:border-gray-400"
              />
            </div>

            <nav className="flex flex-col gap-1">
              <Link
                href="/events"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-3 py-3 text-sm text-gray-700 hover:bg-gray-50"
              >
                Explore events
              </Link>

              <Link
                href="/companies"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl bg-gray-50 px-3 py-3 text-sm font-semibold"
              >
                Communities
              </Link>

              <Link
                href="/profile"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-3 py-3 text-sm text-gray-700 hover:bg-gray-50"
              >
                My profile
              </Link>
            </nav>
          </div>
        )}
      </header>

      <div className="mx-auto max-w-[1440px] bg-white px-5 py-8 sm:px-8 lg:px-10 lg:py-12">
        <section className="mb-12">
          <div className="mb-4 inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs font-bold text-gray-600">
            <Compass size={14} />
            THE SUMMITS COMMUNITY
          </div>

          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <h1 className="max-w-3xl text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
                Your people are
                <br className="hidden sm:block" />{" "}
                <span className="underline decoration-[#59F033] decoration-[6px] underline-offset-4">
                  out there.
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-7 text-gray-500 sm:text-lg">
                Find cool communities, follow your favourites, and never miss
                what they are up to.
              </p>
            </div>

            <div className="flex items-center gap-3 self-start rounded-2xl border border-gray-200 bg-white px-4 py-3 md:self-auto">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EFFFEB]">
                <Users size={19} />
              </div>
              <div>
                <p className="text-lg font-extrabold">{companies.length}</p>
                <p className="text-xs text-gray-500">Communities to explore</p>
              </div>
            </div>
          </div>
        </section>

        <div className="relative mb-8 md:hidden">
          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Find your people..."
            aria-label="Find communities"
            className="h-12 w-full rounded-2xl border border-gray-200 bg-white pl-11 pr-4 text-sm outline-none focus:border-gray-400"
          />
        </div>

        <section className="mb-14">
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <p className="mb-2 flex items-center gap-2 text-sm font-medium text-gray-500">
                <Sparkles size={15} />A little inspiration
              </p>

              <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                Start here
              </h2>

              <p className="mt-2 text-sm text-gray-500">
                Communities people are checking out.
              </p>
            </div>

            <PrimaryButton onClick={resetFilters}>See all</PrimaryButton>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {featuredCompanies.map((company) => {
              const isFollowing = following.includes(company.id);

              return (
                <article
                  key={company.id}
                  className="group flex min-w-0 flex-col rounded-[26px] border border-gray-200 bg-white p-5 transition duration-200 hover:-translate-y-1 hover:border-gray-300 hover:shadow-[0_8px_0_#E8E8E8] sm:p-6"
                >
                  <div className="mb-5 flex items-start justify-between gap-3">
                    <div className="relative">
                      <CompanyAvatar company={company} />
                      {company.verified && (
                        <span className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-white text-blue-600">
                          <BadgeCheck size={16} />
                        </span>
                      )}
                    </div>

                    <span className="rounded-xl border border-gray-100 bg-white px-3 py-2 text-xs font-semibold text-gray-600">
                      {company.category}
                    </span>
                  </div>

                  <div className="mb-2 flex items-center gap-2">
                    <h3 className="text-lg font-extrabold tracking-tight">
                      {company.name}
                    </h3>
                    {company.verified && (
                      <BadgeCheck
                        size={17}
                        className="shrink-0 text-blue-500"
                      />
                    )}
                  </div>

                  <p className="mb-6 min-h-[48px] text-sm leading-6 text-gray-500">
                    {company.description}
                  </p>

                  <Link
                    href={`/events/${company.eventId}`}
                    className="mb-5 flex items-center gap-3 rounded-2xl border border-gray-100 bg-white p-3.5 transition hover:border-gray-200 hover:bg-gray-50"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-gray-100 bg-white text-gray-800">
                      <CalendarDays size={18} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="mb-1 text-xs font-medium text-gray-500">
                        NEXT UP
                      </p>
                      <p className="truncate text-sm font-bold text-gray-900">
                        {company.upcomingEvent}
                      </p>
                    </div>
                    <ArrowUpRight
                      size={16}
                      className="shrink-0 text-gray-400"
                    />
                  </Link>

                  <div className="mt-auto flex items-center justify-between gap-3 border-t border-gray-100 pt-4">
                    <div>
                      <p className="text-base font-extrabold">
                        {formatFollowers(company.followers)}
                      </p>
                      <p className="mt-0.5 text-xs text-gray-500">Followers</p>
                    </div>

                    <FollowButton
                      isFollowing={isFollowing}
                      onClick={() => toggleFollow(company.id)}
                    />
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section>
          <div className="mb-6 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                Find your vibe.
              </h2>
              <p className="mt-2 text-sm text-gray-500">
                Browse around. Follow whoever feels right.
              </p>
            </div>

            <div className="flex w-fit items-center rounded-2xl border border-gray-200 bg-white p-1.5">
              <button
                type="button"
                onClick={() => setViewMode("discover")}
                className={`rounded-xl px-4 py-2.5 text-sm font-bold transition-all duration-150 ${
                  viewMode === "discover"
                    ? "bg-[#59F033] text-black shadow-[0_3px_0_#35A91A] active:translate-y-[2px] active:shadow-none"
                    : "text-gray-500 hover:bg-gray-50 hover:text-black"
                }`}
              >
                Discover
              </button>

              <button
                type="button"
                onClick={() => setViewMode("following")}
                className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition-all duration-150 ${
                  viewMode === "following"
                    ? "bg-[#59F033] text-black shadow-[0_3px_0_#35A91A] active:translate-y-[2px] active:shadow-none"
                    : "text-gray-500 hover:bg-gray-50 hover:text-black"
                }`}
              >
                <Heart size={15} />
                Following
                <span className="rounded-md bg-black/5 px-1.5 py-0.5 text-xs">
                  {following.length}
                </span>
              </button>
            </div>
          </div>

          <div className="mb-7 flex gap-2 overflow-x-auto bg-white pb-2">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`shrink-0 rounded-xl border px-4 py-2.5 text-sm font-bold transition-all duration-150 active:translate-y-[2px] ${
                  activeCategory === category
                    ? "border-black bg-black text-white shadow-[0_3px_0_#A3A3A3] active:shadow-none"
                    : "border-gray-200 bg-white text-gray-600 shadow-[0_3px_0_#E5E7EB] hover:border-gray-400 hover:text-black active:shadow-none"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-gray-500">
              <strong className="text-gray-950">
                {filteredCompanies.length}
              </strong>{" "}
              {filteredCompanies.length === 1 ? "community" : "communities"}
            </p>

            <div className="flex items-center gap-2">
              <SlidersHorizontal size={15} className="text-gray-400" />
              <label htmlFor="company-sort" className="text-sm text-gray-500">
                Sort
              </label>
              <select
                id="company-sort"
                value={sortBy}
                onChange={(event) => setSortBy(event.target.value)}
                className="rounded-xl border border-gray-200 bg-white px-3 py-2.5 text-sm font-bold outline-none transition focus:border-gray-400"
              >
                <option value="popular">Most followed</option>
                <option value="name">Name A to Z</option>
              </select>
            </div>
          </div>

          {filteredCompanies.length > 0 ? (
            <div className="grid gap-5 bg-white sm:grid-cols-2 xl:grid-cols-3">
              {filteredCompanies.map((company) => {
                const isFollowing = following.includes(company.id);

                return (
                  <article
                    key={company.id}
                    className="group flex min-w-0 flex-col overflow-hidden rounded-[26px] border border-gray-200 bg-white transition duration-200 hover:-translate-y-1 hover:border-gray-300 hover:shadow-[0_8px_0_#E8E8E8]"
                  >
                    <div className="p-5 sm:p-6">
                      <div className="mb-5 flex items-start justify-between gap-3">
                        <div className="relative">
                          <CompanyAvatar company={company} />
                          {company.verified && (
                            <span className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-white text-blue-600">
                              <BadgeCheck size={16} />
                            </span>
                          )}
                        </div>

                        <span className="rounded-xl border border-gray-100 bg-white px-3 py-2 text-xs font-semibold text-gray-600">
                          {company.category}
                        </span>
                      </div>

                      <div className="mb-2 flex items-center gap-2">
                        <h3 className="text-lg font-extrabold tracking-tight">
                          {company.name}
                        </h3>
                        {company.verified && (
                          <BadgeCheck
                            size={17}
                            className="shrink-0 text-blue-500"
                          />
                        )}
                      </div>

                      <p className="min-h-[48px] text-sm leading-6 text-gray-500">
                        {company.description}
                      </p>

                      <Link
                        href={`/events/${company.eventId}`}
                        className="mt-5 flex items-center gap-3 rounded-2xl border border-gray-100 bg-white p-3.5 transition hover:border-gray-200 hover:bg-gray-50"
                      >
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-gray-100 bg-white text-gray-800">
                          <CalendarDays size={18} />
                        </div>

                        <div className="min-w-0 flex-1">
                          <p className="mb-1 text-xs font-bold text-gray-500">
                            NEXT UP
                          </p>
                          <p className="truncate text-sm font-bold text-gray-900">
                            {company.upcomingEvent}
                          </p>
                        </div>

                        <ArrowUpRight
                          size={17}
                          className="shrink-0 text-gray-400 transition group-hover:text-gray-900"
                        />
                      </Link>
                    </div>

                    <div className="mt-auto flex items-center justify-between gap-3 border-t border-gray-100 bg-white px-5 py-4 sm:px-6">
                      <div className="flex min-w-0 items-center gap-3">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EFFFEB]">
                          <Users size={16} />
                        </div>

                        <div className="min-w-0">
                          <p className="text-sm font-extrabold">
                            {formatFollowers(company.followers)}
                          </p>
                          <p className="text-xs text-gray-500">
                            Followers · {company.events} events
                          </p>
                        </div>
                      </div>

                      <FollowButton
                        isFollowing={isFollowing}
                        onClick={() => toggleFollow(company.id)}
                      />
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="rounded-3xl border border-dashed border-gray-300 bg-white px-5 py-16 text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-white">
                {viewMode === "following" ? (
                  <Heart size={22} />
                ) : (
                  <Search size={22} />
                )}
              </div>

              <h3 className="text-lg font-extrabold">
                {viewMode === "following"
                  ? "Nobody here just yet."
                  : "Nothing came up."}
              </h3>

              <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-gray-500">
                {viewMode === "following"
                  ? "Find a community you like and hit Follow. It will show up here."
                  : "Try another search or pick a different category."}
              </p>

              <PrimaryButton onClick={resetFilters} className="mt-6">
                Explore communities
              </PrimaryButton>
            </div>
          )}
        </section>
      </div>

      <Footer />
    </main>
  );
}
