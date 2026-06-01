import { useState } from "react";

export function Logo({ className = "w-10 h-10" }: { className?: string }) {
  const [imgError, setImgError] = useState(false);

  if (!imgError) {
    return (
      <img
        src="https://sbp.mjmodlab.store/storage/settings/bNGndSoOR6lKneyMjVri4zRsjVUTk2Q8rz8Oclo4.png"
        alt="SBP Logo"
        className={`object-contain ${className}`}
        onError={() => setImgError(true)}
      />
    );
  }

  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <linearGradient id="blueGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1F3E90" />
          <stop offset="100%" stopColor="#1b2eb7" />
        </linearGradient>
        <linearGradient id="pinkGrad" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#ED3F6E" />
          <stop offset="100%" stopColor="#f187a5" />
        </linearGradient>
        <filter id="shadow" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="1" dy="2" stdDeviation="1.5" floodOpacity="0.2" />
        </filter>
      </defs>

      {/* Blue Ribbon (Shield + S) */}
      <path
        d="M 22 35 C 22 25, 30 20, 45 22 C 60 24, 70 30, 70 45 C 70 60, 50 65, 45 75 C 40 85, 50 90, 50 90 C 50 90, 78 78, 78 45 C 78 20, 55 12, 50 12 C 45 12, 22 20, 22 45 C 22 65, 35 75, 55 78"
        stroke="url(#blueGrad)"
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
        filter="url(#shadow)"
      />
      
      {/* Pink Arrow ZigZag */}
      <path
        d="M 25 70 L 40 55 L 55 65 L 75 35"
        stroke="url(#pinkGrad)"
        strokeWidth="8"
        strokeLinecap="round"
        strokeLinejoin="round"
        filter="url(#shadow)"
      />
      <path
        d="M 60 35 L 75 35 L 75 50"
        stroke="url(#pinkGrad)"
        strokeWidth="8"
        strokeLinecap="round"
        strokeLinejoin="round"
        filter="url(#shadow)"
      />
    </svg>
  );
}

