"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Bookmark,
  CalendarDays,
  Clock3,
  MapPin,
  Search,
  SlidersHorizontal,
  X,
  Plus,
  Bell,
  Trash2,
  Heart,
  BookmarkCheck,
  Layers3,
} from "lucide-react";
import Sidebar from "@/app/components/sidebar";

type EventCategory = "Technology" | "Business" | "Creative" | "Community";

type SavedEvent = {
  id: string;
  title: string;
  description: string;
  organizer: string;
  date: string;
  time: string;
  venue: string;
  category: EventCategory;
  image: string;
  price: string;
};

const initialSavedEvents: SavedEvent[] = [
  {
    id: "EVT001",
    title: "The Future of Artificial Intelligence",
    description:
      "Explore how artificial intelligence is transforming businesses and the future of work.",
    organizer: "Tech Innovators Africa",
    date: "Dec 12, 2026",
    time: "10:00 AM",
    venue: "Landmark Centre, Lagos",
    category: "Technology",
    image: "/images/ai-event.jpg",
    price: "Free",
  },
  {
    id: "EVT002",
    title: "African Business Leadership Summit",
    description:
      "A gathering of founders, executives and industry leaders discussing the next phase of African business.",
    organizer: "African Business Network",
    date: "Dec 18, 2026",
    time: "9:00 AM",
    venue: "Eko Hotel, Lagos",
    category: "Business",
    image: "/images/business-event.jpg",
    price: "₦25,000",
  },
  {
    id: "EVT003",
    title: "Design and Creativity Conference",
    description:
      "Connect with designers and creative professionals building meaningful digital experiences.",
    organizer: "Creative Space Africa",
    date: "Dec 22, 2026",
    time: "11:00 AM",
    venue: "Victoria Island, Lagos",
    category: "Creative",
    image: "/images/design-event.jpg",
    price: "₦10,000",
  },
  {
    id: "EVT004",
    title: "Community Builders Meetup",
    description:
      "Meet people building stronger communities through collaboration, technology and shared ideas.",
    organizer: "Community Connect",
    date: "Dec 28, 2026",
    time: "12:00 PM",
    venue: "Yaba, Lagos",
    category: "Community",
    image: "/images/community-event.jpg",
    price: "Free",
  },
];

const categories = [
  "All categories",
  "Technology",
  "Business",
  "Creative",
  "Community",
] as const;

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

        <div className="hidden lg:block">
          <h1 className="text-lg font-semibold tracking-tight text-[#171717]">
            Saved events
          </h1>
          <p className="mt-0.5 text-xs text-[#858585]">
            Your personal collection of events
          </p>
        </div>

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
                      Event updates and reminders will appear here.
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

function CategoryBadge({ category }: { category: EventCategory }) {
  return (
    <span className="inline-flex rounded-full border border-white/70 bg-white/95 px-3 py-1.5 text-xs font-medium text-[#303030]">
      {category}
    </span>
  );
}

function SavedEventCard({
  event,
  onRemove,
}: {
  event: SavedEvent;
  onRemove: (id: string) => void;
}) {
  return (
    <article className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-[#eeeeec] bg-white transition duration-200 hover:border-[#dcdcd7] hover:shadow-[0_8px_28px_rgba(0,0,0,0.05)]">
      <div className="relative h-[190px] overflow-hidden bg-[#f2f2ef]">
        <Image
          src={event.image}
          alt={event.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />

        <div className="absolute left-4 top-4">
          <CategoryBadge category={event.category} />
        </div>

        <button
          type="button"
          aria-label={`Remove ${event.title} from saved events`}
          title="Remove from saved events"
          onClick={() => onRemove(event.id)}
          className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-xl border border-white/70 bg-white/95 text-[#303030] shadow-sm transition-colors hover:border-[#f3caca] hover:bg-[#fff0f0] hover:text-[#c93636]"
        >
          <BookmarkCheck size={19} strokeWidth={1.8} />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-medium text-[#777777]">{event.organizer}</p>

        <h3 className="mt-2 line-clamp-2 text-lg font-semibold leading-6 tracking-tight text-[#171717]">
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
              <p className="text-sm font-medium text-[#303030]">{event.date}</p>
              <p className="mt-0.5 text-xs text-[#858585]">{event.time}</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <MapPin size={17} className="mt-0.5 shrink-0 text-[#777777]" />
            <p className="text-sm leading-5 text-[#555555]">{event.venue}</p>
          </div>

          <div className="flex items-center gap-3">
            <Clock3 size={17} className="shrink-0 text-[#777777]" />
            <p className="text-sm text-[#555555]">
              Admission:{" "}
              <span className="font-semibold text-[#303030]">
                {event.price}
              </span>
            </p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 border-t border-[#eeeeec] pt-4">
          <button
            type="button"
            onClick={() => onRemove(event.id)}
            className="inline-flex min-h-10 items-center justify-center gap-2 rounded-xl border border-[#e9e9e6] px-3 text-sm font-semibold text-[#555555] transition-colors hover:border-[#f3caca] hover:bg-[#fff7f7] hover:text-[#c93636]"
          >
            <Trash2 size={15} />
            Remove
          </button>

          <Link
            href={`/events/${event.id}`}
            className="inline-flex min-h-10 items-center justify-center rounded-xl bg-[#59F033] px-3 text-sm font-semibold text-[#14220f] transition-colors hover:bg-[#49df25]"
          >
            View event
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function SavedEvents() {
  const [savedEvents, setSavedEvents] =
    useState<SavedEvent[]>(initialSavedEvents);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All categories");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [removedEvent, setRemovedEvent] = useState<SavedEvent | null>(null);

  const categoriesCount = new Set(savedEvents.map((event) => event.category))
    .size;

  const filteredEvents = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return savedEvents.filter((event) => {
      const matchesSearch =
        event.title.toLowerCase().includes(query) ||
        event.organizer.toLowerCase().includes(query) ||
        event.venue.toLowerCase().includes(query) ||
        event.category.toLowerCase().includes(query);

      const matchesCategory =
        selectedCategory === "All categories" ||
        event.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [savedEvents, searchQuery, selectedCategory]);

  const removeEvent = (id: string) => {
    const eventToRemove = savedEvents.find((event) => event.id === id);

    if (!eventToRemove) return;

    setSavedEvents((previous) => previous.filter((event) => event.id !== id));

    setRemovedEvent(eventToRemove);
  };

  const undoRemove = () => {
    if (!removedEvent) return;

    setSavedEvents((previous) => {
      if (previous.some((event) => event.id === removedEvent.id)) {
        return previous;
      }

      return [...previous, removedEvent];
    });

    setRemovedEvent(null);
  };

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedCategory("All categories");
  };

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-white text-[#171717]">
      <style jsx global>{`
        html,
        body {
          min-height: 100%;
          overflow-x: clip;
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

      <main className="min-h-screen w-full bg-white pb-[calc(112px+env(safe-area-inset-bottom))] lg:ml-[270px] lg:w-[calc(100%-270px)] lg:pb-10">
        <EventsHeader />

        <div className="mx-auto w-full max-w-[1440px] px-5 pb-8 pt-7 sm:px-8 sm:pt-10 lg:px-10 lg:pb-10 xl:px-12">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-medium text-[#737373]">
                Your collection
              </p>

              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#171717] sm:text-4xl">
                Saved events
              </h2>

              <p className="mt-2 max-w-xl text-sm leading-6 text-[#737373]">
                Keep the events you love in one place and find them whenever you
                are ready to attend.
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

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            <SummaryCard
              label="Saved events"
              value={savedEvents.length}
              description="Events in your collection"
              icon={Bookmark}
            />

            <SummaryCard
              label="Categories"
              value={categoriesCount}
              description="Different event interests"
              icon={Layers3}
            />

            <SummaryCard
              label="Free events"
              value={
                savedEvents.filter((event) => event.price === "Free").length
              }
              description="Saved events with no admission fee"
              icon={Heart}
            />
          </div>

          <section className="mt-10">
            <div className="flex flex-col gap-5 border-b border-[#eeeeec] pb-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="text-lg font-semibold tracking-tight text-[#171717]">
                  Your collection
                </h3>
                <p className="mt-1 text-sm text-[#858585]">
                  Events you have bookmarked for later
                </p>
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
                    placeholder="Search saved events"
                    className="h-11 w-full rounded-xl border border-[#e9e9e6] bg-white pl-10 pr-4 text-sm text-[#171717] outline-none transition focus:border-[#59F033] focus:ring-2 focus:ring-[#59F033]/15"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => setFiltersOpen((previous) => !previous)}
                  className={`inline-flex h-11 items-center justify-center gap-2 rounded-xl border px-4 text-sm font-medium transition-colors ${
                    filtersOpen || selectedCategory !== "All categories"
                      ? "border-[#cfecc7] bg-[#f5fcf1] text-[#285b1e]"
                      : "border-[#e9e9e6] bg-white text-[#303030] hover:bg-[#f8f8f6]"
                  }`}
                >
                  <SlidersHorizontal size={17} />
                  Filters
                  {selectedCategory !== "All categories" && (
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
                      htmlFor="saved-event-category"
                      className="mb-2 block text-xs font-semibold text-[#626262]"
                    >
                      Event category
                    </label>

                    <select
                      id="saved-event-category"
                      value={selectedCategory}
                      onChange={(event) =>
                        setSelectedCategory(event.target.value)
                      }
                      className="h-11 w-full rounded-xl border border-[#e9e9e6] bg-white px-3 text-sm outline-none focus:border-[#59F033]"
                    >
                      {categories.map((category) => (
                        <option key={category} value={category}>
                          {category}
                        </option>
                      ))}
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

              {(searchQuery || selectedCategory !== "All categories") && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="text-sm font-medium text-[#347e25] transition-colors hover:text-[#245d19]"
                >
                  Reset search
                </button>
              )}
            </div>

            {filteredEvents.length > 0 ? (
              <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
                {filteredEvents.map((event) => (
                  <SavedEventCard
                    key={event.id}
                    event={event}
                    onRemove={removeEvent}
                  />
                ))}
              </div>
            ) : (
              <div className="mt-6 rounded-2xl border border-dashed border-[#deded9] px-5 py-16 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f3fced] text-[#347e25]">
                  <Bookmark size={25} strokeWidth={1.7} />
                </div>

                <h3 className="mt-4 text-base font-semibold text-[#171717]">
                  {savedEvents.length === 0
                    ? "No saved events yet"
                    : "No events found"}
                </h3>

                <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-[#777777]">
                  {savedEvents.length === 0
                    ? "When you find an event you like, save it to keep it here for later."
                    : "Try changing your search or category filter to find the event you are looking for."}
                </p>

                {savedEvents.length > 0 ? (
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="mt-5 inline-flex h-10 items-center justify-center rounded-xl border border-[#e9e9e6] px-4 text-sm font-semibold text-[#303030] transition-colors hover:bg-[#f7f7f5]"
                  >
                    Clear filters
                  </button>
                ) : (
                  <Link
                    href="/events"
                    className="mt-5 inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-[#59F033] px-4 text-sm font-semibold text-[#14220f] transition-colors hover:bg-[#49df25]"
                  >
                    <Plus size={16} />
                    Explore events
                  </Link>
                )}
              </div>
            )}
          </section>
        </div>

        {removedEvent && (
          <div className="fixed bottom-[calc(88px+env(safe-area-inset-bottom))] left-1/2 z-50 flex w-[calc(100%-32px)] max-w-md -translate-x-1/2 items-center justify-between gap-4 rounded-2xl border border-[#eeeeec] bg-white px-4 py-3.5 shadow-[0_8px_30px_rgba(0,0,0,0.10)] lg:bottom-5">
            <p className="text-sm text-[#303030]">
              Event removed from saved events.
            </p>

            <button
              type="button"
              onClick={undoRemove}
              className="shrink-0 text-sm font-semibold text-[#347e25] hover:text-[#245d19]"
            >
              Undo
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
