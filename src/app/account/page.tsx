"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import Sidebar from "../components/sidebar";
import EventCard from "../components/eventcard";
import {
  Bell,
  Search,
  CalendarDays,
  Ticket,
  Bookmark,
  Plus,
  Users,
  Sparkles,
  Building2,
  Flame,
  CheckCheck,
  X,
  Compass,
} from "lucide-react";

type EventItem = {
  id: string;
  title: string;
  category: string;
  date: string;
  time: string;
  location: string;
  image: string;
  price: string;
  attendees: number;
};

type NotificationItem = {
  id: number;
  title: string;
  description: string;
  time: string;
  read: boolean;
};

const events: EventItem[] = [
  {
    id: "1",
    title: "Lagos Tech Fest 2026",
    category: "Technology",
    date: "Dec 12, 2026",
    time: "10:00 AM",
    location: "Landmark Centre, Lagos",
    image: "/images/events/tech-fest.jpg",
    price: "Free",
    attendees: 1240,
  },
  {
    id: "2",
    title: "Design After Hours",
    category: "Design",
    date: "Dec 15, 2026",
    time: "5:00 PM",
    location: "Victoria Island, Lagos",
    image: "/images/events/design-after-hours.jpg",
    price: "₦5,000",
    attendees: 180,
  },
  {
    id: "3",
    title: "The Founders Meetup",
    category: "Business",
    date: "Dec 20, 2026",
    time: "2:00 PM",
    location: "Ikeja, Lagos",
    image: "/images/events/founders-meetup.jpg",
    price: "Free",
    attendees: 320,
  },
];

const categories = [
  "All",
  "Technology",
  "Business",
  "Design",
  "Music",
  "Lifestyle",
  "Education",
];

const initialNotifications: NotificationItem[] = [
  {
    id: 1,
    title: "Discover something new",
    description:
      "Explore upcoming events and find people who share your interests.",
    time: "Recently",
    read: false,
  },
  {
    id: 2,
    title: "Welcome to Summits",
    description: "Discover events, connect with people, and make plans.",
    time: "Today",
    read: false,
  },
];

export default function AccountPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [notifications, setNotifications] =
    useState<NotificationItem[]>(initialNotifications);
  const [showNotifications, setShowNotifications] = useState(false);

  const unreadCount = notifications.filter(
    (notification) => !notification.read
  ).length;

  const filteredEvents = events.filter((event) => {
    const matchesCategory =
      activeCategory === "All" || event.category === activeCategory;

    const query = searchQuery.toLowerCase().trim();

    const matchesSearch =
      !query ||
      event.title.toLowerCase().includes(query) ||
      event.category.toLowerCase().includes(query) ||
      event.location.toLowerCase().includes(query);

    return matchesCategory && matchesSearch;
  });

  function markAllAsRead() {
    setNotifications((current) =>
      current.map((notification) => ({
        ...notification,
        read: true,
      }))
    );
  }

  function markAsRead(id: number) {
    setNotifications((current) =>
      current.map((notification) =>
        notification.id === id ? { ...notification, read: true } : notification
      )
    );
  }

  return (
    <div className="min-h-screen overflow-x-clip bg-white text-[#171915]">
      <Sidebar accountType="user" />

      <main className="min-h-screen min-w-0 lg:pl-[260px]">
        <div className="mx-auto w-full max-w-[1500px] min-w-0 px-4 py-4 sm:px-6 sm:py-6 lg:px-10">
          {/* Header */}
          <header className="relative z-30 flex h-14 min-w-0 items-center justify-between border-b border-[#ECEEE9] bg-white px-0 pb-3 sm:h-auto sm:pb-5 lg:min-h-12 lg:pt-0">
            <Link
              href="/"
              aria-label="Summits home"
              className="flex items-center lg:hidden"
            >
              <Image
                src="/images/logo.png"
                alt="Summits"
                width={132}
                height={42}
                priority
                className="h-9 w-auto max-w-[132px] object-contain"
                style={{ filter: "brightness(0)" }}
              />
            </Link>

            <div className="hidden min-w-0 lg:block">
              <p className="text-sm text-[#858980]">Your personal space</p>
              <h1 className="mt-1 text-xl font-semibold tracking-tight">
                Overview
              </h1>
            </div>

            {/* Notifications */}
            <div className="relative z-50 ml-auto shrink-0">
              <button
                type="button"
                onClick={() => setShowNotifications((current) => !current)}
                aria-label={
                  unreadCount > 0
                    ? `Notifications, ${unreadCount} unread`
                    : "Notifications"
                }
                aria-expanded={showNotifications}
                aria-haspopup="dialog"
                className="relative flex h-10 w-10 touch-manipulation items-center justify-center rounded-full border border-[#E8EAE5] bg-white text-[#171915] transition hover:bg-[#F7F8F5] active:bg-[#EEF0EA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#59F033] focus-visible:ring-offset-2"
              >
                <Bell size={20} strokeWidth={1.8} />
                {unreadCount > 0 && (
                  <span className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full border-2 border-white bg-[#59F033]" />
                )}
              </button>

              {showNotifications && (
                <>
                  <button
                    type="button"
                    aria-label="Close notifications"
                    onClick={() => setShowNotifications(false)}
                    className="fixed inset-0 z-40 cursor-default bg-transparent"
                  />

                  <section
                    role="dialog"
                    aria-label="Notifications"
                    className="fixed right-3 top-[68px] z-50 flex max-h-[min(480px,calc(100dvh-84px))] w-[calc(100vw-24px)] flex-col overflow-hidden rounded-2xl border border-[#E8EAE5] bg-white shadow-[0_12px_40px_rgba(0,0,0,0.14)] sm:absolute sm:right-0 sm:top-14 sm:max-h-[min(480px,calc(100vh-100px))] sm:w-[360px]"
                  >
                    <div className="flex shrink-0 items-center justify-between gap-2 border-b border-[#ECEEE9] px-4 py-4">
                      <div>
                        <h2 className="text-sm font-semibold">Notifications</h2>
                        <p className="mt-1 text-xs text-[#858980]">
                          {unreadCount} unread
                        </p>
                      </div>

                      <div className="flex items-center gap-1">
                        {unreadCount > 0 && (
                          <button
                            type="button"
                            onClick={markAllAsRead}
                            aria-label="Mark all as read"
                            title="Mark all as read"
                            className="flex h-10 w-10 items-center justify-center rounded-xl text-[#6D7268] transition hover:bg-[#F4F5F1]"
                          >
                            <CheckCheck size={18} />
                          </button>
                        )}

                        <button
                          type="button"
                          onClick={() => setShowNotifications(false)}
                          aria-label="Close notifications"
                          className="flex h-10 w-10 items-center justify-center rounded-xl text-[#6D7268] transition hover:bg-[#F4F5F1]"
                        >
                          <X size={18} />
                        </button>
                      </div>
                    </div>

                    <div className="hide-scrollbar min-h-0 flex-1 overflow-y-auto overscroll-contain">
                      {notifications.length === 0 ? (
                        <p className="px-5 py-8 text-center text-sm text-[#777B72]">
                          You are all caught up.
                        </p>
                      ) : (
                        notifications.map((notification) => (
                          <button
                            type="button"
                            key={notification.id}
                            onClick={() => markAsRead(notification.id)}
                            className="flex w-full gap-3 border-b border-[#F0F1ED] px-4 py-4 text-left transition last:border-b-0 hover:bg-[#FAFBF8]"
                          >
                            <span
                              className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${
                                notification.read
                                  ? "bg-transparent"
                                  : "bg-[#59F033]"
                              }`}
                            />

                            <span className="min-w-0 flex-1">
                              <span className="flex flex-wrap items-start justify-between gap-x-2 gap-y-1">
                                <span className="text-sm font-semibold">
                                  {notification.title}
                                </span>
                                <span className="text-[11px] text-[#969A91]">
                                  {notification.time}
                                </span>
                              </span>

                              <span className="mt-1 block text-xs leading-5 text-[#777B72]">
                                {notification.description}
                              </span>
                            </span>
                          </button>
                        ))
                      )}
                    </div>
                  </section>
                </>
              )}
            </div>
          </header>

          {/* Welcome hero */}
          <section className="relative isolate mt-5 min-h-[360px] overflow-hidden rounded-[22px] bg-[#17231B] sm:mt-8 sm:min-h-[400px] sm:rounded-[28px] lg:min-h-[440px]">
            <Image
              src="/images/events/hero.jpg"
              alt=""
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 1200px"
              className="object-cover object-center"
            />

            <div className="absolute inset-0 bg-black/55" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/30 to-transparent" />

            <div className="relative z-10 flex min-h-[360px] items-center p-5 sm:min-h-[400px] sm:p-8 lg:min-h-[440px] lg:p-11">
              <div className="max-w-2xl">
                <div className="mb-5 inline-flex max-w-full items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-2 text-xs font-medium text-white backdrop-blur-sm sm:mb-6">
                  <Sparkles size={14} className="shrink-0 text-[#59F033]" />
                  <span>Your next experience starts here</span>
                </div>

                <h2 className="max-w-xl text-[34px] font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
                  Find your people.
                  <br />
                  Find your next thing.
                </h2>

                <p className="mt-4 max-w-lg text-sm leading-6 text-white/85 sm:mt-5 sm:text-base sm:leading-7">
                  Discover events, meet people with similar interests, and make
                  plans worth looking forward to.
                </p>

                <div className="mt-6 flex flex-col gap-3 min-[380px]:flex-row sm:mt-8">
                  <Link
                    href="/events"
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#59F033] px-5 py-3 text-sm font-semibold text-black transition hover:bg-[#48DF25] sm:px-6"
                  >
                    <Compass size={17} />
                    Explore events
                  </Link>

                  <Link
                    href="/account/companies/create"
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-white/40 bg-white/10 px-5 py-3 text-sm font-medium text-white backdrop-blur-sm transition hover:bg-white/20 sm:px-6"
                  >
                    <Plus size={17} />
                    Create company
                  </Link>
                </div>
              </div>
            </div>
          </section>

          {/* Activity */}
          <section className="mt-8 sm:mt-10">
            <div className="mb-4 sm:mb-5">
              <h2 className="text-lg font-semibold tracking-tight">
                Your activity
              </h2>
              <p className="mt-1 text-xs leading-5 text-[#858980] sm:text-sm">
                Everything you need, in one place.
              </p>
            </div>

            <div className="grid min-w-0 grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
              <OverviewCard
                href="/account/events"
                icon={<CalendarDays size={20} />}
                label="My events"
                description="Events you are attending"
              />
              <OverviewCard
                href="/account/tickets"
                icon={<Ticket size={20} />}
                label="My tickets"
                description="Your event tickets"
              />
              <OverviewCard
                href="/account/saved"
                icon={<Bookmark size={20} />}
                label="Saved events"
                description="Events you want to revisit"
              />
              <OverviewCard
                href="/account/companies/create"
                icon={<Building2 size={20} />}
                label="My company"
                description="Manage your company and events"
              />
            </div>
          </section>

          {/* Event discovery */}
          <section className="mt-9 min-w-0 sm:mt-12">
            <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:items-end sm:justify-between sm:gap-5">
              <div className="min-w-0">
                <div className="mb-2 flex items-center gap-2 text-sm font-medium text-[#287D16]">
                  <Flame size={17} />
                  Made for your interests
                </div>

                <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                  Discover events
                </h2>

                <p className="mt-2 max-w-lg text-sm leading-6 text-[#858980]">
                  Find your next experience and the people who make it special.
                </p>
              </div>

              <Link
                href="/events"
                className="inline-flex min-h-10 w-fit shrink-0 items-center justify-center rounded-full border border-[#E4E7E0] px-4 py-2.5 text-sm font-medium transition hover:bg-[#F7F8F5] sm:px-5"
              >
                View all events
              </Link>
            </div>

            <div className="mt-5 flex min-w-0 items-center gap-3 rounded-2xl border border-[#E5E8E1] bg-white px-3.5 py-3 transition focus-within:border-[#59F033] sm:mt-6 sm:px-4 sm:py-3.5">
              <Search size={19} className="shrink-0 text-[#858980]" />

              <input
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search events or locations"
                aria-label="Search events"
                className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-[#A0A49A]"
              />

              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="shrink-0 rounded-full p-1 text-[#858980] hover:bg-[#F0F1ED]"
                >
                  <X size={16} />
                </button>
              )}
            </div>

            <div className="hide-scrollbar -mx-4 mt-4 overflow-x-auto px-4 pb-2 sm:-mx-6 sm:mt-5 sm:px-6 lg:mx-0 lg:px-0">
              <div className="flex w-max gap-2">
                {categories.map((category) => {
                  const isActive = activeCategory === category;

                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setActiveCategory(category)}
                      className={`shrink-0 rounded-full px-4 py-2.5 text-sm font-medium transition ${
                        isActive
                          ? "bg-[#59F033] text-black"
                          : "border border-[#E6E9E2] bg-white text-[#656A61] hover:bg-[#F6F7F3]"
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>

            {filteredEvents.length > 0 ? (
              <div className="mt-4 grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-3">
                {filteredEvents.map((event) => (
                  <div key={event.id} className="min-w-0">
                    <EventCard event={event} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="mt-4 rounded-[22px] border border-dashed border-[#DDE2D7] px-4 py-10 text-center sm:mt-5 sm:rounded-[24px] sm:px-5 sm:py-14">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F0FCEB] text-[#287D16]">
                  <Search size={22} />
                </div>

                <h3 className="mt-4 font-semibold">No events found</h3>

                <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-[#858980]">
                  Try a different search or choose another category.
                </p>

                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setActiveCategory("All");
                  }}
                  className="mt-5 min-h-10 rounded-full bg-[#59F033] px-5 py-2.5 text-sm font-semibold text-black transition hover:bg-[#48DF25]"
                >
                  Clear filters
                </button>
              </div>
            )}
          </section>

          {/* Social and company */}
          <section className="mt-9 grid min-w-0 grid-cols-1 gap-4 sm:mt-12 md:grid-cols-2">
            <div className="min-w-0 rounded-[22px] border border-[#E7E9E5] bg-white p-5 sm:rounded-[24px] sm:p-7">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F0FCEB] text-[#287D16] sm:mb-5">
                <Users size={22} />
              </div>

              <h2 className="text-lg font-semibold">Go with your people</h2>

              <p className="mt-2 max-w-md text-sm leading-6 text-[#777B76]">
                Share the events you love with friends and make plans to
                experience them together.
              </p>

              <Link
                href="/events"
                className="mt-5 inline-flex min-h-10 items-center justify-center rounded-full border border-[#E5E7E3] px-4 py-2.5 text-sm font-medium transition hover:bg-[#F6F7F4]"
              >
                Find something to do
              </Link>
            </div>

            <div className="min-w-0 rounded-[22px] border border-[#E7E9E5] bg-[#F7F9F4] p-5 sm:rounded-[24px] sm:p-7">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-[#287D16] sm:mb-5">
                <Building2 size={22} />
              </div>

              <h2 className="text-lg font-semibold">Manage your company</h2>

              <p className="mt-2 max-w-md text-sm leading-6 text-[#777B76]">
                Create your company profile, organise your team, and host events
                for your community.
              </p>

              <Link
                href="/account/companies/create"
                className="mt-5 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#59F033] px-5 py-3 text-sm font-semibold text-black transition hover:bg-[#48DF25]"
              >
                <Plus size={17} />
                Create company
              </Link>
            </div>
          </section>

          {/* Footer */}
          <footer className="mt-9 flex min-w-0 flex-col gap-3 border-t border-[#ECEEE9] py-5 text-xs text-[#858980] sm:mt-12 sm:flex-row sm:items-center sm:justify-between sm:py-6">
            <p className="leading-5">
              © {new Date().getFullYear()} Summits. Made for bringing people
              together.
            </p>

            <div className="flex flex-wrap gap-x-5 gap-y-3">
              <Link href="/events" className="transition hover:text-black">
                Explore
              </Link>
              <Link
                href="/account/profile"
                className="transition hover:text-black"
              >
                Profile
              </Link>
              <Link
                href="/account/settings"
                className="transition hover:text-black"
              >
                Settings
              </Link>
            </div>
          </footer>
        </div>
      </main>
    </div>
  );
}

type OverviewCardProps = {
  href: string;
  icon: ReactNode;
  label: string;
  description: string;
};

function OverviewCard({ href, icon, label, description }: OverviewCardProps) {
  return (
    <Link
      href={href}
      className="group flex min-w-0 flex-col rounded-[18px] border border-[#E7EAE4] bg-white p-3.5 transition hover:border-[#CFECC6] hover:bg-[#FBFDF9] sm:rounded-[22px] sm:p-5"
    >
      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F0FCEB] text-[#287D16] transition group-hover:bg-[#E5FADB] sm:h-11 sm:w-11 sm:rounded-2xl">
        {icon}
      </div>

      <h3 className="mt-3 break-words text-sm font-semibold tracking-tight sm:mt-5 sm:text-base">
        {label}
      </h3>

      <p className="mt-1.5 break-words text-xs leading-5 text-[#858980] sm:text-sm">
        {description}
      </p>
    </Link>
  );
}
