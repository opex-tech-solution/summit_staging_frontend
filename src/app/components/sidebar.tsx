"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  CalendarDays,
  Ticket,
  Bookmark,
  Settings,
  UserRound,
  Building2,
  Users,
  Plus,
  Compass,
  ChevronDown,
  X,
  LogOut,
  FileText,
  MoreHorizontal,
} from "lucide-react";

type SidebarProps = {
  accountType?: "user" | "company";
};

type NavigationItem = {
  label: string;
  href: string;
  icon: typeof Home;
};

const BRAND_GREEN = "#59F033";
const ACCOUNT_BASE = "/account";

const companies = [
  {
    name: "Techpoint Africa",
    href: "/account/company/techpoint-africa",
    eventsHref: "/account/company/techpoint-africa/events",
    teamHref: "/account/company/techpoint-africa/team",
    blogHref: "/account/company/techpoint-africa/blog",
  },
  {
    name: "Creative House",
    href: "/account/company/creative-house",
    eventsHref: "/account/company/creative-house/events",
    teamHref: "/account/company/creative-house/team",
    blogHref: "/account/company/creative-house/blog",
  },
  {
    name: "Startup Circle",
    href: "/account/company/startup-circle",
    eventsHref: "/account/company/startup-circle/events",
    teamHref: "/account/company/startup-circle/team",
    blogHref: "/account/company/startup-circle/blog",
  },
];

export default function Sidebar(_props: SidebarProps) {
  const pathname = usePathname();

  const [moreOpen, setMoreOpen] = useState(false);

  const [companiesOpen, setCompaniesOpen] = useState(
    pathname.startsWith("/account/company")
  );

  const [expandedCompany, setExpandedCompany] = useState<string | null>(() => {
    const matchedCompany = companies.find(
      (company) =>
        pathname === company.href || pathname.startsWith(`${company.href}/`)
    );

    return matchedCompany?.href ?? null;
  });

  useEffect(() => {
    if (!moreOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMoreOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [moreOpen]);

  const navigation: NavigationItem[] = [
    { label: "Home", href: ACCOUNT_BASE, icon: Home },
    { label: "Explore events", href: "/events", icon: Compass },
    {
      label: "My events",
      href: `${ACCOUNT_BASE}/events`,
      icon: CalendarDays,
    },
    {
      label: "My tickets",
      href: `${ACCOUNT_BASE}/tickets`,
      icon: Ticket,
    },
    {
      label: "Saved events",
      href: `${ACCOUNT_BASE}/saved`,
      icon: Bookmark,
    },
  ];

  const mobileNavigation: NavigationItem[] = [
    { label: "Home", href: ACCOUNT_BASE, icon: Home },
    { label: "Explore", href: "/events", icon: Compass },
    {
      label: "My events",
      href: `${ACCOUNT_BASE}/events`,
      icon: CalendarDays,
    },
  ];

  function isActive(href: string) {
    if (href === ACCOUNT_BASE) {
      return pathname === ACCOUNT_BASE;
    }

    if (href === "/events") {
      return pathname === "/events";
    }

    if (href === "/company") {
      return pathname === "/company" || pathname.startsWith("/company/");
    }

    return pathname === href || pathname.startsWith(`${href}/`);
  }

  function closeMore() {
    setMoreOpen(false);
  }

  function Brand() {
    return (
      <Link
        href={ACCOUNT_BASE}
        onClick={closeMore}
        aria-label="Summits home"
        className="flex items-center gap-[2px]"
      >
        <Image
          src="/images/logo.png"
          alt=""
          width={85}
          height={35}
          priority
          className="h-auto max-h-[26px] w-[85px] shrink-0 object-contain object-left brightness-0"
        />

        <span className="-ml-[2px] whitespace-nowrap text-[19px] font-extrabold tracking-tight text-black">
          Summits
        </span>
      </Link>
    );
  }

  function NavLink({ item }: { item: NavigationItem }) {
    const Icon = item.icon;
    const active = isActive(item.href);

    return (
      <Link
        href={item.href}
        onClick={closeMore}
        aria-current={active ? "page" : undefined}
        className={`flex items-center gap-3 rounded-xl px-3 py-3 text-[13px] font-semibold transition-colors ${
          active
            ? "bg-[#effbea] text-[#215f19]"
            : "text-[#626a61] hover:bg-[#f6f8f5] hover:text-[#172019]"
        }`}
      >
        <Icon size={18} strokeWidth={active ? 2.3 : 1.8} />
        <span>{item.label}</span>
      </Link>
    );
  }

  function CompanyNavigation() {
    return (
      <div className="mt-6">
        <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.14em] text-[#929a91]">
          Company workspace
        </p>

        <Link
          href={`${ACCOUNT_BASE}/company/create`}
          onClick={closeMore}
          className={`flex items-center gap-3 rounded-xl px-3 py-3 text-[13px] font-semibold transition-colors ${
            isActive(`${ACCOUNT_BASE}/company/create`)
              ? "bg-[#effbea] text-[#215f19]"
              : "text-[#626a61] hover:bg-[#f6f8f5] hover:text-[#172019]"
          }`}
        >
          <Plus size={18} strokeWidth={1.8} />
          <span>Create a company</span>
        </Link>

        <button
          type="button"
          onClick={() => setCompaniesOpen(!companiesOpen)}
          aria-expanded={companiesOpen}
          className="mt-1 flex w-full items-center gap-3 rounded-xl px-3 py-3 text-[13px] font-semibold text-[#626a61] transition-colors hover:bg-[#f6f8f5] hover:text-[#172019]"
        >
          <Building2 size={18} strokeWidth={1.8} />
          <span className="flex-1 text-left">Your companies</span>

          <ChevronDown
            size={16}
            className={`shrink-0 transition-transform duration-200 ${
              companiesOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        {companiesOpen && (
          <div className="mt-2 space-y-1">
            {companies.map((company) => {
              const expanded = expandedCompany === company.href;

              const companyActive =
                pathname === company.href ||
                pathname.startsWith(`${company.href}/`);

              const companySettingsHref = `${company.href}/settings`;

              return (
                <div key={company.href}>
                  <div
                    className={`flex items-center rounded-xl transition-colors ${
                      companyActive ? "bg-[#effbea]" : "hover:bg-[#f6f8f5]"
                    }`}
                  >
                    <Link
                      href={company.href}
                      onClick={closeMore}
                      className={`flex min-w-0 flex-1 items-center gap-3 rounded-xl px-3 py-3 text-[12px] font-semibold ${
                        companyActive ? "text-[#215f19]" : "text-[#626a61]"
                      }`}
                    >
                      <Building2
                        size={16}
                        strokeWidth={1.8}
                        className="shrink-0"
                      />
                      <span className="truncate">{company.name}</span>
                    </Link>

                    <button
                      type="button"
                      onClick={() =>
                        setExpandedCompany(expanded ? null : company.href)
                      }
                      aria-label={`Show ${company.name} links`}
                      aria-expanded={expanded}
                      className="mr-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[#737b73] transition hover:bg-white"
                    >
                      <ChevronDown
                        size={15}
                        className={`transition-transform ${
                          expanded ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  </div>

                  {expanded && (
                    <nav className="ml-5 mt-1 space-y-1 border-l border-[#e5e9e2] pl-3">
                      <Link
                        href={company.eventsHref}
                        onClick={closeMore}
                        className={`flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-xs font-medium transition-colors ${
                          isActive(company.eventsHref)
                            ? "bg-[#effbea] text-[#215f19]"
                            : "text-[#626a61] hover:bg-[#f6f8f5] hover:text-[#172019]"
                        }`}
                      >
                        <CalendarDays size={15} />
                        Events
                      </Link>

                      <Link
                        href={company.teamHref}
                        onClick={closeMore}
                        className={`flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-xs font-medium transition-colors ${
                          isActive(company.teamHref)
                            ? "bg-[#effbea] text-[#215f19]"
                            : "text-[#626a61] hover:bg-[#f6f8f5] hover:text-[#172019]"
                        }`}
                      >
                        <Users size={15} />
                        Team
                      </Link>

                      <Link
                        href={company.blogHref}
                        onClick={closeMore}
                        className={`flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-xs font-medium transition-colors ${
                          isActive(company.blogHref)
                            ? "bg-[#effbea] text-[#215f19]"
                            : "text-[#626a61] hover:bg-[#f6f8f5] hover:text-[#172019]"
                        }`}
                      >
                        <FileText size={15} />
                        Blog
                      </Link>

                      <Link
                        href={companySettingsHref}
                        onClick={closeMore}
                        aria-current={
                          pathname === companySettingsHref ? "page" : undefined
                        }
                        className={`flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-xs font-medium transition-colors ${
                          isActive(companySettingsHref)
                            ? "bg-[#effbea] text-[#215f19]"
                            : "text-[#626a61] hover:bg-[#f6f8f5] hover:text-[#172019]"
                        }`}
                      >
                        <Settings size={15} />
                        Settings
                      </Link>
                    </nav>
                  )}
                </div>
              );
            })}

            <Link
              href="/companies"
              onClick={closeMore}
              className={`mt-2 flex items-center gap-3 rounded-xl px-3 py-3 text-[13px] font-semibold transition-colors ${
                isActive("/companies")
                  ? "bg-[#effbea] text-[#215f19]"
                  : "text-[#626a61] hover:bg-[#f6f8f5] hover:text-[#172019]"
              }`}
            >
              <Compass size={18} strokeWidth={1.8} />
              <span>Discover companies</span>
            </Link>
          </div>
        )}
      </div>
    );
  }

  function NavigationContent() {
    return (
      <>
        <div className="flex h-[68px] shrink-0 items-center justify-between border-b border-[#edf0ec] px-5">
          <Brand />

          <button
            type="button"
            onClick={closeMore}
            aria-label="Close navigation"
            className="rounded-xl p-2 text-[#737b73] transition hover:bg-[#f3f6f1] lg:hidden"
          >
            <X size={19} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.14em] text-[#929a91]">
            Your account
          </p>

          <nav className="space-y-1">
            {navigation.map((item) => (
              <NavLink key={item.href} item={item} />
            ))}
          </nav>

          <CompanyNavigation />

          <div className="mt-6">
            <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.14em] text-[#929a91]">
              Preferences
            </p>

            <nav className="space-y-1">
              <NavLink
                item={{
                  label: "Profile",
                  href: `${ACCOUNT_BASE}/profile`,
                  icon: UserRound,
                }}
              />

              <NavLink
                item={{
                  label: "Settings",
                  href: `${ACCOUNT_BASE}/settings`,
                  icon: Settings,
                }}
              />
            </nav>
          </div>
        </div>

        <div className="shrink-0 border-t border-[#edf0ec] p-4">
          <div className="flex items-center gap-3 rounded-xl p-2">
            <div
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-extrabold text-[#14230f]"
              style={{ backgroundColor: BRAND_GREEN }}
            >
              S
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-bold text-[#172019]">
                Summits member
              </p>
              <p className="mt-1 truncate text-[10px] text-[#929a91]">
                Your account and workspace
              </p>
            </div>

            <button
              type="button"
              aria-label="Log out"
              className="rounded-lg p-2 text-[#929a91] transition hover:bg-[#f6f8f5] hover:text-[#172019]"
            >
              <LogOut size={16} />
            </button>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[250px] flex-col border-r border-[#e9ede7] bg-white lg:flex">
        <NavigationContent />
      </aside>

      {/* Mobile More bottom sheet */}
      {moreOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="Close more menu"
            onClick={closeMore}
            className="absolute inset-0 bg-black/35"
          />

          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="more-sheet-title"
            className="absolute inset-x-0 bottom-0 flex max-h-[88dvh] flex-col overflow-hidden rounded-t-[28px] border-t border-[#e9ede7] bg-white pb-[env(safe-area-inset-bottom)] shadow-2xl animate-in slide-in-from-bottom duration-200"
          >
            <div className="shrink-0 px-5 pb-4 pt-3">
              <div className="mx-auto mb-4 h-1.5 w-10 rounded-full bg-[#dfe4dc]" />

              <div className="flex items-center justify-between">
                <div>
                  <h2
                    id="more-sheet-title"
                    className="text-lg font-bold tracking-tight text-[#172019]"
                  >
                    More
                  </h2>
                  <p className="mt-1 text-xs text-[#7c857a]">
                    Your account and company workspace
                  </p>
                </div>

                <button
                  type="button"
                  onClick={closeMore}
                  aria-label="Close bottom sheet"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f5f7f3] text-[#4f584e] transition hover:bg-[#eaf0e6]"
                >
                  <X size={19} />
                </button>
              </div>
            </div>

            <div className="overflow-y-auto overscroll-contain px-5 pb-6">
              <p className="mb-2 px-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#929a91]">
                Your account
              </p>

              <nav className="space-y-1">
                <NavLink
                  item={{
                    label: "My tickets",
                    href: `${ACCOUNT_BASE}/tickets`,
                    icon: Ticket,
                  }}
                />

                <NavLink
                  item={{
                    label: "Saved events",
                    href: `${ACCOUNT_BASE}/saved`,
                    icon: Bookmark,
                  }}
                />
              </nav>

              <div className="my-5 border-t border-[#edf0ec]" />

              <CompanyNavigation />

              <div className="my-5 border-t border-[#edf0ec]" />

              <p className="mb-2 px-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#929a91]">
                Preferences
              </p>

              <nav className="space-y-1">
                <NavLink
                  item={{
                    label: "Profile",
                    href: `${ACCOUNT_BASE}/profile`,
                    icon: UserRound,
                  }}
                />

                <NavLink
                  item={{
                    label: "Settings",
                    href: `${ACCOUNT_BASE}/settings`,
                    icon: Settings,
                  }}
                />
              </nav>

              <div className="mt-5 border-t border-[#edf0ec] pt-4">
                <div className="flex items-center gap-3 rounded-xl p-2">
                  <div
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-extrabold text-[#14230f]"
                    style={{ backgroundColor: BRAND_GREEN }}
                  >
                    S
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-bold text-[#172019]">
                      Summits member
                    </p>
                    <p className="mt-1 truncate text-[10px] text-[#929a91]">
                      Your account and workspace
                    </p>
                  </div>

                  <button
                    type="button"
                    aria-label="Log out"
                    className="rounded-lg p-2 text-[#929a91] transition hover:bg-[#f6f8f5] hover:text-[#172019]"
                  >
                    <LogOut size={16} />
                  </button>
                </div>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* Mobile bottom navigation */}
      <nav
        aria-label="Mobile bottom navigation"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-[#e9ede7] bg-white pb-[env(safe-area-inset-bottom)] lg:hidden"
      >
        <div className="grid h-[66px] grid-cols-4">
          {mobileNavigation.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                onClick={closeMore}
                className={`flex min-w-0 flex-col items-center justify-center gap-1 px-1 text-center transition-colors ${
                  active
                    ? "text-[#215f19]"
                    : "text-[#929a91] hover:text-[#172019]"
                }`}
              >
                <span
                  className={`flex h-8 w-11 items-center justify-center rounded-full transition-colors ${
                    active ? "bg-[#effbea]" : ""
                  }`}
                >
                  <Icon size={20} strokeWidth={active ? 2.4 : 1.8} />
                </span>

                <span
                  className={`max-w-full truncate text-[10px] ${
                    active ? "font-bold" : "font-medium"
                  }`}
                >
                  {item.label}
                </span>
              </Link>
            );
          })}

          <button
            type="button"
            onClick={() => setMoreOpen(true)}
            aria-label="Show more navigation"
            aria-expanded={moreOpen}
            className={`flex min-w-0 flex-col items-center justify-center gap-1 px-1 text-center transition-colors ${
              moreOpen
                ? "text-[#215f19]"
                : "text-[#929a91] hover:text-[#172019]"
            }`}
          >
            <span
              className={`flex h-8 w-11 items-center justify-center rounded-full ${
                moreOpen ? "bg-[#effbea]" : ""
              }`}
            >
              <MoreHorizontal size={22} />
            </span>

            <span
              className={`text-[10px] ${
                moreOpen ? "font-bold" : "font-medium"
              }`}
            >
              More
            </span>
          </button>
        </div>
      </nav>
    </>
  );
}
