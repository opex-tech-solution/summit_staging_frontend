"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Plus,
  Search,
  SlidersHorizontal,
  Eye,
  Pencil,
  Trash2,
  CalendarDays,
  Clock3,
  FileText,
  X,
} from "lucide-react";
import Sidebar from "@/app/components/sidebar";

type BlogStatus = "Published" | "Draft" | "Scheduled";

type BlogPost = {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  views: number;
  status: BlogStatus;
  image: string;
};

type BlogPageProps = {
  companyId: string;
};

const initialBlogs: BlogPost[] = [
  {
    id: "1",
    title: "The Future of Corporate Events in a Digital World",
    excerpt:
      "Discover how modern businesses are transforming the way they connect, collaborate, and create memorable experiences through events.",
    category: "Technology",
    author: "Admin",
    date: "Nov 24, 2026",
    readTime: "5 min read",
    views: 1248,
    status: "Published",
    image:
      "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "2",
    title: "How to Plan an Event People Actually Want to Attend",
    excerpt:
      "A practical guide to planning engaging events, choosing the right format, and creating an experience your audience will remember.",
    category: "Events",
    author: "Admin",
    date: "Nov 20, 2026",
    readTime: "7 min read",
    views: 986,
    status: "Published",
    image:
      "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "3",
    title: "Building Stronger Communities Through Shared Experiences",
    excerpt:
      "Learn why bringing people together can strengthen professional relationships and build lasting communities around your brand.",
    category: "Community",
    author: "Admin",
    date: "Nov 18, 2026",
    readTime: "4 min read",
    views: 742,
    status: "Draft",
    image:
      "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "4",
    title: "Five Ways Events Can Support Business Growth",
    excerpt:
      "Explore practical ways companies can use events to build brand awareness, develop partnerships, and reach new customers.",
    category: "Business",
    author: "Admin",
    date: "Nov 15, 2026",
    readTime: "6 min read",
    views: 531,
    status: "Scheduled",
    image:
      "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: "5",
    title: "Creating Meaningful Experiences for Your Audience",
    excerpt:
      "Understand the details that turn an ordinary gathering into a valuable experience for attendees, speakers, and partners.",
    category: "Insights",
    author: "Admin",
    date: "Nov 12, 2026",
    readTime: "5 min read",
    views: 419,
    status: "Published",
    image:
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=85",
  },
];

const categories = [
  "All categories",
  "Technology",
  "Community",
  "Business",
  "Events",
  "Insights",
];

const statusStyles: Record<BlogStatus, string> = {
  Published: "bg-[#59F033]/15 text-[#267D12]",
  Draft: "bg-[#F3F4F6] text-[#616761]",
  Scheduled: "bg-[#EAF2FF] text-[#2459A9]",
};

export default function BlogPage({ companyId }: BlogPageProps) {
  const [blogs, setBlogs] = useState<BlogPost[]>(initialBlogs);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All categories");
  const [selectedStatus, setSelectedStatus] = useState("All statuses");
  const [showFilters, setShowFilters] = useState(false);
  const [blogToDelete, setBlogToDelete] = useState<BlogPost | null>(null);

  const filteredBlogs = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return blogs.filter((blog) => {
      const matchesSearch =
        !query ||
        blog.title.toLowerCase().includes(query) ||
        blog.excerpt.toLowerCase().includes(query) ||
        blog.category.toLowerCase().includes(query);

      const matchesCategory =
        selectedCategory === "All categories" ||
        blog.category === selectedCategory;

      const matchesStatus =
        selectedStatus === "All statuses" || blog.status === selectedStatus;

      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [blogs, searchQuery, selectedCategory, selectedStatus]);

  const publishedCount = blogs.filter(
    (blog) => blog.status === "Published"
  ).length;

  const draftCount = blogs.filter((blog) => blog.status === "Draft").length;

  const scheduledCount = blogs.filter(
    (blog) => blog.status === "Scheduled"
  ).length;

  const totalViews = blogs.reduce((total, blog) => total + blog.views, 0);

  function clearFilters() {
    setSearchQuery("");
    setSelectedCategory("All categories");
    setSelectedStatus("All statuses");
  }

  function deleteBlog() {
    if (!blogToDelete) return;

    setBlogs((currentBlogs) =>
      currentBlogs.filter((blog) => blog.id !== blogToDelete.id)
    );

    setBlogToDelete(null);
  }

  return (
    <>
      <Sidebar accountType="company" />

      <main className="min-h-screen bg-white px-4 py-6 pb-24 font-[family-name:var(--font-montserrat)] text-[#171917] sm:px-6 lg:ml-[250px] lg:px-10 lg:py-9 lg:pb-8">
        <div className="mx-auto max-w-[1440px]">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div>
              <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                Blog
              </h1>
              <p className="mt-2 max-w-xl text-sm leading-6 text-[#777D77]">
                Create and manage articles that keep your audience informed and
                connected.
              </p>
            </div>

            <Link
              href={`/account/company/${encodeURIComponent(
                companyId
              )}/blog/create`}
              className="inline-flex min-h-11 items-center justify-center gap-2 self-start rounded-xl bg-[#59F033] px-5 py-3 text-[13px] font-bold text-black transition hover:bg-[#48df25] sm:self-auto"
            >
              <Plus size={17} strokeWidth={2.2} />
              Write a blog
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
            <StatCard
              label="Total articles"
              value={blogs.length.toString()}
              icon={<FileText size={19} />}
            />
            <StatCard
              label="Published"
              value={publishedCount.toString()}
              icon={<Eye size={19} />}
            />
            <StatCard
              label="Drafts"
              value={draftCount.toString()}
              icon={<Pencil size={19} />}
            />
            <StatCard
              label="Total views"
              value={totalViews.toLocaleString()}
              icon={<Eye size={19} />}
            />
          </div>

          <div className="mt-9">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-lg font-bold">Your articles</h2>
                <p className="mt-1 text-xs text-[#858B85]">
                  {filteredBlogs.length}{" "}
                  {filteredBlogs.length === 1 ? "article" : "articles"} found
                </p>
              </div>

              <div className="flex flex-col gap-2 sm:flex-row">
                <div className="relative min-w-0 sm:w-[270px]">
                  <Search
                    size={17}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#929892]"
                  />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(event) => setSearchQuery(event.target.value)}
                    placeholder="Search articles"
                    className="h-11 w-full rounded-xl border border-[#E8EBE8] bg-white pl-10 pr-4 text-sm outline-none transition placeholder:text-[#A0A5A0] focus:border-[#59F033]"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => setShowFilters((current) => !current)}
                  className={`inline-flex h-11 items-center justify-center gap-2 rounded-xl border px-4 text-sm font-semibold transition ${
                    showFilters
                      ? "border-[#59F033] bg-[#F5FFF2]"
                      : "border-[#E8EBE8] bg-white hover:bg-[#F8F9F8]"
                  }`}
                >
                  <SlidersHorizontal size={16} />
                  Filters
                </button>
              </div>
            </div>

            {showFilters && (
              <div className="mt-4 grid grid-cols-1 gap-3 rounded-2xl border border-[#E8EBE8] bg-[#FAFBFA] p-4 sm:grid-cols-3">
                <div>
                  <label
                    htmlFor="category"
                    className="mb-2 block text-xs font-semibold text-[#616761]"
                  >
                    Category
                  </label>
                  <select
                    id="category"
                    value={selectedCategory}
                    onChange={(event) =>
                      setSelectedCategory(event.target.value)
                    }
                    className="h-11 w-full rounded-xl border border-[#E5E8E5] bg-white px-3 text-sm outline-none focus:border-[#59F033]"
                  >
                    {categories.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="status"
                    className="mb-2 block text-xs font-semibold text-[#616761]"
                  >
                    Status
                  </label>
                  <select
                    id="status"
                    value={selectedStatus}
                    onChange={(event) => setSelectedStatus(event.target.value)}
                    className="h-11 w-full rounded-xl border border-[#E5E8E5] bg-white px-3 text-sm outline-none focus:border-[#59F033]"
                  >
                    <option>All statuses</option>
                    <option>Published</option>
                    <option>Draft</option>
                    <option>Scheduled</option>
                  </select>
                </div>

                <div className="flex items-end">
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="inline-flex h-11 items-center gap-2 rounded-xl px-3 text-sm font-semibold text-[#626862] transition hover:bg-white hover:text-black"
                  >
                    <X size={15} />
                    Clear filters
                  </button>
                </div>
              </div>
            )}

            <div className="mt-5 space-y-4">
              {filteredBlogs.length > 0 ? (
                filteredBlogs.map((blog) => (
                  <article
                    key={blog.id}
                    className="group flex flex-col gap-4 rounded-2xl border border-[#E9ECE9] bg-white p-4 transition hover:border-[#D5DDD3] sm:flex-row sm:items-center sm:p-5"
                  >
                    <div className="h-44 w-full shrink-0 overflow-hidden rounded-xl bg-[#F0F2F0] sm:h-[132px] sm:w-[180px]">
                      <img
                        src={blog.image}
                        alt={blog.title}
                        className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.02]"
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-lg bg-[#F3F5F2] px-2.5 py-1 text-[10px] font-semibold text-[#626962]">
                          {blog.category}
                        </span>

                        <span
                          className={`rounded-lg px-2.5 py-1 text-[10px] font-bold ${
                            statusStyles[blog.status]
                          }`}
                        >
                          {blog.status}
                        </span>
                      </div>

                      <h3 className="mt-3 line-clamp-2 text-base font-bold leading-6 tracking-tight text-[#1C211C] sm:text-lg">
                        {blog.title}
                      </h3>

                      <p className="mt-2 line-clamp-2 text-xs leading-5 text-[#777D77] sm:text-sm">
                        {blog.excerpt}
                      </p>

                      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] text-[#858B85]">
                        <span className="font-medium text-[#555C55]">
                          {blog.author}
                        </span>

                        <span className="inline-flex items-center gap-1.5">
                          <CalendarDays size={13} />
                          {blog.date}
                        </span>

                        <span className="inline-flex items-center gap-1.5">
                          <Clock3 size={13} />
                          {blog.readTime}
                        </span>

                        <span className="inline-flex items-center gap-1.5">
                          <Eye size={13} />
                          {blog.views.toLocaleString()} views
                        </span>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center justify-end gap-2 border-t border-[#F0F1F0] pt-3 sm:border-0 sm:pt-0">
                      <Link
                        href={`/account/company/${encodeURIComponent(
                          companyId
                        )}/blog/${encodeURIComponent(blog.id)}/edit`}
                        aria-label={`Edit ${blog.title}`}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E8EBE8] text-[#515851] transition hover:border-[#59F033] hover:bg-[#F5FFF2] hover:text-black"
                      >
                        <Pencil size={16} />
                      </Link>

                      <button
                        type="button"
                        onClick={() => setBlogToDelete(blog)}
                        aria-label={`Delete ${blog.title}`}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E8EBE8] text-[#777D77] transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </article>
                ))
              ) : (
                <div className="rounded-2xl border border-dashed border-[#DDE2DD] px-5 py-16 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F3F5F2]">
                    <FileText size={22} className="text-[#777D77]" />
                  </div>

                  <h3 className="mt-4 text-sm font-bold">No articles found</h3>

                  <p className="mx-auto mt-2 max-w-sm text-xs leading-5 text-[#858B85]">
                    Try another search or change your filters to find an
                    article.
                  </p>

                  <button
                    type="button"
                    onClick={clearFilters}
                    className="mt-4 rounded-xl bg-[#59F033] px-4 py-2.5 text-xs font-bold text-black transition hover:bg-[#48df25]"
                  >
                    Clear filters
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-xs text-[#858B85]">
            <p>
              Showing {filteredBlogs.length} of {blogs.length} articles
            </p>
            <p>{scheduledCount} scheduled</p>
          </div>
        </div>
      </main>

      {blogToDelete && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 p-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-blog-title"
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2
                  id="delete-blog-title"
                  className="text-lg font-bold text-[#171917]"
                >
                  Delete article?
                </h2>
                <p className="mt-2 text-sm leading-6 text-[#777D77]">
                  Are you sure you want to delete this article? This action
                  cannot be undone.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setBlogToDelete(null)}
                aria-label="Close dialog"
                className="rounded-lg p-1 text-[#777D77] transition hover:bg-[#F3F5F2]"
              >
                <X size={19} />
              </button>
            </div>

            <p className="mt-4 rounded-xl bg-[#F7F8F7] p-3 text-sm font-semibold text-[#343934]">
              {blogToDelete.title}
            </p>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setBlogToDelete(null)}
                className="rounded-xl border border-[#E5E8E5] px-4 py-2.5 text-sm font-semibold text-[#454B45] transition hover:bg-[#F8F9F8]"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={deleteBlog}
                className="rounded-xl bg-red-600 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-red-700"
              >
                Delete article
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function StatCard({
  label,
  value,
  icon,
}: {
  label: string;
  value: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-[#E9ECE9] bg-white p-4 sm:p-5">
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs font-medium text-[#777D77]">{label}</p>
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#59F033]/15 text-[#267D12]">
          {icon}
        </span>
      </div>

      <p className="mt-4 text-2xl font-bold tracking-tight text-[#171917]">
        {value}
      </p>
    </div>
  );
}
