type UpveraLogoProps = {
  size?: "sm" | "md" | "lg";
  showWordmark?: boolean;
  variant?: "default" | "light";
};

const iconSizes = {
  sm: "h-7 w-7",
  md: "h-9 w-9",
  lg: "h-11 w-11",
} as const;

const textSizes = {
  sm: "text-lg",
  md: "text-xl",
  lg: "text-2xl",
} as const;

export function UpveraLogo({
  size = "md",
  showWordmark = true,
  variant = "default",
}: UpveraLogoProps) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <svg
        aria-hidden="true"
        viewBox="0 0 64 64"
        className={`${iconSizes[size]} shrink-0`}
      >
        <rect width="64" height="64" rx="14" fill="#9FE870" />
        <path
          d="M18 46 45 19M29 19h16v16"
          fill="none"
          stroke="#163300"
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      {showWordmark ? (
        <span
          className={`font-heading font-bold tracking-[-0.045em] ${textSizes[size]} ${
            variant === "light" ? "text-white" : "text-primary"
          }`}
        >
          Upvera
        </span>
      ) : null}
    </span>
  );
}
