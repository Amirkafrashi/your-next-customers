"use client";

import { Bell, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useAuthStore } from "@/lib/auth-store";

export function DashboardHeader({ title }: { title: string }) {
  const { user } = useAuthStore();

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/80 backdrop-blur-xl px-6 py-4">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-xl font-semibold text-slate-900">{title}</h1>
        <div className="flex items-center gap-4">
          <div className="hidden md:block relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <Input placeholder="Search leads, accounts..." className="pl-9 w-64" />
          </div>
          <button className="p-2 rounded-lg hover:bg-slate-100 relative">
            <Bell className="h-5 w-5 text-slate-500" />
            <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-indigo-600" />
          </button>
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-full bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center text-white text-xs font-medium">
              {user?.name?.charAt(0) ?? "U"}
            </div>
            <div className="hidden sm:block">
              <p className="text-sm font-medium text-slate-900">{user?.name ?? "User"}</p>
              <p className="text-xs text-slate-500">{user?.company ?? "Your company"}</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
