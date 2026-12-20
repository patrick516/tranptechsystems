// src/components/Layout/Topbar/index.tsx
import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Search,
  Bell,
  Menu,
  Settings,
  LogOut,
  ChevronDown,
  User,
} from "lucide-react";
import { getMe, logout } from "@/services/authService";
import type { Admin } from "@/services/authService";
import { getLeads } from "@/services/leadService";
import type { Lead } from "@/services/leadService";
import { cn } from "@/lib/utils";

interface TopbarProps {
  onOpenMobileNav: () => void;
}

const timeAgo = (date: string) => {
  const mins = Math.floor((Date.now() - new Date(date).getTime()) / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return days < 30 ? `${days}d ago` : new Date(date).toLocaleDateString();
};

export default function Topbar({ onOpenMobileNav }: TopbarProps) {
  const navigate = useNavigate();
  const [admin, setAdmin] = useState<Admin | null>(null);
  const [query, setQuery] = useState("");
  const [newLeads, setNewLeads] = useState<Lead[]>([]);
  const [openMenu, setOpenMenu] = useState<"bell" | "avatar" | null>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    getMe()
      .then(setAdmin)
      .catch(() => setAdmin(null));
  }, []);

  useEffect(() => {
    getLeads("new")
      .then(setNewLeads)
      .catch(() => setNewLeads([]));
  }, []);

  // Close popovers on outside click / Escape
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenMenu(null);
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    navigate(q ? `/leads?q=${encodeURIComponent(q)}` : "/leads");
    setOpenMenu(null);
  };

  const initials = (admin?.name ?? "A")
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <header className="sticky top-0 z-30 border-b border-gray-200 bg-white/85 backdrop-blur-md">
      <div
        ref={wrapRef}
        className="flex h-16 items-center gap-3 px-4 sm:px-6"
      >
        <button
          onClick={onOpenMobileNav}
          aria-label="Open menu"
          className="rounded-lg p-2 text-gray-600 transition hover:bg-gray-100 lg:hidden"
        >
          <Menu size={20} />
        </button>

        {/* Search */}
        <form onSubmit={submitSearch} className="relative min-w-0 flex-1 sm:max-w-sm">
          <Search
            size={16}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search leads…"
            aria-label="Search leads"
            className="h-10 w-full rounded-lg border border-gray-200 bg-gray-50 pl-9 pr-14 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-brand-400 focus:bg-white focus:ring-2 focus:ring-brand-500/15"
          />
          <kbd className="pointer-events-none absolute right-2.5 top-1/2 hidden -translate-y-1/2 rounded border border-gray-200 bg-white px-1.5 py-0.5 text-[10px] font-medium text-gray-400 sm:block">
            ↵
          </kbd>
        </form>

        <div className="ml-auto flex items-center gap-1.5">
          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() =>
                setOpenMenu(openMenu === "bell" ? null : "bell")
              }
              aria-label="Notifications"
              className={cn(
                "relative rounded-lg p-2.5 text-gray-500 transition hover:bg-gray-100 hover:text-gray-800",
                openMenu === "bell" && "bg-gray-100 text-gray-800",
              )}
            >
              <Bell size={19} strokeWidth={1.9} />
              {newLeads.length > 0 && (
                <span className="absolute right-1.5 top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-brand-600 px-1 text-[10px] font-bold leading-none text-white ring-2 ring-white">
                  {newLeads.length > 9 ? "9+" : newLeads.length}
                </span>
              )}
            </button>

            {openMenu === "bell" && (
              <div className="absolute right-0 top-[calc(100%+8px)] w-80 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-xl shadow-gray-900/10 animate-in fade-in slide-in-from-top-1 duration-150">
                <div className="flex items-center justify-between border-b border-gray-100 px-4 py-3">
                  <p className="text-sm font-semibold text-gray-900">
                    New enquiries
                  </p>
                  <span className="rounded-full bg-brand-50 px-2 py-0.5 text-[11px] font-semibold text-brand-700">
                    {newLeads.length}
                  </span>
                </div>

                {newLeads.length === 0 ? (
                  <p className="px-4 py-8 text-center text-sm text-gray-500">
                    You&apos;re all caught up.
                  </p>
                ) : (
                  <ul className="max-h-80 overflow-y-auto">
                    {newLeads.slice(0, 6).map((lead) => (
                      <li key={lead._id}>
                        <button
                          onClick={() => {
                            navigate("/leads");
                            setOpenMenu(null);
                          }}
                          className="flex w-full gap-3 px-4 py-3 text-left transition hover:bg-gray-50"
                        >
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-50 text-[11px] font-bold text-brand-700">
                            {lead.name.slice(0, 2).toUpperCase()}
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="flex items-baseline justify-between gap-2">
                              <span className="truncate text-sm font-medium text-gray-900">
                                {lead.name}
                              </span>
                              <span className="shrink-0 text-[11px] text-gray-400">
                                {timeAgo(lead.createdAt)}
                              </span>
                            </span>
                            <span className="mt-0.5 block truncate text-xs text-gray-500">
                              {lead.serviceInterest || lead.message}
                            </span>
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                )}

                <Link
                  to="/leads"
                  onClick={() => setOpenMenu(null)}
                  className="block border-t border-gray-100 px-4 py-2.5 text-center text-xs font-semibold text-brand-700 transition hover:bg-brand-50"
                >
                  View all leads
                </Link>
              </div>
            )}
          </div>

          {/* Avatar menu */}
          <div className="relative">
            <button
              onClick={() =>
                setOpenMenu(openMenu === "avatar" ? null : "avatar")
              }
              className={cn(
                "flex items-center gap-2 rounded-lg py-1.5 pl-1.5 pr-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-100",
                openMenu === "avatar" && "bg-gray-100",
              )}
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-600 text-[11px] font-bold text-white">
                {initials}
              </span>
              <span className="hidden max-w-[8rem] truncate sm:block">
                {admin?.name ?? "…"}
              </span>
              <ChevronDown size={15} className="text-gray-400" />
            </button>

            {openMenu === "avatar" && (
              <div className="absolute right-0 top-[calc(100%+8px)] w-60 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-xl shadow-gray-900/10 animate-in fade-in slide-in-from-top-1 duration-150">
                <div className="border-b border-gray-100 px-4 py-3.5">
                  <p className="truncate text-sm font-semibold text-gray-900">
                    {admin?.name ?? "Admin"}
                  </p>
                  <p className="mt-0.5 truncate text-xs text-gray-500">
                    {admin?.email ?? ""}
                  </p>
                </div>
                <div className="p-1.5">
                  <Link
                    to="/settings"
                    onClick={() => setOpenMenu(null)}
                    className="flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm text-gray-700 transition hover:bg-gray-50"
                  >
                    <Settings size={16} className="text-gray-400" />
                    Account settings
                  </Link>
                  <Link
                    to="/dashboard"
                    onClick={() => setOpenMenu(null)}
                    className="flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm text-gray-700 transition hover:bg-gray-50"
                  >
                    <User size={16} className="text-gray-400" />
                    Dashboard
                  </Link>
                  <button
                    onClick={logout}
                    className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm text-rose-600 transition hover:bg-rose-50"
                  >
                    <LogOut size={16} />
                    Sign out
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
