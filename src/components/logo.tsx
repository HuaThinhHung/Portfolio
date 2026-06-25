import { cn } from "@/lib/utils";

export const Logo = ({ className }: { className?: string }) => {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 font-bold tracking-tight",
        className
      )}
    >
      <span className="text-base leading-none">HTH</span>
    </span>
  );
};

export const LogoStroke = ({ className }: { className?: string }) => {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 font-semibold tracking-widest text-sm",
        className
      )}
    >
      HTH
    </span>
  );
};
