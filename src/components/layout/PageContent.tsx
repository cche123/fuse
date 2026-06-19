import { cn } from "@/lib/utils";

/** Consistent spacing below page header and above first section */
export function PageContent({
  children,
  className,
  narrow,
}: {
  children: React.ReactNode;
  className?: string;
  narrow?: boolean;
}) {
  return (
    <div
      className={cn(
        "px-6 pb-16 pt-12 sm:px-10 sm:pt-14",
        narrow && "mx-auto max-w-2xl",
        className
      )}
    >
      {children}
    </div>
  );
}
