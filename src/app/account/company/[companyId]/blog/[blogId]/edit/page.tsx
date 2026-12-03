"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import Sidebar from "@/app/components/sidebar";
import {
  ArrowLeft,
  ImagePlus,
  Eye,
  Save,
  Send,
  X,
  FileText,
  Clock3,
  Check,
  ChevronDown,
  MoreVertical,
} from "lucide-react";

type BlogStatus = "Draft" | "Published" | "Scheduled";

type BlogPost = {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  coverImage: string;
  status: BlogStatus;
};

const initialBlog: BlogPost = {
  id: "",
  title: "",
  excerpt: "",
  content: "",
  category: "Insights",
  coverImage: "",
  status: "Draft",
};

export default function EditBlog() {
  const params = useParams<{
    companyId: string;
    blogId: string;
  }>();

  const companyId = params.companyId;
  const blogId = params.blogId;

  const [blog, setBlog] = useState<BlogPost>({
    ...initialBlog,
    id: blogId,
  });

  const [showPreview, setShowPreview] = useState(false);
  const [showOptions, setShowOptions] = useState(false);
  const [message, setMessage] = useState("");

  const wordCount = blog.content.trim()
    ? blog.content.trim().split(/\s+/).length
    : 0;

  const readTime = Math.max(1, Math.ceil(wordCount / 200));

  function updateBlog<K extends keyof BlogPost>(field: K, value: BlogPost[K]) {
    setBlog((current) => ({
      ...current,
      [field]: value,
    }));
  }

  function handleSave(nextStatus: BlogStatus) {
    if (!blog.title.trim()) {
      setMessage("Please enter an article title.");
      return;
    }

    if (!blog.excerpt.trim()) {
      setMessage("Please enter an article description.");
      return;
    }

    if (!blog.content.trim()) {
      setMessage("Please write your article content.");
      return;
    }

    updateBlog("status", nextStatus);
    setShowOptions(false);

    setMessage(
      nextStatus === "Published"
        ? "Your changes are ready to be connected to the publishing API."
        : nextStatus === "Scheduled"
        ? "Your changes are ready to be connected to the scheduling API."
        : "Your changes are ready to be connected to the blog API."
    );
  }

  const blogListUrl = `/account/company/${encodeURIComponent(companyId)}/blog`;

  return (
    <>
      <Sidebar accountType="company" />

      <main className="min-h-screen bg-white px-4 py-6 pb-24 font-[family-name:var(--font-montserrat)] text-[#171917] sm:px-6 lg:ml-[250px] lg:px-10 lg:py-9 lg:pb-8">
        <div className="mx-auto max-w-[1440px]">
          <Link
            href={blogListUrl}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#737973] transition hover:text-black"
          >
            <ArrowLeft size={17} />
            Back to blog
          </Link>

          <div className="mt-6 flex flex-col justify-between gap-5 sm:flex-row sm:items-start">
            <div>
              <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                Edit blog
              </h1>
              <p className="mt-2 max-w-xl text-sm leading-6 text-[#777D77]">
                Update your article, refine its content, and manage its
                publishing status.
              </p>
            </div>

            <div className="relative self-start">
              <button
                type="button"
                onClick={() => setShowOptions((current) => !current)}
                aria-expanded={showOptions}
                aria-haspopup="menu"
                className={`inline-flex h-11 items-center justify-center gap-2 rounded-xl border px-4 text-sm font-semibold transition ${
                  showOptions
                    ? "border-[#59F033] bg-[#F5FFF2]"
                    : "border-[#E5E8E5] bg-white hover:bg-[#F8F9F8]"
                }`}
              >
                <MoreVertical size={17} />
                Options
                <ChevronDown
                  size={15}
                  className={`transition-transform ${
                    showOptions ? "rotate-180" : ""
                  }`}
                />
              </button>

              {showOptions && (
                <>
                  <button
                    type="button"
                    aria-label="Close options menu"
                    className="fixed inset-0 z-40 cursor-default"
                    onClick={() => setShowOptions(false)}
                  />

                  <div
                    role="menu"
                    className="absolute right-0 top-14 z-50 w-56 overflow-hidden rounded-xl border border-[#E8EBE8] bg-white p-1.5 shadow-lg"
                  >
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setShowPreview(true);
                        setShowOptions(false);
                      }}
                      className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-sm font-medium transition hover:bg-[#F5F7F5]"
                    >
                      <Eye size={17} className="text-[#626862]" />
                      Preview article
                    </button>

                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => handleSave("Draft")}
                      className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-sm font-medium transition hover:bg-[#F5F7F5]"
                    >
                      <Save size={17} className="text-[#626862]" />
                      Save changes
                    </button>

                    <div className="my-1 border-t border-[#F0F1F0]" />

                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => handleSave("Published")}
                      className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-sm font-semibold transition hover:bg-[#F5FFF2]"
                    >
                      <Send size={17} className="text-[#267D12]" />
                      Publish article
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>

          {message && (
            <div className="mt-6 flex items-start justify-between gap-3 rounded-xl border border-[#DDE8D9] bg-[#F5FFF2] px-4 py-3 text-sm text-[#31572A]">
              <p>{message}</p>
              <button
                type="button"
                onClick={() => setMessage("")}
                aria-label="Dismiss message"
                className="shrink-0"
              >
                <X size={16} />
              </button>
            </div>
          )}

          <div className="mt-8 grid grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,1fr)_330px]">
            <section className="min-w-0 space-y-6">
              <div className="rounded-2xl border border-[#E8EBE8] bg-white p-5 sm:p-7">
                <div className="mb-6 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#59F033]/15 text-[#267D12]">
                    <FileText size={19} />
                  </div>

                  <div>
                    <h2 className="text-base font-bold">Article details</h2>
                    <p className="mt-1 text-xs text-[#858B85]">
                      Edit the information displayed with your article.
                    </p>
                  </div>
                </div>

                <div className="space-y-5">
                  <div>
                    <label
                      htmlFor="blog-title"
                      className="mb-2 block text-sm font-semibold"
                    >
                      Article title <span className="text-red-500">*</span>
                    </label>

                    <input
                      id="blog-title"
                      value={blog.title}
                      onChange={(event) =>
                        updateBlog("title", event.target.value)
                      }
                      placeholder="Give your article a clear title"
                      maxLength={120}
                      className="h-12 w-full rounded-xl border border-[#E5E8E5] px-4 text-sm outline-none transition placeholder:text-[#A0A5A0] focus:border-[#59F033]"
                    />

                    <div className="mt-2 text-right text-[11px] text-[#929892]">
                      {blog.title.length}/120
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="blog-excerpt"
                      className="mb-2 block text-sm font-semibold"
                    >
                      Short description <span className="text-red-500">*</span>
                    </label>

                    <textarea
                      id="blog-excerpt"
                      value={blog.excerpt}
                      onChange={(event) =>
                        updateBlog("excerpt", event.target.value)
                      }
                      placeholder="Write a short summary of your article."
                      rows={3}
                      maxLength={300}
                      className="w-full resize-y rounded-xl border border-[#E5E8E5] px-4 py-3 text-sm leading-6 outline-none transition placeholder:text-[#A0A5A0] focus:border-[#59F033]"
                    />

                    <div className="mt-2 text-right text-[11px] text-[#929892]">
                      {blog.excerpt.length}/300
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="blog-content"
                      className="mb-2 block text-sm font-semibold"
                    >
                      Article content <span className="text-red-500">*</span>
                    </label>

                    <div className="overflow-hidden rounded-xl border border-[#E5E8E5] focus-within:border-[#59F033]">
                      <div className="flex items-center justify-between gap-3 border-b border-[#E8EBE8] bg-[#FAFBFA] px-3 py-2">
                        <span className="px-2 py-1 text-xs font-semibold text-[#626862]">
                          Plain text editor
                        </span>

                        <span className="text-[11px] text-[#929892]">
                          {wordCount} words
                        </span>
                      </div>

                      <textarea
                        id="blog-content"
                        value={blog.content}
                        onChange={(event) =>
                          updateBlog("content", event.target.value)
                        }
                        placeholder="Edit your article content here..."
                        rows={18}
                        className="w-full resize-y border-0 px-4 py-4 text-sm leading-7 outline-none placeholder:text-[#A0A5A0]"
                      />
                    </div>

                    <p className="mt-2 text-xs text-[#858B85]">
                      Estimated reading time: {readTime}{" "}
                      {readTime === 1 ? "minute" : "minutes"}
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-[#E8EBE8] bg-white p-5 sm:p-7">
                <div className="mb-6">
                  <h2 className="text-base font-bold">Cover image</h2>
                  <p className="mt-1 text-xs leading-5 text-[#858B85]">
                    Update the image displayed with your article.
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="relative flex min-h-[210px] items-center justify-center overflow-hidden rounded-xl border border-dashed border-[#D9DED9] bg-[#FAFBFA]">
                    {blog.coverImage.trim() ? (
                      <img
                        src={blog.coverImage}
                        alt="Blog cover preview"
                        className="absolute inset-0 h-full w-full object-cover"
                        onError={() =>
                          setMessage("The cover image URL could not be loaded.")
                        }
                      />
                    ) : (
                      <div className="px-5 py-10 text-center">
                        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-white text-[#646B64] shadow-sm">
                          <ImagePlus size={22} />
                        </div>

                        <p className="mt-4 text-sm font-semibold">
                          No cover image selected
                        </p>

                        <p className="mt-2 text-xs text-[#858B85]">
                          Enter an image URL below to preview it.
                        </p>
                      </div>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="cover-image"
                      className="mb-2 block text-sm font-semibold"
                    >
                      Image URL
                    </label>

                    <input
                      id="cover-image"
                      type="url"
                      value={blog.coverImage}
                      onChange={(event) =>
                        updateBlog("coverImage", event.target.value)
                      }
                      placeholder="https://example.com/your-image.jpg"
                      className="h-12 w-full rounded-xl border border-[#E5E8E5] px-4 text-sm outline-none transition placeholder:text-[#A0A5A0] focus:border-[#59F033]"
                    />
                  </div>

                  {blog.coverImage && (
                    <button
                      type="button"
                      onClick={() => updateBlog("coverImage", "")}
                      className="inline-flex items-center gap-2 text-xs font-semibold text-[#777D77] transition hover:text-red-600"
                    >
                      <X size={14} />
                      Remove cover image
                    </button>
                  )}
                </div>
              </div>
            </section>

            <aside className="space-y-6">
              <section className="rounded-2xl border border-[#E8EBE8] bg-white p-5">
                <h2 className="text-base font-bold">Publishing settings</h2>

                <p className="mt-1 text-xs leading-5 text-[#858B85]">
                  Manage your article category and status.
                </p>

                <div className="mt-5 space-y-5">
                  <div>
                    <label
                      htmlFor="blog-category"
                      className="mb-2 block text-sm font-semibold"
                    >
                      Category
                    </label>

                    <select
                      id="blog-category"
                      value={blog.category}
                      onChange={(event) =>
                        updateBlog("category", event.target.value)
                      }
                      className="h-11 w-full rounded-xl border border-[#E5E8E5] bg-white px-3 text-sm outline-none focus:border-[#59F033]"
                    >
                      <option value="Technology">Technology</option>
                      <option value="Community">Community</option>
                      <option value="Business">Business</option>
                      <option value="Events">Events</option>
                      <option value="Insights">Insights</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="blog-status"
                      className="mb-2 block text-sm font-semibold"
                    >
                      Status
                    </label>

                    <select
                      id="blog-status"
                      value={blog.status}
                      onChange={(event) =>
                        updateBlog("status", event.target.value as BlogStatus)
                      }
                      className="h-11 w-full rounded-xl border border-[#E5E8E5] bg-white px-3 text-sm outline-none focus:border-[#59F033]"
                    >
                      <option value="Draft">Draft</option>
                      <option value="Published">Published</option>
                      <option value="Scheduled">Scheduled</option>
                    </select>
                  </div>

                  <div className="rounded-xl bg-[#F7F9F6] p-4">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#454B45]">
                      <Clock3 size={15} />
                      Reading time
                    </div>

                    <p className="mt-2 text-lg font-bold">
                      {readTime} {readTime === 1 ? "minute" : "minutes"}
                    </p>

                    <p className="mt-1 text-[11px] text-[#858B85]">
                      Based on your current article content.
                    </p>
                  </div>
                </div>
              </section>

              <section className="rounded-2xl border border-[#E8EBE8] bg-white p-5">
                <h2 className="text-base font-bold">Before you save</h2>

                <div className="mt-4 space-y-3">
                  <ChecklistItem
                    complete={Boolean(blog.title.trim())}
                    label="Add an article title"
                  />
                  <ChecklistItem
                    complete={Boolean(blog.excerpt.trim())}
                    label="Write a short description"
                  />
                  <ChecklistItem
                    complete={Boolean(blog.content.trim())}
                    label="Add article content"
                  />
                  <ChecklistItem
                    complete={Boolean(blog.coverImage.trim())}
                    label="Add a cover image"
                    optional
                  />
                </div>
              </section>

              <div className="rounded-2xl bg-[#F5FFF2] p-5">
                <h3 className="text-sm font-bold">Keep it useful</h3>

                <p className="mt-2 text-xs leading-6 text-[#5D6C59]">
                  Keep your headline clear, your paragraphs focused, and your
                  information useful to your readers.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </main>

      {showPreview && (
        <div className="fixed inset-0 z-[100] overflow-y-auto bg-black/40 p-4 sm:p-8">
          <div className="mx-auto my-4 max-w-3xl overflow-hidden rounded-2xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-[#E8EBE8] px-5 py-4">
              <div>
                <h2 className="font-bold">Article preview</h2>
                <p className="mt-1 text-xs text-[#858B85]">
                  Preview your article before publishing.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowPreview(false)}
                aria-label="Close preview"
                className="flex h-9 w-9 items-center justify-center rounded-xl transition hover:bg-[#F3F5F2]"
              >
                <X size={19} />
              </button>
            </div>

            <article className="p-5 sm:p-8">
              {blog.coverImage.trim() && (
                <img
                  src={blog.coverImage}
                  alt={blog.title || "Article cover"}
                  className="mb-7 max-h-[360px] w-full rounded-xl object-cover"
                />
              )}

              <span className="inline-flex rounded-lg bg-[#59F033]/15 px-3 py-1.5 text-xs font-semibold text-[#267D12]">
                {blog.category}
              </span>

              <h1 className="mt-5 text-2xl font-bold leading-tight tracking-tight sm:text-4xl">
                {blog.title || "Your article title"}
              </h1>

              <p className="mt-4 text-sm leading-7 text-[#777D77] sm:text-base">
                {blog.excerpt || "Your article description will appear here."}
              </p>

              <div className="my-6 flex items-center gap-2 border-y border-[#E8EBE8] py-4 text-xs text-[#858B85]">
                <Clock3 size={14} />
                {readTime} {readTime === 1 ? "minute" : "minutes"} read
              </div>

              <div className="whitespace-pre-wrap break-words text-sm leading-8 text-[#343934]">
                {blog.content || "Your article content will appear here."}
              </div>
            </article>

            <div className="flex justify-end border-t border-[#E8EBE8] p-4">
              <button
                type="button"
                onClick={() => setShowPreview(false)}
                className="rounded-xl bg-[#59F033] px-5 py-3 text-sm font-bold text-black transition hover:bg-[#48df25]"
              >
                Continue editing
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function ChecklistItem({
  complete,
  label,
  optional = false,
}: {
  complete: boolean;
  label: string;
  optional?: boolean;
}) {
  return (
    <div className="flex items-center gap-3">
      <span
        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
          complete
            ? "bg-[#59F033] text-black"
            : "border border-[#DDE2DD] text-transparent"
        }`}
      >
        {complete && <Check size={12} strokeWidth={3} />}
      </span>

      <span
        className={`text-xs ${complete ? "text-[#454B45]" : "text-[#858B85]"}`}
      >
        {label}
      </span>

      {optional && (
        <span className="ml-auto text-[10px] text-[#A0A5A0]">Optional</span>
      )}
    </div>
  );
}
