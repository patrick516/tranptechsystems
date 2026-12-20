// src/components/Layout/Sidebar/index.tsx
import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  FileText,
  FolderKanban,
  Settings,
  LogOut,
  ChevronsLeft,
  ChevronsRight,
  X,
} from "lucide-react";
import { logout } from "@/services/authService";
import { getLeads } from "@/services/leadService";
import logo from "@/assets/tranptech-logo.png";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Dashboard", to: "/dashboard", icon: LayoutDashboard },
  { label: "Leads", to: "/leads", icon: Users },
  { label: "Quotes", to: "/quotes", icon: FileText },
  { label: "Portfolio", to: "/portfolio", icon: FolderKanban },
  { label: "Settings", to: "/settings", icon: Settings },
];

interface SidebarProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export default function Sidebar({
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
}: SidebarProps) {
  const [newLeadsCount, setNewLeadsCount] = useState(0);
  const location = useLocation();

  useEffect(() => {
    getLeads("new")
      .then((leads) => setNewLeadsCount(leads.length))
      .catch(() => setNewLeadsCount(0));
  }, [location.pathname]);

  return (
    <>
      {/* Mobile scrim */}
      <div
        onClick={onCloseMobile}
        className={cn(
          "fixed inset-0 z-40 bg-gray-900/40 backdrop-blur-[1px] transition-opacity lg:hidden",
          mobileOpen ? "opacity-100" : "pointer-events-none opacity-0",
        )}
        aria-hidden
      />

      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex flex-col overflow-hidden border-r border-gray-200 bg-white transition-all duration-300 lg:sticky lg:top-0 lg:z-auto lg:h-screen",
          collapsed ? "w-[76px]" : "w-60",
          mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0",
        )}
      >
        {/* Brand */}
        <div
          className={cn(
            "flex h-16 shrink-0 items-center border-b border-gray-100",
            collapsed ? "justify-center px-3" : "justify-between px-4",
          )}
        >
          <div className="flex min-w-0 items-center gap-2.5">
            <img
              src={logo}
              alt="TranpTech Systems"
              className={cn(
                "shrink-0 object-contain",
                collapsed ? "h-9 w-9" : "h-10 w-auto",
              )}
            />
            {!collapsed && (
              <div className="min-w-0 leading-tight">
                <p className="truncate text-[13px] font-bold tracking-tight text-gray-900">
                  tranpTech
                </p>
                <p className="truncate text-[10px] font-medium uppercase tracking-[0.14em] text-brand-600">
                  Admin Portal
                </p>
              </div>
            )}
          </div>

          <button
            onClick={onCloseMobile}
            aria-label="Close menu"
            className="rounded-md p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600 lg:hidden"
          >
            <X size={18} />
          </button>
        </div>

        {/* Nav */}
        <nav
          className={cn(
            "min-h-0 flex-1 overflow-hidden py-4",
            collapsed ? "px-2.5" : "px-3",
          )}
        >
          {!collapsed && (
            <p className="mb-2 px-2.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-gray-400">
              Workspace
            </p>
          )}

          <ul className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive =
                location.pathname === item.to ||
                (item.to !== "/dashboard" &&
                  location.pathname.startsWith(item.to));

              return (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    onClick={onCloseMobile}
                    title={collapsed ? item.label : undefined}
                    className={cn(
                      "group relative flex items-center rounded-lg text-sm font-medium transition-colors",
                      collapsed ? "h-11 justify-center" : "h-10 gap-3 px-3",
                      isActive
                        ? "bg-brand-50 text-brand-700"
                        : "text-gray-600 hover:bg-gray-50 hover:text-gray-900",
                    )}
                  >
                    {isActive && (
                      <span className="absolute left-0 top-1/2 h-5 w-1 -translate-y-1/2 rounded-r-full bg-brand-600" />
                    )}
                    <Icon
                      size={18}
                      strokeWidth={1.9}
                      className={cn(
                        "shrink-0 transition-transform duration-200 group-hover:scale-105",
                        isActive ? "text-brand-600" : "text-gray-400",
                      )}
                    />
                    {!collapsed && (
                      <>
                        <span className="flex-1 truncate">{item.label}</span>
                        {item.label === "Leads" && newLeadsCount > 0 && (
                          <span
                            className={cn(
                              "flex min-w-[20px] items-center justify-center rounded-full px-1.5 py-0.5 text-[11px] font-bold leading-none",
                              isActive
                                ? "bg-brand-600 text-white"
                                : "bg-brand-100 text-brand-700",
                            )}
                          >
                            {newLeadsCount}
                          </span>
                        )}
                      </>
                    )}
                    {collapsed && item.label === "Leads" && newLeadsCount > 0 && (
                      <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-brand-500 ring-2 ring-white" />
                    )}
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Footer */}
        <div
          className={cn(
            "shrink-0 border-t border-gray-100 py-3",
            collapsed ? "px-2.5" : "px-3",
          )}
        >
          <button
            onClick={onToggleCollapse}
            className={cn(
              "hidden w-full items-center rounded-lg text-sm font-medium text-gray-500 transition hover:bg-gray-50 hover:text-gray-800 lg:flex",
              collapsed ? "h-9 justify-center" : "h-9 gap-3 px-3",
            )}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {collapsed ? (
              <ChevronsRight size={17} />
            ) : (
              <>
                <ChevronsLeft size={17} />
                <span>Collapse</span>
              </>
            )}
          </button>

          <button
            onClick={logout}
            title={collapsed ? "Logout" : undefined}
            className={cn(
              "mt-1 flex w-full items-center rounded-lg text-sm font-medium text-gray-500 transition hover:bg-rose-50 hover:text-rose-600",
              collapsed ? "h-9 justify-center" : "h-9 gap-3 px-3",
            )}
          >
            <LogOut size={17} strokeWidth={1.9} />
            {!collapsed && <span>Logout</span>}
          </button>
        </div>
      </aside>
    </>
  );
}
