import { cn } from "@/lib/utils";

export function SectionHeader({
  index,
  label,
  title,
  description,
  className,
}: {
  index?: string;
  label?: string;
  title: string;
  description?: string;
  className?: string;
}) {
  return (
    <div className={cn("mb-8", className)}>
      {(index || label) && (
        <p className="label-editorial mb-4">
          {index && <span className="text-muted-faint">{index}</span>}
          {index && label && <span className="mx-2 text-muted-faint">—</span>}
          {label}
        </p>
      )}
      <h2 className="font-serif text-2xl font-normal tracking-tight text-foreground">{title}</h2>
      {description && (
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">{description}</p>
      )}
    </div>
  );
}

export function PageHeader({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <header className="border-b border-[var(--border)] px-10 py-10">
      <h1 className="font-serif text-3xl font-normal tracking-tight">{title}</h1>
      {subtitle && (
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">{subtitle}</p>
      )}
    </header>
  );
}
