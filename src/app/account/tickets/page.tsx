"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Sidebar from "@/app/components/sidebar";
import {
  Bell,
  CalendarDays,
  Check,
  Clock3,
  MapPin,
  Search,
  Ticket,
  X,
  Plus,
} from "lucide-react";

type TicketStatus = "Confirmed" | "Pending" | "Cancelled";

type EventTicket = {
  id: string;
  eventId: string;
  title: string;
  organizer: string;
  date: string;
  time: string;
  venue: string;
  reference: string;
  status: TicketStatus;
  category: string;
  image: string;
};

const tickets: EventTicket[] = [
  {
    id: "1",
    eventId: "future-of-african-tech",
    title: "The Future of African Tech",
    organizer: "Techpoint Africa",
    date: "Saturday, December 12, 2026",
    time: "10:00 AM",
    venue: "Landmark Centre, Lagos",
    reference: "SUM-2026-001",
    status: "Confirmed",
    category: "Technology",
    image:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1400&q=90",
  },
  {
    id: "2",
    eventId: "creative-connect",
    title: "Creative Connect",
    organizer: "Creative House",
    date: "Friday, December 18, 2026",
    time: "2:00 PM",
    venue: "The Zone, Gbagada, Lagos",
    reference: "SUM-2026-002",
    status: "Pending",
    category: "Creative",
    image:
      "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=1400&q=90",
  },
  {
    id: "3",
    eventId: "founder-meetup",
    title: "Founder Meetup",
    organizer: "Startup Circle",
    date: "Sunday, November 15, 2026",
    time: "11:00 AM",
    venue: "Victoria Island, Lagos",
    reference: "SUM-2026-003",
    status: "Cancelled",
    category: "Networking",
    image:
      "https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=1400&q=90",
  },
];

const filters = ["All tickets", "Confirmed", "Pending", "Cancelled"];

function StatusBadge({ status }: { status: TicketStatus }) {
  const styles: Record<TicketStatus, string> = {
    Confirmed: "bg-[#effbea] text-[#247d19]",
    Pending: "bg-[#fff6df] text-[#946200]",
    Cancelled: "bg-[#fff0f0] text-[#c93636]",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${styles[status]}`}
    >
      {status === "Confirmed" && <Check size={14} />}
      {status === "Pending" && <Clock3 size={14} />}
      {status === "Cancelled" && <X size={14} />}
      {status}
    </span>
  );
}

function TicketsHeader() {
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#eeeeec] bg-white">
      <div className="flex h-[68px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
        {/* Mobile logo only */}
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
            style={{ filter: "brightness(0) saturate(100%)" }}
          />
        </Link>

        {/* Desktop page heading */}
        <div className="hidden lg:block">
          <h1 className="text-lg font-semibold tracking-tight text-[#171717]">
            My tickets
          </h1>
          <p className="mt-0.5 text-xs text-[#858585]">
            Manage your event tickets
          </p>
        </div>

        {/* Notifications */}
        <div className="relative ml-auto">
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
                    Ticket reminders and registration updates will appear here.
                  </p>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

function EventTicketCard({ ticket }: { ticket: EventTicket }) {
  return (
    <article className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-[#eeeeec] bg-white transition duration-200 hover:border-[#dcdcd7] hover:shadow-[0_8px_28px_rgba(0,0,0,0.05)]">
      <Link
        href={`/events/${ticket.eventId}`}
        aria-label={`View ${ticket.title}`}
        className="relative block aspect-[16/8] overflow-hidden bg-[#f2f2ef] sm:aspect-[16/7]"
      >
        <Image
          src={ticket.image}
          alt={ticket.title}
          fill
          unoptimized
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 700px"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />

        <div className="absolute left-4 top-4">
          <span className="rounded-full bg-white/95 px-3 py-1.5 text-xs font-medium text-[#303030]">
            {ticket.category}
          </span>
        </div>

        <div className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-5 sm:right-5">
          <p className="mb-1.5 text-sm font-medium text-white/80">
            {ticket.organizer}
          </p>
          <h2 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
            {ticket.title}
          </h2>
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f5f5f3] text-[#454545]">
              <CalendarDays size={18} strokeWidth={1.8} />
            </div>

            <div className="min-w-0">
              <p className="text-sm font-medium leading-5 text-[#262626]">
                {ticket.date}
              </p>
              <p className="mt-1 flex items-center gap-1.5 text-sm text-[#777]">
                <Clock3 size={14} />
                {ticket.time}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f5f5f3] text-[#454545]">
              <MapPin size={18} strokeWidth={1.8} />
            </div>

            <div className="min-w-0">
              <p className="text-sm font-medium text-[#262626]">Venue</p>
              <p className="mt-1 text-sm leading-5 text-[#777]">
                {ticket.venue}
              </p>
            </div>
          </div>
        </div>

        <div className="my-5 border-t border-dashed border-[#deded9]" />

        <div className="mt-auto flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <StatusBadge status={ticket.status} />
            <span className="text-xs text-[#888]">Ref: {ticket.reference}</span>
          </div>

          {ticket.status === "Confirmed" ? (
            <Link
              href={`/my-events/${ticket.eventId}/ticket`}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#59F033] px-5 py-3 text-sm font-semibold text-[#14210f] transition-colors hover:bg-[#49df25]"
            >
              <Ticket size={17} />
              Open ticket
            </Link>
          ) : ticket.status === "Pending" ? (
            <span className="inline-flex min-h-11 items-center justify-center rounded-xl bg-[#f6f6f6] px-5 py-3 text-sm font-medium text-[#737373]">
              Awaiting confirmation
            </span>
          ) : (
            <span className="inline-flex min-h-11 items-center justify-center rounded-xl bg-[#f6f6f6] px-5 py-3 text-sm font-medium text-[#737373]">
              Registration cancelled
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

export default function MyTicketsPage() {
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("All tickets");

  const filteredTickets = useMemo(() => {
    const query = search.trim().toLowerCase();

    return tickets.filter((ticket) => {
      const matchesSearch =
        !query ||
        ticket.title.toLowerCase().includes(query) ||
        ticket.organizer.toLowerCase().includes(query) ||
        ticket.venue.toLowerCase().includes(query) ||
        ticket.reference.toLowerCase().includes(query);

      const matchesFilter =
        activeFilter === "All tickets" || ticket.status === activeFilter;

      return matchesSearch && matchesFilter;
    });
  }, [search, activeFilter]);

  const confirmedCount = tickets.filter(
    (ticket) => ticket.status === "Confirmed"
  ).length;

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-white text-[#171717]">
      <Sidebar accountType="user" />

      <main className="min-h-screen w-full bg-white lg:ml-[270px] lg:w-[calc(100%-270px)]">
        <TicketsHeader />

        <div className="mx-auto w-full max-w-[1440px] px-5 pb-16 pt-7 sm:px-8 sm:pt-10 lg:px-10 xl:px-12">
          <section>
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div>
                <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                  My tickets
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-6 text-[#737373] sm:text-base">
                  Your event registrations and tickets, all in one place.
                </p>
              </div>

              <Link
                href="/events"
                className="inline-flex min-h-11 w-fit items-center justify-center gap-2 rounded-xl bg-[#59F033] px-5 py-3 text-sm font-semibold text-[#14210f] transition-colors hover:bg-[#49df25]"
              >
                <Plus size={17} />
                Explore events
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-b border-[#eeeeec] pb-5 text-sm">
              <div className="flex items-center gap-2 text-[#262626]">
                <Ticket size={17} />
                <span className="font-medium">
                  {tickets.length} registrations
                </span>
              </div>

              <div className="flex items-center gap-2 text-[#737373]">
                <Check size={17} />
                <span>{confirmedCount} confirmed</span>
              </div>
            </div>
          </section>

          <section className="mt-8">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="relative w-full lg:max-w-[360px]">
                <Search
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-[#a3a3a3]"
                />

                <input
                  type="search"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Find an event or ticket"
                  aria-label="Find an event or ticket"
                  className="h-12 w-full rounded-xl border border-[#e8e8e8] bg-white pl-11 pr-4 text-sm outline-none transition focus:border-[#59F033]"
                />
              </div>

              <div className="flex max-w-full gap-2 overflow-x-auto pb-1">
                {filters.map((filter) => (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setActiveFilter(filter)}
                    className={`shrink-0 rounded-full px-4 py-2.5 text-sm font-medium transition ${
                      activeFilter === filter
                        ? "bg-[#171717] text-white"
                        : "border border-[#e8e8e8] bg-white text-[#737373] hover:bg-[#f7f7f7]"
                    }`}
                  >
                    {filter}
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-5 mt-8 flex items-center justify-between">
              <h2 className="text-lg font-semibold tracking-tight">
                Your events
              </h2>

              <span className="text-sm text-[#888]">
                {filteredTickets.length}{" "}
                {filteredTickets.length === 1 ? "event" : "events"}
              </span>
            </div>

            {filteredTickets.length > 0 ? (
              <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
                {filteredTickets.map((ticket) => (
                  <EventTicketCard key={ticket.id} ticket={ticket} />
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-[#deded9] px-5 py-16 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f3fced] text-[#347e25]">
                  <Ticket size={22} />
                </div>

                <h3 className="mt-4 text-lg font-semibold">No tickets found</h3>

                <p className="mt-2 text-sm text-[#737373]">
                  Try a different search or choose another ticket status.
                </p>

                <button
                  type="button"
                  onClick={() => {
                    setSearch("");
                    setActiveFilter("All tickets");
                  }}
                  className="mt-5 rounded-xl bg-[#59F033] px-5 py-3 text-sm font-semibold text-[#14210f] hover:bg-[#49df25]"
                >
                  Clear filters
                </button>
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}
