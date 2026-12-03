"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import Sidebar from "@/app/components/sidebar";
import {
  Users,
  UserPlus,
  Mail,
  ShieldCheck,
  MoreHorizontal,
  Search,
  X,
  Clock3,
  AlertCircle,
  Copy,
  UserRound,
  ChevronDown,
  Check,
} from "lucide-react";

type TeamMember = {
  id: string;
  name: string;
  email: string;
  role: "Owner" | "Admin" | "Member";
  status: "Active" | "Pending";
};

export default function Team() {
  const [members, setMembers] = useState<TeamMember[]>([]);
  const [search, setSearch] = useState("");
  const [showInvite, setShowInvite] = useState(false);
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<"Admin" | "Member">("Admin");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [activeMenu, setActiveMenu] = useState<string | null>(null);

  const filteredMembers = members.filter((member) => {
    const query = search.toLowerCase().trim();

    return (
      member.name.toLowerCase().includes(query) ||
      member.email.toLowerCase().includes(query) ||
      member.role.toLowerCase().includes(query)
    );
  });

  function handleInvite(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setNotice("");

    const normalizedEmail = email.trim().toLowerCase();

    if (!normalizedEmail) {
      setError("Enter the email address of the person you want to invite.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      setError("Enter a valid email address.");
      return;
    }

    const alreadyAdded = members.some(
      (member) => member.email.toLowerCase() === normalizedEmail
    );

    if (alreadyAdded) {
      setError("This email address is already on your team.");
      return;
    }

    const newMember: TeamMember = {
      id: crypto.randomUUID(),
      name: normalizedEmail.split("@")[0],
      email: normalizedEmail,
      role,
      status: "Pending",
    };

    setMembers((previous) => [...previous, newMember]);
    setEmail("");
    setRole("Admin");
    setShowInvite(false);
    setNotice(
      `${normalizedEmail} has been added as a pending ${role.toLowerCase()} invitation.`
    );
  }

  function changeRole(id: string, newRole: "Admin" | "Member") {
    setMembers((previous) =>
      previous.map((member) =>
        member.id === id ? { ...member, role: newRole } : member
      )
    );

    setActiveMenu(null);
    setNotice("Team role updated on this page.");
  }

  function removeMember(id: string) {
    setMembers((previous) => previous.filter((member) => member.id !== id));
    setActiveMenu(null);
    setNotice("Team member removed from this page.");
  }

  async function copyEmail(emailAddress: string) {
    try {
      await navigator.clipboard.writeText(emailAddress);
      setNotice("Email address copied.");
    } catch {
      setNotice("Unable to copy the email address.");
    }

    setActiveMenu(null);
  }

  return (
    <div className="min-h-screen bg-white font-[family-name:var(--font-montserrat)] text-[#172019]">
      <Sidebar accountType="company" />

      <main className="min-h-screen bg-white pb-24 lg:ml-[250px] lg:pb-8">
        <div className="mx-auto max-w-[1240px] px-4 py-7 sm:px-6 lg:px-9 lg:py-10">
          {/* Page heading */}
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-3xl font-extrabold tracking-[-0.05em] sm:text-4xl">
                Team
              </h1>

              <p className="mt-3 max-w-xl text-sm leading-7 text-[#737b73] sm:text-base">
                Bring your people together. Manage your team, invite
                collaborators, and control access to your company workspace.
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                setShowInvite(true);
                setError("");
                setNotice("");
              }}
              className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#59F033] px-5 py-3 text-sm font-extrabold text-[#14230f] transition hover:bg-[#48df25] active:scale-[0.98]"
            >
              <UserPlus size={17} />
              Invite team member
            </button>
          </div>

          {/* Notifications */}
          {notice && (
            <div className="mt-6 flex items-start justify-between gap-3 rounded-xl border border-[#dcebd6] bg-white px-4 py-3.5 text-sm text-[#315d29]">
              <div className="flex items-start gap-2.5">
                <Check size={17} className="mt-0.5 shrink-0" />
                <p>{notice}</p>
              </div>

              <button
                type="button"
                aria-label="Dismiss notification"
                onClick={() => setNotice("")}
                className="rounded-lg p-1 transition hover:bg-[#f3f8f0]"
              >
                <X size={16} />
              </button>
            </div>
          )}

          {/* Summary */}
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <SummaryCard
              icon={<Users size={19} />}
              label="Team members"
              value={members.length}
              detail="People in your workspace"
              accent="green"
            />

            <SummaryCard
              icon={<ShieldCheck size={19} />}
              label="Administrators"
              value={members.filter((member) => member.role === "Admin").length}
              detail="With admin permissions"
              accent="dark"
            />

            <SummaryCard
              icon={<Clock3 size={19} />}
              label="Pending invitations"
              value={
                members.filter((member) => member.status === "Pending").length
              }
              detail="Waiting for a response"
              accent="yellow"
            />
          </div>

          {/* Team members */}
          <section className="mt-10">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="text-2xl font-extrabold tracking-[-0.04em]">
                  Your team
                </h2>
                <p className="mt-2 text-sm text-[#737b73]">
                  Manage members and their permissions.
                </p>
              </div>

              <p className="text-sm font-medium text-[#737b73]">
                {members.length} {members.length === 1 ? "member" : "members"}
              </p>
            </div>

            <div className="relative mt-5">
              <Search
                size={17}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#929a91]"
              />

              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search by name, email or role"
                className="w-full rounded-xl border border-[#e5e9e2] bg-white py-3.5 pl-11 pr-4 text-sm outline-none transition placeholder:text-[#a0a5a0] focus:border-[#9bdc8c] focus:ring-4 focus:ring-[#59F033]/10 sm:max-w-md"
              />
            </div>

            {filteredMembers.length > 0 ? (
              <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {filteredMembers.map((member) => (
                  <article
                    key={member.id}
                    className="relative rounded-2xl border border-[#e5e9e2] bg-white p-5 transition hover:border-[#cfe7c7] sm:p-6"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-base font-extrabold uppercase ${
                          member.role === "Admin"
                            ? "bg-[#effbea] text-[#287d20]"
                            : "bg-[#f3f5f2] text-[#626a61]"
                        }`}
                      >
                        {member.email.charAt(0)}
                      </div>

                      <div className="relative">
                        <button
                          type="button"
                          aria-label={`Actions for ${member.email}`}
                          aria-expanded={activeMenu === member.id}
                          onClick={() =>
                            setActiveMenu(
                              activeMenu === member.id ? null : member.id
                            )
                          }
                          className="rounded-lg p-2 text-[#737b73] transition hover:bg-[#f4f6f2] hover:text-[#172019]"
                        >
                          <MoreHorizontal size={20} />
                        </button>

                        {activeMenu === member.id && (
                          <div className="absolute right-0 top-full z-30 mt-2 w-52 rounded-xl border border-[#e5e9e2] bg-white p-1.5 text-left shadow-lg">
                            <button
                              type="button"
                              onClick={() => copyEmail(member.email)}
                              className="flex w-full items-center gap-2.5 rounded-lg px-3 py-3 text-xs font-semibold transition hover:bg-[#f6f8f4]"
                            >
                              <Copy size={15} />
                              Copy email
                            </button>

                            <button
                              type="button"
                              onClick={() =>
                                changeRole(
                                  member.id,
                                  member.role === "Admin" ? "Member" : "Admin"
                                )
                              }
                              className="flex w-full items-center gap-2.5 rounded-lg px-3 py-3 text-xs font-semibold transition hover:bg-[#f6f8f4]"
                            >
                              <ShieldCheck size={15} />
                              {member.role === "Admin"
                                ? "Change to member"
                                : "Make administrator"}
                            </button>

                            <div className="my-1 border-t border-[#edf0ea]" />

                            <button
                              type="button"
                              onClick={() => removeMember(member.id)}
                              className="flex w-full items-center gap-2.5 rounded-lg px-3 py-3 text-xs font-semibold text-red-600 transition hover:bg-red-50"
                            >
                              <X size={15} />
                              Remove member
                            </button>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="mt-5 min-w-0">
                      <h3 className="truncate text-base font-extrabold">
                        {member.name}
                      </h3>
                      <p className="mt-1 truncate text-sm text-[#81897d]">
                        {member.email}
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[#edf0ea] pt-4">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-bold ${
                          member.role === "Admin"
                            ? "bg-[#effbea] text-[#287d20]"
                            : "bg-[#f3f5f2] text-[#626a61]"
                        }`}
                      >
                        {member.role === "Admin" ? (
                          <ShieldCheck size={13} />
                        ) : (
                          <UserRound size={13} />
                        )}
                        {member.role}
                      </span>

                      <span
                        className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-bold ${
                          member.status === "Active"
                            ? "bg-[#edf8f0] text-[#267344]"
                            : "bg-[#fff5df] text-[#96651a]"
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            member.status === "Active"
                              ? "bg-[#38a967]"
                              : "bg-[#e7a33e]"
                          }`}
                        />
                        {member.status}
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="mt-5 rounded-2xl border border-dashed border-[#dfe5dc] bg-white px-5 py-14 text-center sm:py-20">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#effbea] text-[#287d20]">
                  {search ? <Search size={24} /> : <Users size={25} />}
                </div>

                <h3 className="mt-5 text-xl font-extrabold tracking-tight">
                  {search ? "No team members found" : "Build your team"}
                </h3>

                <p className="mx-auto mt-2 max-w-sm text-sm leading-7 text-[#737b73]">
                  {search
                    ? "Try another name, email address or role."
                    : "Invite trusted people to help manage your company and its events."}
                </p>

                {!search && (
                  <button
                    type="button"
                    onClick={() => {
                      setShowInvite(true);
                      setError("");
                    }}
                    className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-[#59F033] px-5 py-3.5 text-sm font-extrabold text-[#14230f] transition hover:bg-[#48df25]"
                  >
                    <UserPlus size={17} />
                    Invite your first member
                  </button>
                )}
              </div>
            )}
          </section>

          {/* Permissions */}
          <section className="mt-8 rounded-2xl border border-[#e5e9e2] bg-white p-5 sm:p-6">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#effbea] text-[#287d20]">
                <ShieldCheck size={20} />
              </div>

              <div>
                <h3 className="text-sm font-extrabold">
                  Team access and permissions
                </h3>

                <p className="mt-2 max-w-3xl text-sm leading-7 text-[#737b73]">
                  Administrators can help manage company activities. Only assign
                  this role to people you trust. Your backend should verify
                  invitations, company membership and permissions before
                  allowing access to company management features.
                </p>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Invitation modal */}
      {showInvite && (
        <div
          className="fixed inset-0 z-[60] flex items-end justify-center bg-black/35 p-0 sm:items-center sm:p-4"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setShowInvite(false);
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="invite-title"
            className="max-h-[92dvh] w-full overflow-y-auto rounded-t-3xl border border-[#e5e9e2] bg-white p-5 shadow-2xl sm:max-w-[480px] sm:rounded-3xl sm:p-8"
          >
            <div className="mb-5 flex justify-center sm:hidden">
              <div className="h-1.5 w-12 rounded-full bg-[#e5e9e2]" />
            </div>

            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#effbea] text-[#287d20]">
                  <UserPlus size={21} />
                </div>

                <h2
                  id="invite-title"
                  className="mt-5 text-2xl font-extrabold tracking-[-0.04em]"
                >
                  Invite a team member
                </h2>

                <p className="mt-2 text-sm leading-6 text-[#737b73]">
                  Enter their email address and choose their access level.
                </p>
              </div>

              <button
                type="button"
                aria-label="Close invitation dialog"
                onClick={() => setShowInvite(false)}
                className="rounded-lg p-2 text-[#737b73] transition hover:bg-[#f3f5f2]"
              >
                <X size={19} />
              </button>
            </div>

            <form onSubmit={handleInvite} className="mt-7 space-y-5">
              <div>
                <label
                  htmlFor="team-email"
                  className="mb-2 block text-sm font-bold"
                >
                  Email address
                </label>

                <div className="relative">
                  <Mail
                    size={17}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#929a91]"
                  />

                  <input
                    id="team-email"
                    type="email"
                    required
                    autoFocus
                    value={email}
                    onChange={(event) => {
                      setEmail(event.target.value);
                      setError("");
                    }}
                    placeholder="name@company.com"
                    className="w-full rounded-xl border border-[#e1e7de] bg-white py-3.5 pl-10 pr-3 text-sm outline-none transition placeholder:text-[#a0a5a0] focus:border-[#9bdc8c] focus:ring-4 focus:ring-[#59F033]/10"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="team-role"
                  className="mb-2 block text-sm font-bold"
                >
                  Assign role
                </label>

                <div className="relative">
                  <select
                    id="team-role"
                    value={role}
                    onChange={(event) =>
                      setRole(event.target.value as "Admin" | "Member")
                    }
                    className="w-full appearance-none rounded-xl border border-[#e1e7de] bg-white px-3.5 py-3.5 pr-10 text-sm outline-none transition focus:border-[#9bdc8c] focus:ring-4 focus:ring-[#59F033]/10"
                  >
                    <option value="Admin">Administrator</option>
                    <option value="Member">Member</option>
                  </select>

                  <ChevronDown
                    size={17}
                    className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[#747d72]"
                  />
                </div>

                <p className="mt-2 text-xs leading-5 text-[#858b85]">
                  {role === "Admin"
                    ? "Administrators can have broader company management permissions."
                    : "Members should have access only to the features assigned to their role."}
                </p>
              </div>

              {error && (
                <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm text-red-700">
                  <AlertCircle size={17} className="mt-0.5 shrink-0" />
                  <p>{error}</p>
                </div>
              )}

              <div className="flex flex-col-reverse gap-3 border-t border-[#edf0ea] pt-5 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setShowInvite(false)}
                  className="rounded-xl border border-[#e1e7de] px-5 py-3.5 text-sm font-bold transition hover:bg-[#f7f9f6]"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#59F033] px-5 py-3.5 text-sm font-extrabold text-[#14230f] transition hover:bg-[#48df25] active:scale-[0.98]"
                >
                  <Mail size={16} />
                  Send invitation
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

function SummaryCard({
  icon,
  label,
  value,
  detail,
  accent,
}: {
  icon: ReactNode;
  label: string;
  value: number;
  detail: string;
  accent: "green" | "dark" | "yellow";
}) {
  const accentStyles = {
    green: {
      icon: "bg-[#effbea] text-[#287d20]",
      mark: "bg-[#59F033]",
    },
    dark: {
      icon: "bg-[#f1f3ef] text-[#34412f]",
      mark: "bg-[#34412f]",
    },
    yellow: {
      icon: "bg-[#fff5df] text-[#a36d19]",
      mark: "bg-[#e9b54e]",
    },
  };

  const styles = accentStyles[accent];

  return (
    <div className="relative rounded-2xl border border-[#e5e9e2] bg-white p-5 transition hover:border-[#cfe7c7] sm:p-6">
      <div
        className={`absolute left-0 top-6 h-9 w-1 rounded-r-full ${styles.mark}`}
      />

      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-[#737b73]">{label}</p>
          <p className="mt-4 text-3xl font-extrabold tracking-[-0.05em]">
            {value.toString().padStart(2, "0")}
          </p>
        </div>

        <div
          className={`flex h-10 w-10 items-center justify-center rounded-xl ${styles.icon}`}
        >
          {icon}
        </div>
      </div>

      <p className="mt-4 text-xs font-medium text-[#858b85]">{detail}</p>
    </div>
  );
}
