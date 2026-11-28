import Link from "next/link";

interface LogoProps {
  showText?: boolean;
  size?: "sm" | "md" | "lg";
}

const sizeMap = {
  sm: 36,
  md: 44,
  lg: 52,
};

export function Logo({ showText = true, size = "md" }: LogoProps) {
  const iconSize = sizeMap[size];

  return (
    <Link
      href="/"
      className="inline-flex items-center gap-3 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue"
      aria-label="AI Teachers Community (AITC) Home"
    >
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Navy rounded badge */}
        <rect width="48" height="48" rx="12" fill="#102C4A" />

        {/* Subtle AI circuit traces */}
        <path
          d="M11 33H16L19 30M37 33H32L29 30M24 34V39"
          stroke="#38BDF8"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="11" cy="33" r="2" fill="#0F766E" stroke="#38BDF8" strokeWidth="1.4" />
        <circle cx="37" cy="33" r="2" fill="#0F766E" stroke="#38BDF8" strokeWidth="1.4" />
        <circle cx="24" cy="39" r="2" fill="#2563EB" stroke="#93C5FD" strokeWidth="1.4" />

        {/* Graduation cap */}
        <path
          d="M24 11L9 18.5L24 26L39 18.5L24 11Z"
          fill="#FFFFFF"
        />
        <path
          d="M15 22V28.5C15 30.7 19 33 24 33C29 33 33 30.7 33 28.5V22"
          stroke="#FFFFFF"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Tassel */}
        <path
          d="M36 20V27"
          stroke="#60A5FA"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="36" cy="28" r="1.6" fill="#60A5FA" />
      </svg>

      {showText && (
        <div className="leading-tight">
          <span className="block text-xl font-extrabold tracking-tight text-navy">
            AITC
          </span>
          <span className="block text-[10px] font-semibold tracking-[0.12em] text-slate-500">
            AI TEACHERS COMMUNITY
          </span>
        </div>
      )}
    </Link>
  );
}