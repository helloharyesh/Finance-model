import { cn } from "@/lib/utils";

export function SurfaceCard({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-[20px] border border-white/10 bg-[linear-gradient(180deg,rgba(14,14,16,0.96),rgba(8,8,10,0.96))] p-5 shadow-[0_18px_44px_rgba(0,0,0,0.34)] ring-1 ring-inset ring-white/4 transition duration-300",
        className,
      )}
    >
      {children}
    </div>
  );
}
