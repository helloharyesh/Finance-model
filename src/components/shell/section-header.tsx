import { cn } from "@/lib/utils";

export function SectionHeader({
  title,
  description,
  eyebrow,
  action,
  className,
}: {
  title: string;
  description?: string;
  eyebrow?: string;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex items-end justify-between gap-4", className)}>
      <div className="space-y-1">
        {eyebrow ? <p className="text-[11px] font-semibold tracking-[0.22em] text-zinc-400 uppercase">{eyebrow}</p> : null}
        <h2 className="text-xl font-semibold text-white sm:text-2xl">{title}</h2>
        {description ? <p className="max-w-2xl text-sm leading-6 text-zinc-400">{description}</p> : null}
      </div>
      {action}
    </div>
  );
}
