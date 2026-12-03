"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  CalendarDays,
  CalendarCheck,
  Clock3,
  MapPin,
  Search,
  SlidersHorizontal,
  Ticket,
  CheckCircle2,
  Clock,
  XCircle,
  X,
  Plus,
  Bell,
} from "lucide-react";
import Sidebar from "@/app/components/sidebar";

type EventStatus = "Confirmed" | "Pending" | "Cancelled";
type EventPeriod = "Upcoming" | "Past";

type RegisteredEvent = {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  venue: string;
  category: "Technology" | "Business" | "Creative" | "Community";
  status: EventStatus;
  period: EventPeriod;
  image: string;
  ticketType: string;
  ticketCode: string;
};

const registeredEvents: RegisteredEvent[] = [
  {
    id: "EVT001",
    title: "The Future of Artificial Intelligence",
    description:
      "Explore how artificial intelligence is transforming businesses and the future of work.",
    date: "Dec 12, 2026",
    time: "10:00 AM",
    venue: "Landmark Centre, Lagos",
    category: "Technology",
    status: "Confirmed",
    period: "Upcoming",
    image: "/images/ai-event.jpg",
    ticketType: "General Admission",
    ticketCode: "SUM-AI-2026",
  },
  {
    id: "EVT002",
    title: "African Business Leadership Summit",
    description:
      "A gathering of founders, executives and industry leaders discussing the next phase of African business.",
    date: "Dec 18, 2026",
    time: "9:00 AM",
    venue: "Eko Hotel, Lagos",
    category: "Business",
    status: "Confirmed",
    period: "Upcoming",
    image: "/images/business-event.jpg",
    ticketType: "Standard Pass",
    ticketCode: "SUM-BIZ-2026",
  },
  {
    id: "EVT003",
    title: "Design and Creativity Conference",
    description:
      "Connect with designers and creative professionals building meaningful digital experiences.",
    date: "Dec 22, 2026",
    time: "11:00 AM",
    venue: "Victoria Island, Lagos",
    category: "Creative",
    status: "Pending",
    period: "Upcoming",
    image: "/images/design-event.jpg",
    ticketType: "General Admission",
    ticketCode: "SUM-DES-2026",
  },
  {
    id: "EVT004",
    title: "Community Builders Meetup",
    description:
      "Meet people building stronger communities through collaboration, technology and shared ideas.",
    date: "Nov 15, 2026",
    time: "12:00 PM",
    venue: "Yaba, Lagos",
    category: "Community",
    status: "Confirmed",
    period: "Past",
    image: "/images/community-event.jpg",
    ticketType: "Community Pass",
    ticketCode: "SUM-COM-2026",
  },
  {
    id: "EVT005",
    title: "Technology and Innovation Forum",
    description:
      "Discover emerging technologies and practical ideas shaping the next generation of digital products.",
    date: "Oct 20, 2026",
    time: "10:00 AM",
    venue: "Lagos Continental Hotel",
    category: "Technology",
    status: "Cancelled",
    period: "Past",
    image: "/images/technology-event.jpg",
    ticketType: "Standard Pass",
    ticketCode: "SUM-TEC-2026",
  },
];

function StatusBadge({ status }: { status: EventStatus }) {
  const styles: Record<EventStatus, string> = {
    Confirmed: "bg-[#effbea] text-[#247d19]",
    Pending: "bg-[#fff6df] text-[#946200]",
    Cancelled: "bg-[#fff0f0] text-[#c93636]",
  };

  const StatusIcon = {
    Confirmed: CheckCircle2,
    Pending: Clock,
    Cancelled: XCircle,
  }[status];

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${styles[status]}`}
    >
      <StatusIcon size={14} strokeWidth={2} />
      {status}
    </span>
  );
}

function SummaryCard({
  label,
  value,
  description,
  icon: Icon,
}: {
  label: string;
  value: number;
  description: string;
  icon: typeof CalendarDays;
}) {
  return (
    <div className="rounded-2xl border border-[#eeeeec] bg-white p-5 sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-[#737373]">{label}</p>
          <p className="mt-3 text-3xl font-semibold tracking-tight text-[#171717]">
            {value}
          </p>
          <p className="mt-2 text-xs text-[#8a8a8a]">{description}</p>
        </div>

        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#f3fced] text-[#347e25]">
          <Icon size={21} strokeWidth={1.8} />
        </div>
      </div>
    </div>
  );
}

function EventsHeader() {
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#eeeeec] bg-white">
      <div className="flex h-[68px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
        {/* Mobile Summits logo */}
        <Link
          href="/events"
          aria-label="Summits home"
          className="relative flex h-10 w-36 shrink-0 items-center lg:hidden"
        >
          <Image
            src="/images/logo.png"
            alt="Summits"
            fill
            priority
            sizes="144px"
            className="object-contain object-left"
            style={{
              filter: "brightness(0) saturate(100%)",
            }}
          />
        </Link>

        {/* Desktop header title */}
        <div className="hidden lg:block">
          <h1 className="text-lg font-semibold tracking-tight text-[#171717]">
            My events
          </h1>
          <p className="mt-0.5 text-xs text-[#858585]">
            Manage your event registrations
          </p>
        </div>

        {/* Header actions */}
        <div className="ml-auto flex items-center gap-3">
          <div className="relative">
            <button
              type="button"
              aria-label="Notifications"
              aria-expanded={notificationsOpen}
              onClick={() => setNotificationsOpen((previous) => !previous)}
              className={`relative flex h-10 w-10 items-center justify-center rounded-xl border transition-colors ${
                notificationsOpen
                  ? "border-[#d9d9d6] bg-[#f7f7f5]"
                  : "border-[#eeeeec] bg-white hover:bg-[#f7f7f5]"
              }`}
            >
              <Bell size={19} strokeWidth={1.8} className="text-[#303030]" />

              <span className="absolute right-[9px] top-[8px] h-2 w-2 rounded-full border-2 border-white bg-[#59F033]" />
            </button>

            {notificationsOpen && (
              <>
                <button
                  type="button"
                  aria-label="Close notifications"
                  className="fixed inset-0 z-40 cursor-default"
                  onClick={() => setNotificationsOpen(false)}
                />

                <div className="absolute right-0 top-12 z-50 w-[min(340px,calc(100vw-32px))] overflow-hidden rounded-2xl border border-[#eeeeec] bg-white shadow-[0_12px_40px_rgba(0,0,0,0.10)]">
                  <div className="flex items-center justify-between border-b border-[#f0f0ee] px-5 py-4">
                    <div>
                      <h2 className="text-sm font-semibold text-[#171717]">
                        Notifications
                      </h2>
                      <p className="mt-1 text-xs text-[#858585]">
                        Your latest updates
                      </p>
                    </div>

                    <button
                      type="button"
                      aria-label="Close notifications"
                      onClick={() => setNotificationsOpen(false)}
                      className="flex h-8 w-8 items-center justify-center rounded-lg text-[#737373] transition-colors hover:bg-[#f5f5f3]"
                    >
                      <X size={16} />
                    </button>
                  </div>

                  <div className="px-5 py-8 text-center">
                    <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-[#f3fced] text-[#347e25]">
                      <Bell size={20} strokeWidth={1.8} />
                    </div>

                    <p className="mt-3 text-sm font-medium text-[#303030]">
                      You&apos;re all caught up
                    </p>

                    <p className="mx-auto mt-1.5 max-w-[230px] text-xs leading-5 text-[#858585]">
                      Event reminders and registration updates will appear here.
                    </p>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

export default function Myevents() {
  const [activeTab, setActiveTab] = useState<"Upcoming" | "Past">("Upcoming");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All categories");
  const [selectedStatus, setSelectedStatus] = useState("All statuses");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const upcomingEvents = registeredEvents.filter(
    (event) => event.period === "Upcoming"
  );

  const pastEvents = registeredEvents.filter(
    (event) => event.period === "Past"
  );

  const confirmedEvents = registeredEvents.filter(
    (event) => event.status === "Confirmed"
  );

  const filteredEvents = useMemo(() => {
    const events = activeTab === "Upcoming" ? upcomingEvents : pastEvents;

    return events.filter((event) => {
      const query = searchQuery.toLowerCase();

      const matchesSearch =
        event.title.toLowerCase().includes(query) ||
        event.venue.toLowerCase().includes(query) ||
        event.category.toLowerCase().includes(query);

      const matchesCategory =
        selectedCategory === "All categories" ||
        event.category === selectedCategory;

      const matchesStatus =
        selectedStatus === "All statuses" || event.status === selectedStatus;

      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [
    activeTab,
    searchQuery,
    selectedCategory,
    selectedStatus,
    upcomingEvents,
    pastEvents,
  ]);

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedCategory("All categories");
    setSelectedStatus("All statuses");
  };

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-white text-[#171717]">
      <style jsx global>{`
        html,
        body {
          overflow-x: hidden;
          background: #ffffff;
        }

        * {
          scrollbar-width: none;
        }

        *::-webkit-scrollbar {
          display: none;
          width: 0;
          height: 0;
        }

        input,
        select,
        button {
          font: inherit;
        }
      `}</style>

      <Sidebar accountType="user" />

      <main className="min-h-screen w-full bg-white lg:ml-[270px] lg:w-[calc(100%-270px)]">
        <EventsHeader />

        <div className="mx-auto w-full max-w-[1440px] px-5 pb-14 pt-7 sm:px-8 sm:pt-10 lg:px-10 xl:px-12">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-medium text-[#737373]">
                Your activity
              </p>

              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#171717] sm:text-4xl">
                My events
              </h2>

              <p className="mt-2 max-w-xl text-sm leading-6 text-[#737373]">
                Keep track of your registrations and get ready for your next
                experience.
              </p>
            </div>

            <Link
              href="/events"
              className="inline-flex h-11 w-fit items-center justify-center gap-2 rounded-xl bg-[#59F033] px-5 text-sm font-semibold text-[#14220f] transition-colors hover:bg-[#49df25]"
            >
              <Plus size={17} />
              Discover events
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <SummaryCard
              label="Total registrations"
              value={registeredEvents.length}
              description="Across all your events"
              icon={Ticket}
            />

            <SummaryCard
              label="Upcoming events"
              value={upcomingEvents.length}
              description="Events on your calendar"
              icon={CalendarDays}
            />

            <SummaryCard
              label="Confirmed tickets"
              value={confirmedEvents.length}
              description="Registrations confirmed"
              icon={CalendarCheck}
            />

            <SummaryCard
              label="Pending registrations"
              value={
                registeredEvents.filter((event) => event.status === "Pending")
                  .length
              }
              description="Awaiting confirmation"
              icon={Clock3}
            />
          </div>

          <section className="mt-10">
            <div className="flex flex-col gap-5 border-b border-[#eeeeec] pb-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex gap-6">
                {(["Upcoming", "Past"] as const).map((tab) => {
                  const isActive = activeTab === tab;
                  const count =
                    tab === "Upcoming"
                      ? upcomingEvents.length
                      : pastEvents.length;

                  return (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setActiveTab(tab)}
                      className={`relative flex items-center gap-2 pb-1 text-sm font-semibold transition-colors ${
                        isActive
                          ? "text-[#171717]"
                          : "text-[#858585] hover:text-[#303030]"
                      }`}
                    >
                      {tab}

                      <span
                        className={`rounded-full px-2 py-0.5 text-xs ${
                          isActive
                            ? "bg-[#f0f0ed] text-[#303030]"
                            : "bg-[#f7f7f5] text-[#858585]"
                        }`}
                      >
                        {count}
                      </span>

                      {isActive && (
                        <span className="absolute -bottom-[22px] left-0 right-0 h-[2px] rounded-full bg-[#59F033]" />
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <div className="relative min-w-0 sm:w-[260px]">
                  <Search
                    size={17}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8a8a8a]"
                  />

                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(event) => setSearchQuery(event.target.value)}
                    placeholder="Search your events"
                    className="h-11 w-full rounded-xl border border-[#e9e9e6] bg-white pl-10 pr-4 text-sm text-[#171717] outline-none transition focus:border-[#59F033] focus:ring-2 focus:ring-[#59F033]/15"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => setFiltersOpen((previous) => !previous)}
                  className={`inline-flex h-11 items-center justify-center gap-2 rounded-xl border px-4 text-sm font-medium transition-colors ${
                    filtersOpen ||
                    selectedCategory !== "All categories" ||
                    selectedStatus !== "All statuses"
                      ? "border-[#cfecc7] bg-[#f5fcf1] text-[#285b1e]"
                      : "border-[#e9e9e6] bg-white text-[#303030] hover:bg-[#f8f8f6]"
                  }`}
                >
                  <SlidersHorizontal size={17} />
                  Filters
                  {(selectedCategory !== "All categories" ||
                    selectedStatus !== "All statuses") && (
                    <span className="h-2 w-2 rounded-full bg-[#59F033]" />
                  )}
                </button>
              </div>
            </div>

            {filtersOpen && (
              <div className="mt-5 rounded-2xl border border-[#eeeeec] bg-[#fcfcfb] p-4 sm:p-5">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
                  <div className="flex-1">
                    <label
                      htmlFor="event-category"
                      className="mb-2 block text-xs font-semibold text-[#626262]"
                    >
                      Category
                    </label>

                    <select
                      id="event-category"
                      value={selectedCategory}
                      onChange={(event) =>
                        setSelectedCategory(event.target.value)
                      }
                      className="h-11 w-full rounded-xl border border-[#e9e9e6] bg-white px-3 text-sm outline-none focus:border-[#59F033]"
                    >
                      <option>All categories</option>
                      <option>Technology</option>
                      <option>Business</option>
                      <option>Creative</option>
                      <option>Community</option>
                    </select>
                  </div>

                  <div className="flex-1">
                    <label
                      htmlFor="event-status"
                      className="mb-2 block text-xs font-semibold text-[#626262]"
                    >
                      Registration status
                    </label>

                    <select
                      id="event-status"
                      value={selectedStatus}
                      onChange={(event) =>
                        setSelectedStatus(event.target.value)
                      }
                      className="h-11 w-full rounded-xl border border-[#e9e9e6] bg-white px-3 text-sm outline-none focus:border-[#59F033]"
                    >
                      <option>All statuses</option>
                      <option>Confirmed</option>
                      <option>Pending</option>
                      <option>Cancelled</option>
                    </select>
                  </div>

                  <button
                    type="button"
                    onClick={clearFilters}
                    className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl px-4 text-sm font-medium text-[#666666] transition-colors hover:bg-[#f0f0ed] hover:text-[#171717]"
                  >
                    <X size={15} />
                    Clear filters
                  </button>
                </div>
              </div>
            )}

            <div className="mt-6 flex items-center justify-between gap-4">
              <p className="text-sm text-[#737373]">
                Showing{" "}
                <span className="font-semibold text-[#303030]">
                  {filteredEvents.length}
                </span>{" "}
                {filteredEvents.length === 1 ? "event" : "events"}
              </p>

              {(searchQuery ||
                selectedCategory !== "All categories" ||
                selectedStatus !== "All statuses") && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="text-sm font-medium text-[#347e25] hover:text-[#245d19]"
                >
                  Reset search
                </button>
              )}
            </div>

            {filteredEvents.length > 0 ? (
              <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
                {filteredEvents.map((event) => (
                  <article
                    key={event.id}
                    className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-[#eeeeec] bg-white transition duration-200 hover:border-[#dcdcd7] hover:shadow-[0_8px_28px_rgba(0,0,0,0.05)]"
                  >
                    <div className="relative h-[190px] overflow-hidden bg-[#f2f2ef]">
                      <Image
                        src={event.image}
                        alt={event.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />

                      <div className="absolute left-4 top-4">
                        <span className="inline-flex rounded-full border border-white/70 bg-white/95 px-3 py-1.5 text-xs font-medium text-[#303030]">
                          {event.category}
                        </span>
                      </div>

                      <div className="absolute right-4 top-4">
                        <StatusBadge status={event.status} />
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col p-5">
                      <h3 className="line-clamp-2 text-lg font-semibold leading-6 tracking-tight text-[#171717]">
                        {event.title}
                      </h3>

                      <p className="mt-2 line-clamp-2 text-sm leading-6 text-[#777777]">
                        {event.description}
                      </p>

                      <div className="mt-5 space-y-3">
                        <div className="flex items-start gap-3">
                          <CalendarDays
                            size={17}
                            className="mt-0.5 shrink-0 text-[#777777]"
                          />

                          <div>
                            <p className="text-sm font-medium text-[#303030]">
                              {event.date}
                            </p>
                            <p className="mt-0.5 text-xs text-[#858585]">
                              {event.time}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-start gap-3">
                          <MapPin
                            size={17}
                            className="mt-0.5 shrink-0 text-[#777777]"
                          />

                          <p className="text-sm leading-5 text-[#555555]">
                            {event.venue}
                          </p>
                        </div>

                        <div className="flex items-start gap-3">
                          <Ticket
                            size={17}
                            className="mt-0.5 shrink-0 text-[#777777]"
                          />

                          <div>
                            <p className="text-sm text-[#555555]">
                              {event.ticketType}
                            </p>
                            <p className="mt-0.5 text-xs text-[#858585]">
                              Ticket ID: {event.ticketCode}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="mt-6 border-t border-[#eeeeec] pt-4">
                        {event.status === "Cancelled" ? (
                          <div className="flex min-h-10 items-center justify-center rounded-xl bg-[#f7f7f5] px-4 text-sm font-medium text-[#777777]">
                            Registration cancelled
                          </div>
                        ) : event.status === "Pending" ? (
                          <div className="flex min-h-10 items-center justify-center rounded-xl bg-[#fff9e9] px-4 text-sm font-medium text-[#946200]">
                            Awaiting confirmation
                          </div>
                        ) : (
                          <div className="grid grid-cols-2 gap-3">
                            <Link
                              href={`/events/${event.id}`}
                              className="inline-flex min-h-10 items-center justify-center rounded-xl border border-[#e9e9e6] px-3 text-sm font-semibold text-[#303030] transition-colors hover:bg-[#f7f7f5]"
                            >
                              Event details
                            </Link>

                            <Link
                              href={`/my-events/${event.id}/ticket`}
                              className="inline-flex min-h-10 items-center justify-center gap-2 rounded-xl bg-[#59F033] px-3 text-sm font-semibold text-[#14220f] transition-colors hover:bg-[#49df25]"
                            >
                              <Ticket size={15} />
                              View ticket
                            </Link>
                          </div>
                        )}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="mt-6 rounded-2xl border border-dashed border-[#deded9] px-5 py-16 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f3fced] text-[#347e25]">
                  <CalendarDays size={25} strokeWidth={1.7} />
                </div>

                <h3 className="mt-4 text-base font-semibold text-[#171717]">
                  No events found
                </h3>

                <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-[#777777]">
                  {searchQuery ||
                  selectedCategory !== "All categories" ||
                  selectedStatus !== "All statuses"
                    ? "Try changing your search or filters to find your registrations."
                    : activeTab === "Upcoming"
                    ? "You have no upcoming registrations yet. Discover an event and reserve your spot."
                    : "Your past registrations will appear here."}
                </p>

                {searchQuery ||
                selectedCategory !== "All categories" ||
                selectedStatus !== "All statuses" ? (
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="mt-5 inline-flex h-10 items-center justify-center rounded-xl border border-[#e9e9e6] px-4 text-sm font-semibold text-[#303030] transition-colors hover:bg-[#f7f7f5]"
                  >
                    Clear filters
                  </button>
                ) : activeTab === "Upcoming" ? (
                  <Link
                    href="/events"
                    className="mt-5 inline-flex h-10 items-center justify-center rounded-xl bg-[#59F033] px-4 text-sm font-semibold text-[#14220f] transition-colors hover:bg-[#49df25]"
                  >
                    Explore events
                  </Link>
                ) : null}
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}
