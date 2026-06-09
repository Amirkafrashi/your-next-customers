"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Megaphone,
  Users,
  Building2,
  Radio,
  Send,
  Brain,
  BarChart3,
  Plug,
  UserPlus,
  Settings,
  LogOut,
} from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { DASHBOARD_NAV } from "@/lib/constants";
import { useAuthStore } from "@/lib/auth-store";
import { cn } from "@/lib/utils";

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  LayoutDashboard,
  Megaphone,
  Users,
  Building2,
  Radio,
  Send,
  Brain,
  BarChart3,
  Plug,
  UserPlus,
  Settings,
};

export function DashboardSidebar() {
  const pathname = usePathname();
  const { logout } = useAuthStore();

  return (
    <aside className="hidden lg:flex w-64 flex-col border-r border-slate-200 bg-white">
      <div className="p-4 border-b border-slate-100">
        <Logo size="sm" />
      </div>
      <nav className="flex-1 p-3 space-y-0.5 overflow-y-auto">
        {DASHBOARD_NAV.map((item) => {
          const Icon = ICONS[item.icon];
          const active = pathname === item.href || (item.href !== "/dashboard" && pathname.startsWith(item.href));
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                active ? "bg-indigo-50 text-indigo-700" : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              )}
            >
              {Icon && <Icon className="h-4 w-4" />}
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="p-3 border-t border-slate-100">
        <button
          onClick={() => {
            logout();
            window.location.href = "/login";
          }}
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50 w-full"
        >
          <LogOut className="h-4 w-4" />
          Log out
        </button>
      </div>
    </aside>
  );
}
