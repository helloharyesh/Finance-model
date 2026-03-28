import { TopNav } from "@/components/layout/top-nav";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen text-zinc-100">
      <TopNav />
      <main className="relative">{children}</main>
    </div>
  );
}
