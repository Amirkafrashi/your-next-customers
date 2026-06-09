"use client";

import { PageShell } from "@/components/dashboard/page-shell";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { UserPlus } from "lucide-react";

const MEMBERS = [
  { name: "Amir Mohammad", email: "amirmkafrashi@gmail.com", role: "Admin" },
  { name: "Sarah Chen", email: "sarah@company.com", role: "Member" },
  { name: "Marcus Weber", email: "marcus@company.com", role: "Member" },
];

export default function TeamPage() {
  return (
    <PageShell title="Team">
      <div className="flex justify-between items-center mb-6">
        <p className="text-sm text-slate-500">3 of 5 seats used</p>
        <Button variant="premium"><UserPlus className="h-4 w-4" /> Invite member</Button>
      </div>
      <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 border-b">
            <tr>
              <th className="text-left p-4 font-medium text-slate-600">Member</th>
              <th className="text-left p-4 font-medium text-slate-600">Role</th>
              <th className="text-right p-4 font-medium text-slate-600">Actions</th>
            </tr>
          </thead>
          <tbody>
            {MEMBERS.map((m) => (
              <tr key={m.email} className="border-b border-slate-100">
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 text-xs font-medium">
                      {m.name.split(" ").map((n) => n[0]).join("")}
                    </div>
                    <div>
                      <p className="font-medium">{m.name}</p>
                      <p className="text-xs text-slate-500">{m.email}</p>
                    </div>
                  </div>
                </td>
                <td className="p-4"><Badge variant="outline">{m.role}</Badge></td>
                <td className="p-4 text-right">
                  {m.role !== "Admin" && <Button variant="ghost" size="sm">Remove</Button>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </PageShell>
  );
}
