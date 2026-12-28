export function BotanicalSprig({ size = 128 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 140 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <ellipse cx="70" cy="122" rx="44" ry="8" fill="#E1E1CE" />
      <path
        d="M70 121 C70 92 71 58 72 18"
        stroke="#6B7059"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M70 18 C61 28 61 42 71 52 C80 42 80 28 70 18 Z"
        stroke="#6B7059"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <path
        d="M71 62 C55 58 46 47 45 36 C56 38 66 48 71 62 Z"
        stroke="#6B7059"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <path
        d="M71 68 C86 64 96 53 97 42 C85 44 76 54 71 68 Z"
        stroke="#6B7059"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <path
        d="M70 90 C51 86 38 74 35 60 C50 61 63 72 70 90 Z"
        stroke="#6B7059"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <path
        d="M70 96 C89 92 102 80 105 66 C90 67 77 78 70 96 Z"
        stroke="#6B7059"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <path d="M40 106 V112 M37 109 H43" stroke="#8C9178" strokeWidth="1.1" strokeLinecap="round" />
      <path d="M107 95 V101 M104 98 H110" stroke="#8C9178" strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  );
}

export function MoodFace({ mood, size = 26 }) {
  // mood: "low" | "not_great" | "okay" | "good" | "really_good"
  const mouth = {
    low: "M8.5 16.5 C10 14 14 14 15.5 16.5",
    not_great: "M9 15.8 C10.5 14.5 13.5 14.5 15 15.8",
    okay: "M9 15.5 H15",
    good: "M8.5 14.5 C10 16.5 14 16.5 15.5 14.5",
    really_good: "M8 14 C9.5 17.2 14.5 17.2 16 14",
  }[mood] || "M9 15.5 H15";

  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9.25" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="9.2" cy="10" r="0.9" fill="currentColor" />
      <circle cx="14.8" cy="10" r="0.9" fill="currentColor" />
      <path d={mouth} stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export function FeatherIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M16 8 2 22" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M17.5 15H9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function SunIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M12 2v2.5M12 19.5V22M4.93 4.93l1.77 1.77M17.3 17.3l1.77 1.77M2 12h2.5M19.5 12H22M4.93 19.07l1.77-1.77M17.3 6.7l1.77-1.77"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function LockIcon({ size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="4" y="11" width="16" height="10" rx="2" stroke="currentColor" strokeWidth="1.7" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

export function EyeIcon({ off = false, size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M2 12s3.5-6.5 10-6.5S22 12 22 12s-3.5 6.5-10 6.5S2 12 2 12Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="12" r="2.8" stroke="currentColor" strokeWidth="1.6" />
      {off && <path d="M3 3l18 18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />}
    </svg>
  );
}

export function HeartIcon({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 20.4s-7.5-4.7-9.5-9.2C.9 7.6 3.5 4 7.2 4c2.1 0 3.9 1.1 4.8 2.8C12.9 5.1 14.7 4 16.8 4c3.7 0 6.3 3.6 4.7 7.2-2 4.5-9.5 9.2-9.5 9.2Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function LeafIcon({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M19 4C11 4 5 9 5 17c0 1 .2 2 .5 2.5C6 19.8 7 20 8 20c8 0 12-6 11-16Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M5 19c3-4 7-7 12-9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function MoonIcon({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SparkIcon({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2L12 3Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function WaveIcon({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M3 10c2.2-2.5 4.3-2.5 6.5 0s4.3 2.5 6.5 0 3.2-2 5 0M3 15c2.2-2.5 4.3-2.5 6.5 0s4.3 2.5 6.5 0 3.2-2 5 0"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function CompassIcon({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
      <path d="M15.5 8.5l-2.2 5.2-5.2 2.2 2.2-5.2 5.2-2.2Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  );
}

export function ArrowRightIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ArrowUpRightIcon({ size = 15 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M7 17L17 7M9 7h8v8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function CheckIcon({ size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ChevronDownIcon({ rotated = false, size = 16 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      style={{ transform: rotated ? "rotate(180deg)" : "none", transition: "transform 0.15s ease" }}
    >
      <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
