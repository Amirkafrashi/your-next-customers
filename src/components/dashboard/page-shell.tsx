import { DashboardHeader } from "@/components/dashboard/header";

export function PageShell({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <>
      <DashboardHeader title={title} />
      <div className="flex-1 p-6 overflow-auto">{children}</div>
    </>
  );
}
