"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Sidebar from "@/app/components/sidebar";
import {
  Bell,
  Search,
  Plus,
  CalendarDays,
  Building2,
  Ticket,
  Wallet,
  Users,
  MapPin,
  Clock3,
  Eye,
  BadgeCheck,
  ChevronDown,
  X,
  LayoutDashboard,
  ArrowUpRight,
} from "lucide-react";

type Company = {
  id: string;
  name: string;
  initials: string;
  description: string;
  followers: number;
  ticketsSold: number;
  revenue: number;
  color: string;
  verified: boolean;
  createdAt: string;
};

type EventItem = {
  id: string;
  companyId: string;
  title: string;
  date: string;
  time: string;
  venue: string;
  attendees: number;
  capacity: number;
  revenue: number;
};

const companiesData: Company[] = [
  {
    id: "techpoint-africa",
    name: "TechPoint Africa",
    initials: "TA",
    description:
      "Connecting Africa's technology ecosystem through events, innovation and conversations.",
    followers: 1248,
    ticketsSold: 324,
    revenue: 1620000,
    color: "bg-blue-50 text-blue-700",
    verified: true,
    createdAt: "Nov 2, 2026",
  },
  {
    id: "creative-house",
    name: "Creative House",
    initials: "CH",
    description:
      "A community for designers, creators and creative entrepreneurs.",
    followers: 864,
    ticketsSold: 186,
    revenue: 930000,
    color: "bg-purple-50 text-purple-700",
    verified: true,
    createdAt: "Nov 5, 2026",
  },
  {
    id: "startup-circle",
    name: "Startup Circle",
    initials: "SC",
    description:
      "Helping founders connect, exchange knowledge and build stronger businesses.",
    followers: 532,
    ticketsSold: 92,
    revenue: 460000,
    color: "bg-orange-50 text-orange-700",
    verified: true,
    createdAt: "Nov 9, 2026",
  },
];

const eventsData: EventItem[] = [
  {
    id: "african-tech-summit",
    companyId: "techpoint-africa",
    title: "African Tech Summit 2026",
    date: "Dec 12, 2026",
    time: "10:00 AM",
    venue: "Landmark Centre, Lagos",
    attendees: 324,
    capacity: 500,
    revenue: 1620000,
  },
  {
    id: "creative-business-forum",
    companyId: "creative-house",
    title: "Creative Business Forum",
    date: "Dec 18, 2026",
    time: "11:00 AM",
    venue: "Online event",
    attendees: 186,
    capacity: 300,
    revenue: 930000,
  },
  {
    id: "founders-networking-night",
    companyId: "startup-circle",
    title: "Founders Networking Night",
    date: "Jan 8, 2027",
    time: "5:00 PM",
    venue: "Victoria Island, Lagos",
    attendees: 92,
    capacity: 150,
    revenue: 460000,
  },
];

type TabName = "Overview" | "Companies" | "Events";

const formatNumber = (value: number) =>
  new Intl.NumberFormat("en-NG").format(value);

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(value);

export default function CompanyDashboard() {
  const [activeTab, setActiveTab] = useState<TabName>("Overview");
  const [search, setSearch] = useState("");
  const [companyFilter, setCompanyFilter] = useState("All");
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  const totalCompanies = companiesData.length;
  const totalEvents = eventsData.length;

  const totalTickets = companiesData.reduce(
    (total, company) => total + company.ticketsSold,
    0
  );

  const totalRevenue = companiesData.reduce(
    (total, company) => total + company.revenue,
    0
  );

  const totalFollowers = companiesData.reduce(
    (total, company) => total + company.followers,
    0
  );

  const companyLookup = useMemo(
    () => new Map(companiesData.map((company) => [company.id, company])),
    []
  );

  const filteredCompanies = companiesData.filter((company) => {
    const query = search.toLowerCase();

    return (
      company.name.toLowerCase().includes(query) ||
      company.description.toLowerCase().includes(query)
    );
  });

  const filteredEvents = eventsData.filter((event) => {
    const company = companyLookup.get(event.companyId);
    const query = search.toLowerCase();

    const matchesSearch =
      event.title.toLowerCase().includes(query) ||
      event.venue.toLowerCase().includes(query) ||
      (company?.name.toLowerCase().includes(query) ?? false);

    const matchesCompany =
      companyFilter === "All" || event.companyId === companyFilter;

    return matchesSearch && matchesCompany;
  });

  const tabs: TabName[] = ["Overview", "Companies", "Events"];

  const stats = [
    {
      title: "Total companies",
      value: formatNumber(totalCompanies),
      description: "Companies registered",
      icon: Building2,
    },
    {
      title: "Total events",
      value: formatNumber(totalEvents),
      description: "Events created across all companies",
      icon: CalendarDays,
    },
    {
      title: "Total ticket revenue",
      value: formatCurrency(totalRevenue),
      description: `${formatNumber(totalTickets)} tickets sold`,
      icon: Wallet,
    },
  ];

  return (
    <div className="min-h-screen bg-white text-gray-950">
      <Sidebar accountType="company" />

      <main className="min-h-screen bg-white pb-10 lg:ml-[250px]">
        <header className="sticky top-0 z-30 border-b border-gray-100 bg-white">
          <div className="flex min-h-[72px] items-center justify-between gap-4 px-4 sm:px-8 lg:px-10">
            <div className="min-w-0">
              <p className="text-xs text-gray-500">Summits administration</p>
              <h1 className="text-lg font-semibold tracking-tight">
                Platform overview
              </h1>
            </div>

            <div className="flex items-center gap-2 sm:gap-3">
              <button
                type="button"
                onClick={() => setNotificationsOpen((open) => !open)}
                aria-label="Toggle notifications"
                className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-gray-200 bg-white text-gray-600 transition hover:bg-gray-50"
              >
                <Bell size={19} />
                <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#59F033] ring-2 ring-white" />
              </button>

              <Link
                href="/dashboard/company/create"
                className="inline-flex h-10 shrink-0 items-center gap-2 rounded-xl bg-[#59F033] px-3 text-sm font-semibold text-black transition hover:bg-[#48df25] sm:px-4"
              >
                <Plus size={17} />
                <span className="hidden sm:inline">Add company</span>
                <span className="sm:hidden">Add</span>
              </Link>
            </div>
          </div>

          {notificationsOpen && (
            <div className="absolute right-4 top-[62px] z-50 w-[min(350px,calc(100vw-32px))] rounded-2xl border border-gray-200 bg-white p-5 shadow-lg sm:right-8">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">Notifications</h3>
                <button
                  type="button"
                  aria-label="Close notifications"
                  onClick={() => setNotificationsOpen(false)}
                  className="rounded-lg p-1 text-gray-500 hover:bg-gray-100"
                >
                  <X size={17} />
                </button>
              </div>

              <p className="mt-2 text-sm leading-6 text-gray-500">
                Notifications will appear here when connected to your backend.
              </p>
            </div>
          )}
        </header>

        <div className="mx-auto max-w-[1600px] space-y-8 px-4 py-6 sm:px-8 lg:px-10 lg:py-8">
          <section>
            <div className="mb-3 flex items-center gap-2 text-sm text-gray-500">
              <LayoutDashboard size={16} />
              <span>Platform dashboard</span>
            </div>

            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Everything happening on Summits
            </h2>

            <p className="mt-2 max-w-2xl text-sm leading-6 text-gray-500">
              Monitor all registered companies, events, ticket activity and
              revenue from one central dashboard.
            </p>
          </section>

          {/* Overview statistics */}
          <section className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {stats.map((stat) => {
              const Icon = stat.icon;

              return (
                <div
                  key={stat.title}
                  className="flex min-h-[176px] flex-col rounded-2xl border border-gray-200 bg-white p-5 transition duration-200 hover:border-gray-300"
                >
                  <div className="flex items-start justify-between gap-4">
                    <p className="text-sm font-medium leading-5 text-gray-500">
                      {stat.title}
                    </p>

                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F2FBEF] text-gray-800">
                      <Icon size={20} strokeWidth={1.8} />
                    </span>
                  </div>

                  <div className="mt-auto pt-5">
                    <p className="break-words text-2xl font-semibold tracking-tight sm:text-3xl">
                      {stat.value}
                    </p>
                    <p className="mt-2 text-xs leading-5 text-gray-500">
                      {stat.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </section>

          {/* Secondary statistics */}
          <section className="grid grid-cols-1 items-stretch gap-4 md:grid-cols-2">
            <div className="flex min-h-[142px] flex-col justify-between rounded-2xl border border-gray-200 bg-white p-5 transition hover:border-gray-300">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gray-50 text-gray-700">
                  <Users size={20} strokeWidth={1.8} />
                </span>

                <div>
                  <p className="text-sm font-medium text-gray-500">
                    Company followers
                  </p>
                  <p className="mt-1 text-xs text-gray-400">
                    Combined audience across companies
                  </p>
                </div>
              </div>

              <p className="mt-5 text-2xl font-semibold tracking-tight">
                {formatNumber(totalFollowers)}
              </p>
            </div>

            <div className="flex min-h-[142px] flex-col justify-between rounded-2xl border border-gray-200 bg-white p-5 transition hover:border-gray-300">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gray-50 text-gray-700">
                  <Ticket size={20} strokeWidth={1.8} />
                </span>

                <div>
                  <p className="text-sm font-medium text-gray-500">
                    Tickets sold
                  </p>
                  <p className="mt-1 text-xs text-gray-400">
                    Tickets sold across all companies
                  </p>
                </div>
              </div>

              <p className="mt-5 text-2xl font-semibold tracking-tight">
                {formatNumber(totalTickets)}
              </p>
            </div>
          </section>

          {/* Dashboard navigation */}
          <nav className="flex gap-1 overflow-x-auto border-b border-gray-200">
            {tabs.map((tab) => {
              const active = activeTab === tab;
              const Icon =
                tab === "Overview"
                  ? LayoutDashboard
                  : tab === "Companies"
                  ? Building2
                  : CalendarDays;

              const count =
                tab === "Companies"
                  ? totalCompanies
                  : tab === "Events"
                  ? totalEvents
                  : null;

              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => {
                    setActiveTab(tab);
                    setSearch("");
                  }}
                  className={`flex shrink-0 items-center gap-2 border-b-2 px-4 py-3 text-sm font-medium transition ${
                    active
                      ? "border-[#59F033] text-gray-950"
                      : "border-transparent text-gray-500 hover:text-gray-900"
                  }`}
                >
                  <Icon size={17} />
                  {tab}

                  {count !== null && (
                    <span className="rounded-md bg-gray-100 px-1.5 py-0.5 text-[11px] text-gray-600">
                      {count}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {activeTab === "Overview" && (
            <div className="grid grid-cols-1 items-start gap-6">
              {/* Companies list */}
              <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
                <div className="flex flex-col gap-3 border-b border-gray-100 p-5 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="font-semibold">All companies</h3>
                    <p className="mt-1 text-sm text-gray-500">
                      Every company currently listed on Summits.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveTab("Companies")}
                    className="text-sm font-medium text-gray-700 hover:text-black"
                  >
                    View all
                  </button>
                </div>

                <div className="divide-y divide-gray-100">
                  {companiesData.map((company) => (
                    <div
                      key={company.id}
                      className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <span
                          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-sm font-bold ${company.color}`}
                        >
                          {company.initials}
                        </span>

                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <h4 className="truncate text-sm font-semibold">
                              {company.name}
                            </h4>

                            {company.verified && (
                              <BadgeCheck
                                size={15}
                                className="shrink-0 text-green-700"
                              />
                            )}
                          </div>

                          <p className="mt-1 line-clamp-2 max-w-lg text-xs leading-5 text-gray-500">
                            {company.description}
                          </p>

                          <p className="mt-2 text-xs text-gray-400">
                            {formatNumber(company.followers)} followers
                          </p>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-6 pl-[60px] sm:pl-0">
                        <div className="min-w-20">
                          <p className="text-xs text-gray-500">Events</p>
                          <p className="mt-1 text-sm font-semibold">
                            {
                              eventsData.filter(
                                (event) => event.companyId === company.id
                              ).length
                            }
                          </p>
                        </div>

                        <div className="min-w-28">
                          <p className="text-xs text-gray-500">Revenue</p>
                          <p className="mt-1 text-sm font-semibold">
                            {formatCurrency(company.revenue)}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Events list */}
              <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
                <div className="flex flex-col gap-3 border-b border-gray-100 p-5 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="font-semibold">All events</h3>
                    <p className="mt-1 text-sm text-gray-500">
                      Events from every company on the platform.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveTab("Events")}
                    className="text-sm font-medium text-gray-700 hover:text-black"
                  >
                    View all
                  </button>
                </div>

                <div className="divide-y divide-gray-100">
                  {eventsData.map((event) => {
                    const company = companyLookup.get(event.companyId);
                    const percentage =
                      event.capacity > 0
                        ? Math.min(
                            100,
                            Math.round((event.attendees / event.capacity) * 100)
                          )
                        : 0;

                    return (
                      <div
                        key={event.id}
                        className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center"
                      >
                        <div className="flex min-w-0 items-start gap-3">
                          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gray-50">
                            <CalendarDays size={19} />
                          </span>

                          <div className="min-w-0">
                            <h4 className="text-sm font-semibold">
                              {event.title}
                            </h4>

                            <p className="mt-1 text-xs text-gray-500">
                              {company?.name ?? "Unknown company"}
                            </p>

                            <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs text-gray-500">
                              <span className="flex items-center gap-1">
                                <CalendarDays size={13} />
                                {event.date}
                              </span>

                              <span className="flex items-center gap-1">
                                <MapPin size={13} />
                                {event.venue}
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 items-center gap-5 pl-14 sm:pl-0">
                          <div className="min-w-24">
                            <p className="text-xs text-gray-500">
                              Registrations
                            </p>

                            <p className="mt-1 text-sm font-semibold">
                              {event.attendees}/{event.capacity}
                            </p>

                            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-gray-100">
                              <div
                                className="h-full rounded-full bg-[#59F033]"
                                style={{ width: `${percentage}%` }}
                              />
                            </div>
                          </div>

                          <div>
                            <p className="text-xs text-gray-500">Revenue</p>
                            <p className="mt-1 text-sm font-semibold">
                              {formatCurrency(event.revenue)}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            </div>
          )}

          {activeTab === "Companies" && (
            <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
              <div className="flex flex-col gap-4 border-b border-gray-100 p-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="text-lg font-semibold">All companies</h3>
                  <p className="mt-1 text-sm text-gray-500">
                    Browse every company registered on Summits.
                  </p>
                </div>

                <Link
                  href="/dashboard/company/create"
                  className="inline-flex h-10 w-fit items-center gap-2 rounded-xl bg-[#59F033] px-4 text-sm font-semibold text-black hover:bg-[#48df25]"
                >
                  <Plus size={16} />
                  Add company
                </Link>
              </div>

              <div className="p-5">
                <SearchInput value={search} onChange={setSearch} />
              </div>

              {filteredCompanies.length ? (
                <div className="grid grid-cols-1 gap-4 px-5 pb-5 md:grid-cols-2 2xl:grid-cols-3">
                  {filteredCompanies.map((company) => {
                    const companyEvents = eventsData.filter(
                      (event) => event.companyId === company.id
                    );

                    return (
                      <article
                        key={company.id}
                        className="flex h-full flex-col rounded-2xl border border-gray-200 p-5 transition duration-200 hover:border-gray-300"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <span
                            className={`flex h-12 w-12 items-center justify-center rounded-xl text-sm font-bold ${company.color}`}
                          >
                            {company.initials}
                          </span>

                          {company.verified && (
                            <BadgeCheck size={19} className="text-green-700" />
                          )}
                        </div>

                        <h4 className="mt-4 text-base font-semibold">
                          {company.name}
                        </h4>

                        <p className="mt-2 min-h-[72px] text-sm leading-6 text-gray-500">
                          {company.description}
                        </p>

                        <div className="mt-5 grid grid-cols-2 gap-3">
                          <MiniStat
                            label="Events"
                            value={String(companyEvents.length)}
                          />
                          <MiniStat
                            label="Followers"
                            value={formatNumber(company.followers)}
                          />
                          <MiniStat
                            label="Tickets sold"
                            value={formatNumber(company.ticketsSold)}
                          />
                          <MiniStat
                            label="Revenue"
                            value={formatCurrency(company.revenue)}
                          />
                        </div>

                        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-4 mt-5">
                          <span className="text-xs text-gray-500">
                            Joined {company.createdAt}
                          </span>

                          <Link
                            href={`/dashboard/company/${company.id}`}
                            className="inline-flex items-center gap-1 text-sm font-medium hover:underline"
                          >
                            View company
                            <ArrowUpRight size={15} />
                          </Link>
                        </div>
                      </article>
                    );
                  })}
                </div>
              ) : (
                <EmptyState
                  title="No companies found"
                  description="Try another company name or search term."
                  onAction={() => setSearch("")}
                  actionLabel="Clear search"
                />
              )}
            </section>
          )}

          {activeTab === "Events" && (
            <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
              <div className="border-b border-gray-100 p-5">
                <h3 className="text-lg font-semibold">All events</h3>
                <p className="mt-1 text-sm text-gray-500">
                  Search and manage events across every company.
                </p>
              </div>

              <div className="flex flex-col gap-3 p-5 lg:flex-row lg:items-center lg:justify-between">
                <SearchInput value={search} onChange={setSearch} />

                <div className="relative w-fit max-w-full">
                  <Building2
                    size={15}
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
                  />

                  <select
                    value={companyFilter}
                    onChange={(event) => setCompanyFilter(event.target.value)}
                    className="h-10 max-w-[260px] appearance-none rounded-xl border border-gray-200 bg-white pl-9 pr-8 text-sm outline-none focus:border-gray-400"
                  >
                    <option value="All">All companies</option>
                    {companiesData.map((company) => (
                      <option key={company.id} value={company.id}>
                        {company.name}
                      </option>
                    ))}
                  </select>

                  <ChevronDown
                    size={14}
                    className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                  />
                </div>
              </div>

              {filteredEvents.length ? (
                <div className="divide-y divide-gray-100">
                  {filteredEvents.map((event) => {
                    const company = companyLookup.get(event.companyId);
                    const percentage =
                      event.capacity > 0
                        ? Math.min(
                            100,
                            Math.round((event.attendees / event.capacity) * 100)
                          )
                        : 0;

                    return (
                      <article key={event.id} className="p-5 sm:p-6">
                        <div className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1fr)_400px] xl:items-center">
                          <div className="flex min-w-0 items-start gap-3">
                            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gray-50">
                              <CalendarDays size={19} />
                            </span>

                            <div className="min-w-0">
                              <h4 className="font-semibold">{event.title}</h4>
                              <p className="mt-1 text-sm text-gray-500">
                                {company?.name ?? "Unknown company"}
                              </p>

                              <div className="mt-2 flex flex-wrap gap-x-4 gap-y-2 text-xs text-gray-500">
                                <span className="flex items-center gap-1.5">
                                  <CalendarDays size={14} />
                                  {event.date}
                                </span>
                                <span className="flex items-center gap-1.5">
                                  <Clock3 size={14} />
                                  {event.time}
                                </span>
                                <span className="flex items-center gap-1.5">
                                  <MapPin size={14} />
                                  {event.venue}
                                </span>
                              </div>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 items-center gap-4 sm:grid-cols-3">
                            <div className="min-w-0">
                              <p className="text-xs text-gray-500">
                                Registrations
                              </p>
                              <p className="mt-1 text-sm font-semibold">
                                {event.attendees} / {event.capacity}
                              </p>
                              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-gray-100">
                                <div
                                  className="h-full rounded-full bg-[#59F033]"
                                  style={{ width: `${percentage}%` }}
                                />
                              </div>
                              <p className="mt-1 text-[11px] text-gray-400">
                                {percentage}% full
                              </p>
                            </div>

                            <div className="min-w-0">
                              <p className="text-xs text-gray-500">Revenue</p>
                              <p className="mt-1 break-words text-sm font-semibold">
                                {formatCurrency(event.revenue)}
                              </p>
                            </div>

                            <Link
                              href={`/dashboard/company/events/${event.id}`}
                              className="inline-flex h-9 items-center justify-center gap-2 rounded-lg border border-gray-200 px-3 text-xs font-medium hover:bg-gray-50"
                            >
                              <Eye size={15} />
                              Manage event
                            </Link>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              ) : (
                <EmptyState
                  title="No matching events"
                  description="Try changing your search or selected company."
                  onAction={() => {
                    setSearch("");
                    setCompanyFilter("All");
                  }}
                  actionLabel="Clear filters"
                />
              )}
            </section>
          )}

          <footer className="border-t border-gray-100 pt-5 text-xs text-gray-400">
            Summits platform dashboard
          </footer>
        </div>
      </main>
    </div>
  );
}

function SearchInput({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="relative w-full sm:max-w-sm">
      <Search
        size={17}
        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
      />
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search companies or events..."
        className="h-10 w-full rounded-xl border border-gray-200 bg-white pl-9 pr-3 text-sm outline-none placeholder:text-gray-400 focus:border-gray-400"
      />
    </div>
  );
}

function MiniStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex min-h-[68px] flex-col justify-center rounded-xl bg-gray-50 p-3">
      <p className="text-xs text-gray-500">{label}</p>
      <p className="mt-1 break-words text-sm font-semibold">{value}</p>
    </div>
  );
}

function EmptyState({
  title,
  description,
  onAction,
  actionLabel,
}: {
  title: string;
  description: string;
  onAction: () => void;
  actionLabel: string;
}) {
  return (
    <div className="px-5 py-12 text-center">
      <Search size={30} className="mx-auto text-gray-300" />
      <h4 className="mt-3 text-sm font-semibold text-gray-900">{title}</h4>
      <p className="mx-auto mt-1 max-w-sm text-sm leading-6 text-gray-500">
        {description}
      </p>
      <button
        type="button"
        onClick={onAction}
        className="mt-4 rounded-lg border border-gray-200 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
      >
        {actionLabel}
      </button>
    </div>
  );
}
