import Link from "next/link";

type LogoProps = {
  /** Show only the icon, without the wordmark. */
  compact?: boolean;
};

const Logo = ({ compact = false }: LogoProps) => (
  <Link
    href="/"
    aria-label="Nookstay home"
    className="flex shrink-0 items-center gap-2 text-teal-600"
  >
    <svg
      viewBox="0 0 32 32"
      aria-hidden="true"
      className="h-8 w-8 fill-none stroke-current stroke-[2.5]"
    >
      <path d="M5 15 16 5l11 10" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M8 13v13h16V13" strokeLinejoin="round" />
      <circle cx="16" cy="19" r="3" />
    </svg>
    {!compact && (
      <span className="hidden text-xl font-bold tracking-tight md:inline">
        nookstay
      </span>
    )}
  </Link>
);

export default Logo;
