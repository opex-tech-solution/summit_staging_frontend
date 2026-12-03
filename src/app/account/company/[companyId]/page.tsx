"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import Sidebar from "@/app/components/sidebar";
import {
  Building2,
  CalendarDays,
  CheckCircle2,
  CircleDollarSign,
  ExternalLink,
  Eye,
  FileText,
  Globe,
  Mail,
  MapPin,
  Ticket,
  Users,
  UserRoundPlus,
  ChevronRight,
} from "lucide-react";

const company = {
  name: "Techpoint Africa",
  description:
    "Connecting Africa's technology ecosystem through events, community, and insightful stories.",
  email: "hello@techpoint.africa",
  website: "techpoint.africa",
  location: "Lagos, Nigeria",
  verified: true,
  status: "Active",
};

const stats = [
  { label: "Followers", value: "12,840", icon: UserRoundPlus },
  { label: "Teams", value: "08", icon: Users },
  { label: "Events", value: "24", icon: CalendarDays },
  { label: "Blogs", value: "36", icon: FileText },
  { label: "Tickets purchased", value: "1,284", icon: Ticket },
];

const ticketStats = [
  { label: "Tickets sold", value: "1,284", icon: Ticket },
  { label: "Total attendees", value: "915", icon: Users },
  { label: "Ticket revenue", value: "₦8.4M", icon: CircleDollarSign },
  { label: "Event views", value: "18,620", icon: Eye },
];

const events = [
  {
    id: "EVT-001",
    title: "Africa Tech Summit",
    date: "Dec 12, 2026",
    attendees: 420,
    tickets: 500,
    status: "Upcoming",
  },
  {
    id: "EVT-002",
    title: "Product Conference Lagos",
    date: "Nov 18, 2026",
    attendees: 310,
    tickets: 350,
    status: "Completed",
  },
  {
    id: "EVT-003",
    title: "Founders and Builders Meetup",
    date: "Oct 25, 2026",
    attendees: 185,
    tickets: 200,
    status: "Completed",
  },
];

const teams = [
  { name: "Events and Community", members: 12, lead: "Community Team" },
  { name: "Editorial", members: 8, lead: "Editorial Team" },
  { name: "Marketing", members: 6, lead: "Marketing Team" },
];

const blogs = [
  {
    title: "The Future of African Technology",
    date: "Nov 26, 2026",
    views: "2,450",
    status: "Published",
  },
  {
    title: "Building Better Startup Communities",
    date: "Nov 20, 2026",
    views: "1,820",
    status: "Published",
  },
  {
    title: "Inside the African Tech Ecosystem",
    date: "Nov 14, 2026",
    views: "1,360",
    status: "Published",
  },
];

const activities = [
  {
    title: "New event created",
    description: "Africa Tech Summit",
    time: "2 hours ago",
    icon: CalendarDays,
  },
  {
    title: "New blog published",
    description: "The Future of African Technology",
    time: "Yesterday",
    icon: FileText,
  },
  {
    title: "Company profile updated",
    description: "Company information was updated",
    time: "2 days ago",
    icon: Building2,
  },
  {
    title: "New followers",
    description: "128 people followed this company",
    time: "3 days ago",
    icon: Users,
  },
];

const tabs = ["Overview", "Events", "Teams", "Blogs", "Activity"] as const;
type Tab = (typeof tabs)[number];

function IconTile({ children }: { children: React.ReactNode }) {
  return (
    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#f3fced] text-[#347e25]">
      {children}
    </span>
  );
}

function SectionHeading({
  title,
  description,
  action,
}: {
  title: string;
  description?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
      <div>
        <h2 className="text-lg font-semibold tracking-tight text-[#171717]">
          {title}
        </h2>

        {description && (
          <p className="mt-1 text-sm leading-6 text-[#777777]">{description}</p>
        )}
      </div>

      {action}
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const positive = ["Active", "Upcoming", "Published"].includes(status);

  return (
    <span
      className={`inline-flex shrink-0 items-center rounded-full px-3 py-1.5 text-xs font-medium ${
        positive ? "bg-[#f3fced] text-[#347e25]" : "bg-[#f5f5f4] text-[#666666]"
      }`}
    >
      {status}
    </span>
  );
}

function EventsList() {
  return (
    <div className="grid gap-3">
      {events.map((event) => (
        <article
          key={event.id}
          className="flex flex-col gap-4 rounded-2xl border border-[#eeeeec] bg-white p-4 transition hover:border-[#d8e8d2] sm:flex-row sm:items-center sm:p-5"
        >
          <IconTile>
            <CalendarDays className="h-5 w-5" />
          </IconTile>

          <div className="min-w-0 flex-1">
            <h3 className="break-words text-sm font-semibold text-[#171717]">
              {event.title}
            </h3>

            <p className="mt-1 text-xs text-[#858585]">{event.id}</p>

            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-2 text-xs text-[#777777]">
              <span>{event.date}</span>
              <span>
                {event.attendees} / {event.tickets} tickets
              </span>
            </div>
          </div>

          <StatusBadge status={event.status} />
        </article>
      ))}
    </div>
  );
}

function TeamsList() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {teams.map((team) => (
        <article
          key={team.name}
          className="rounded-2xl border border-[#eeeeec] bg-white p-5 transition hover:border-[#d8e8d2]"
        >
          <div className="flex items-start justify-between gap-3">
            <IconTile>
              <Users className="h-5 w-5" />
            </IconTile>

            <span className="rounded-full bg-[#f3fced] px-3 py-1.5 text-xs font-medium text-[#347e25]">
              {team.members} members
            </span>
          </div>

          <h3 className="mt-5 break-words text-base font-semibold text-[#171717]">
            {team.name}
          </h3>

          <p className="mt-2 text-sm text-[#777777]">Team lead: {team.lead}</p>

          <div className="mt-5 flex items-center justify-between border-t border-[#eeeeec] pt-4">
            <span className="text-xs text-[#777777]">Team members</span>
            <span className="text-sm font-semibold text-[#171717]">
              {team.members}
            </span>
          </div>
        </article>
      ))}
    </div>
  );
}

function BlogsList() {
  return (
    <div className="grid gap-3">
      {blogs.map((blog) => (
        <article
          key={blog.title}
          className="flex flex-col gap-4 rounded-2xl border border-[#eeeeec] bg-white p-4 transition hover:border-[#d8e8d2] sm:flex-row sm:items-center sm:p-5"
        >
          <IconTile>
            <FileText className="h-5 w-5" />
          </IconTile>

          <div className="min-w-0 flex-1">
            <h3 className="break-words text-sm font-semibold text-[#171717]">
              {blog.title}
            </h3>

            <p className="mt-2 text-xs text-[#777777]">
              {blog.date} <span className="mx-2">·</span> {blog.views} views
            </p>
          </div>

          <StatusBadge status={blog.status} />
        </article>
      ))}
    </div>
  );
}

function ActivityList() {
  return (
    <div className="grid gap-3">
      {activities.map((item) => {
        const Icon = item.icon;

        return (
          <article
            key={item.title}
            className="flex flex-col gap-3 rounded-2xl border border-[#eeeeec] bg-white p-4 transition hover:border-[#d8e8d2] sm:flex-row sm:items-center sm:gap-4 sm:p-5"
          >
            <IconTile>
              <Icon className="h-5 w-5" />
            </IconTile>

            <div className="min-w-0 flex-1">
              <h3 className="text-sm font-semibold text-[#171717]">
                {item.title}
              </h3>

              <p className="mt-1 text-sm text-[#777777]">{item.description}</p>
            </div>

            <span className="text-xs text-[#858585]">{item.time}</span>
          </article>
        );
      })}
    </div>
  );
}

function OverviewContent({
  onViewAllEvents,
  onViewAllActivity,
}: {
  onViewAllEvents: () => void;
  onViewAllActivity: () => void;
}) {
  return (
    <div className="space-y-9">
      <section>
        <SectionHeading
          title="Performance overview"
          description="A snapshot of this company's activity on Summits."
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <article
                key={stat.label}
                className="rounded-2xl border border-[#eeeeec] bg-white p-5 transition hover:border-[#d8e8d2]"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="text-sm leading-5 text-[#777777]">
                    {stat.label}
                  </span>

                  <IconTile>
                    <Icon className="h-5 w-5" />
                  </IconTile>
                </div>

                <p className="mt-5 text-3xl font-semibold tracking-tight text-[#171717]">
                  {stat.value}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      <section>
        <SectionHeading
          title="Ticket performance"
          description="Ticket sales and participation across company events."
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {ticketStats.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.label}
                className="rounded-2xl border border-[#eeeeec] bg-white p-5 transition hover:border-[#d8e8d2]"
              >
                <IconTile>
                  <Icon className="h-5 w-5" />
                </IconTile>

                <p className="mt-4 text-sm text-[#777777]">{item.label}</p>

                <p className="mt-2 text-2xl font-semibold tracking-tight text-[#171717]">
                  {item.value}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      <section>
        <SectionHeading
          title="Latest events"
          description="A quick look at the company's recent events."
          action={
            <button
              type="button"
              onClick={onViewAllEvents}
              className="inline-flex min-h-10 items-center gap-1 rounded-xl px-3 text-sm font-medium text-[#347e25] transition hover:bg-[#f3fced]"
            >
              View all events
              <ChevronRight className="h-4 w-4" />
            </button>
          }
        />

        <EventsList />
      </section>

      <section>
        <SectionHeading
          title="Recent activity"
          description="The latest updates to this company's account."
          action={
            <button
              type="button"
              onClick={onViewAllActivity}
              className="inline-flex min-h-10 items-center gap-1 rounded-xl px-3 text-sm font-medium text-[#347e25] transition hover:bg-[#f3fced]"
            >
              View all activity
              <ChevronRight className="h-4 w-4" />
            </button>
          }
        />

        <ActivityList />
      </section>
    </div>
  );
}

export default function CompanyOverviewPage() {
  const params = useParams<{ companyid: string }>();
  const companyId = params.companyid;
  const [activeTab, setActiveTab] = useState<Tab>("Overview");

  return (
    <div className="min-h-screen overflow-x-hidden bg-white text-[#171717] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      <Sidebar accountType="admin" />

      <main className="min-h-screen bg-white lg:ml-[270px] lg:w-[calc(100%-270px)]">
        <header className="sticky top-0 z-30 flex min-h-[68px] items-center border-b border-[#eeeeec] bg-white px-4 sm:px-6 lg:px-10">
          <div className="flex w-full items-center justify-between gap-4">
            <div>
              <p className="text-xs text-[#858585]">
                Admin dashboard / Companies
              </p>
              <h1 className="mt-1 text-lg font-semibold tracking-tight text-[#171717] sm:text-xl">
                Company overview
              </h1>
            </div>

            <Link
              href={`/${companyId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#59F033] px-4 py-2.5 text-sm font-semibold text-[#173b0d] transition hover:bg-[#49df24]"
            >
              <span className="hidden sm:inline">View company page</span>
              <span className="sm:hidden">View page</span>
              <ExternalLink className="h-4 w-4" />
            </Link>
          </div>
        </header>

        <div className="mx-auto max-w-[1500px] px-4 pb-12 pt-6 sm:px-6 sm:pt-8 lg:px-10">
          <section className="mb-8 rounded-2xl border border-[#eeeeec] bg-white p-5 sm:p-6 lg:p-7">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#f3fced] text-[#347e25] sm:h-20 sm:w-20">
                <Building2 className="h-8 w-8 sm:h-10 sm:w-10" />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="break-words text-xl font-semibold tracking-tight text-[#171717] sm:text-2xl">
                    {company.name}
                  </h2>

                  {company.verified && (
                    <span
                      title="Verified company"
                      aria-label="Verified company"
                      className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#59F033]"
                    >
                      <CheckCircle2 className="h-4 w-4 text-[#173b0d]" />
                    </span>
                  )}

                  <StatusBadge status={company.status} />
                </div>

                <p className="mt-2 max-w-3xl text-sm leading-6 text-[#686868]">
                  {company.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-sm text-[#686868]">
                  <span className="inline-flex items-center gap-2">
                    <MapPin className="h-4 w-4 shrink-0 text-[#777777]" />
                    {company.location}
                  </span>

                  <a
                    href={`mailto:${company.email}`}
                    className="inline-flex items-center gap-2 transition hover:text-[#347e25]"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#777777]" />
                    {company.email}
                  </a>

                  <a
                    href={`https://${company.website}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 transition hover:text-[#347e25]"
                  >
                    <Globe className="h-4 w-4 shrink-0 text-[#777777]" />
                    {company.website}
                  </a>
                </div>
              </div>
            </div>
          </section>

          <section className="mb-8">
            <div
              role="tablist"
              aria-label="Company sections"
              className="flex gap-6 overflow-x-auto border-b border-[#eeeeec] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {tabs.map((tab) => (
                <button
                  key={tab}
                  id={`tab-${tab.toLowerCase()}`}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab}
                  aria-controls={`panel-${tab.toLowerCase()}`}
                  onClick={() => setActiveTab(tab)}
                  className={`relative min-h-12 shrink-0 whitespace-nowrap text-sm transition ${
                    activeTab === tab
                      ? "font-semibold text-[#171717]"
                      : "font-medium text-[#858585] hover:text-[#171717]"
                  }`}
                >
                  {tab}

                  {tab === "Events" && (
                    <span className="ml-2 rounded-full bg-[#f5f5f4] px-2 py-0.5 text-xs">
                      {events.length}
                    </span>
                  )}

                  {tab === "Teams" && (
                    <span className="ml-2 rounded-full bg-[#f5f5f4] px-2 py-0.5 text-xs">
                      {teams.length}
                    </span>
                  )}

                  {tab === "Blogs" && (
                    <span className="ml-2 rounded-full bg-[#f5f5f4] px-2 py-0.5 text-xs">
                      {blogs.length}
                    </span>
                  )}

                  {activeTab === tab && (
                    <span className="absolute inset-x-0 bottom-[-1px] h-[3px] rounded-t-full bg-[#59F033]" />
                  )}
                </button>
              ))}
            </div>
          </section>

          <section
            id={`panel-${activeTab.toLowerCase()}`}
            role="tabpanel"
            aria-labelledby={`tab-${activeTab.toLowerCase()}`}
            className="min-w-0"
          >
            {activeTab === "Overview" && (
              <OverviewContent
                onViewAllEvents={() => setActiveTab("Events")}
                onViewAllActivity={() => setActiveTab("Activity")}
              />
            )}

            {activeTab === "Events" && (
              <section>
                <SectionHeading
                  title="Company events"
                  description="All events associated with this company."
                  action={
                    <span className="rounded-full bg-[#f5f5f4] px-3 py-1.5 text-xs font-medium text-[#555555]">
                      {events.length} events
                    </span>
                  }
                />
                <EventsList />
              </section>
            )}

            {activeTab === "Teams" && (
              <section>
                <SectionHeading
                  title="Company teams"
                  description="Team names, leads, and current membership."
                  action={
                    <span className="rounded-full bg-[#f3fced] px-3 py-1.5 text-xs font-medium text-[#347e25]">
                      {teams.length} teams
                    </span>
                  }
                />
                <TeamsList />
              </section>
            )}

            {activeTab === "Blogs" && (
              <section>
                <SectionHeading
                  title="Company blogs"
                  description="Articles published by this company."
                  action={
                    <span className="rounded-full bg-[#f5f5f4] px-3 py-1.5 text-xs font-medium text-[#555555]">
                      {blogs.length} articles
                    </span>
                  }
                />
                <BlogsList />
              </section>
            )}

            {activeTab === "Activity" && (
              <section>
                <SectionHeading
                  title="Company activity"
                  description="A record of recent company updates."
                />
                <ActivityList />
              </section>
            )}
          </section>

          <footer className="mt-12 border-t border-[#eeeeec] pt-5 text-xs text-[#858585]">
            Company administration
          </footer>
        </div>
      </main>
    </div>
  );
}
