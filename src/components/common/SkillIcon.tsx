import React from "react";

interface SkillIconProps {
  name: string;
  className?: string;
}

export default function SkillIcon({ name, className = "w-12 h-12" }: SkillIconProps) {
  const normalized = name.toLowerCase().trim();

  // SVG Render Map
  if (normalized.includes("react")) {
    return (
      <svg viewBox="-11.5 -10.23 23 20.47" className={className} xmlns="http://www.w3.org/2000/svg">
        <circle cx="0" cy="0" r="2.05" fill="#00d8ff" />
        <g stroke="#00d8ff" strokeWidth="1" fill="none">
          <ellipse rx="11" ry="4.2" />
          <ellipse rx="11" ry="4.2" transform="rotate(60)" />
          <ellipse rx="11" ry="4.2" transform="rotate(120)" />
        </g>
      </svg>
    );
  }

  if (normalized.includes("typescript")) {
    return (
      <svg viewBox="0 0 100 100" className={className} xmlns="http://www.w3.org/2000/svg">
        <rect width="100" height="100" fill="#3178c6" rx="8" />
        <text x="85" y="80" fill="#ffffff" fontSize="36" fontFamily="-apple-system, sans-serif" fontWeight="bold" textAnchor="end">TS</text>
      </svg>
    );
  }

  if (normalized.includes("javascript")) {
    return (
      <svg viewBox="0 0 100 100" className={className} xmlns="http://www.w3.org/2000/svg">
        <rect width="100" height="100" fill="#f7df1e" rx="8" />
        <text x="85" y="80" fill="#000000" fontSize="38" fontFamily="-apple-system, sans-serif" fontWeight="bold" textAnchor="end">JS</text>
      </svg>
    );
  }

  if (normalized.includes("next.js") || normalized === "nextjs") {
    return (
      <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="100" height="100" fill="currentColor" className="text-black dark:text-white" rx="50" />
        <path d="M78 80.5L41.33 34H33v34.66h6.66v-23.9L72 80.5h6zM69.66 34h6.66v27.33h-6.66z" fill="currentColor" className="text-white dark:text-black" />
      </svg>
    );
  }

  if (normalized.includes("node")) {
    return (
      <svg viewBox="0 0 32 32" className={className} xmlns="http://www.w3.org/2000/svg">
        <path fill="#339933" d="M16 2L4 9v14l12 7 12-7V9L16 2zm10 21.3L16 27.2l-10-5.9V10.7l10-5.9 10 5.9v10.6z" />
        <path fill="#339933" d="M16 8.5c-4.1 0-7.5 3.4-7.5 7.5s3.4 7.5 7.5 7.5 7.5-3.4 7.5-7.5-3.4-7.5-7.5-7.5zm0 12c-2.5 0-4.5-2-4.5-4.5s2-4.5 4.5-4.5 4.5 2 4.5 4.5-2 4.5-4.5 4.5z" />
      </svg>
    );
  }

  if (normalized.includes("html5") || normalized === "html") {
    return (
      <svg viewBox="0 0 512 512" className={className} xmlns="http://www.w3.org/2000/svg">
        <path fill="#E34F26" d="M71 460L37 0h438l-34 460-185 52z" />
        <path fill="#EF652A" d="M256 472l151-42 28-379H256z" />
        <path fill="#EBEBEB" d="M256 208h-75l-5-58h80V99H120l12 160h124v-51zm0 104l-66-18-4-43h-51l8 95 113 31v-65z" />
        <path fill="#FFFFFF" d="M256 208v51h75l-7 78-68 19v52l113-31 14-169H256zm0-109v51h132l4-51H256z" />
      </svg>
    );
  }

  if (normalized.includes("css3") || normalized === "css") {
    return (
      <svg viewBox="0 0 512 512" className={className} xmlns="http://www.w3.org/2000/svg">
        <path fill="#1572B6" d="M71.2 460.3L37.1 0h437.8l-34.1 460.1-184.8 51.9z" />
        <path fill="#33A9DC" d="M256 472.4V51.7h181.8l-29.3 395.4z" />
        <path fill="#EBEBEB" d="M256 208.4h-75.1l-5.3-59.5H256V99.4H120.4l15.9 178.5H256v-69.5z" />
        <path fill="#EBEBEB" d="M256 312.4l-66.2-17.9-4.2-47H135.1l8.3 93 112.6 31.3v-69.4z" />
        <path fill="#FFFFFF" d="M256 208.4h75.1l-7.1 79.5-68 18.4V376.1l112.6-31.3 15.6-175.2H256z" />
        <path fill="#FFFFFF" d="M256 99.4h135.6l-4.5 50H256z" />
      </svg>
    );
  }

  if (normalized.includes("material-ui") || normalized.includes("mui")) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="#0081CB" xmlns="http://www.w3.org/2000/svg">
        <path d="M0 2.4v19.2h24V2.4H0zm21.6 16.8H2.4V4.8h19.2v14.4z M6 14.4h4.8V12H6v2.4zm7.2 0H18v-7.2h-4.8v7.2z" />
      </svg>
    );
  }

  if (normalized.includes("redux")) {
    return (
      <svg viewBox="0 0 500 500" className={className} xmlns="http://www.w3.org/2000/svg">
        <path fill="#764ABC" d="M358.5 105.7c-50.5-62-132.8-62-183.3 0s-50.5 163 0 225 132.8 62 183.3 0c50.6-62 50.6-163 0-225zM196.4 308.2c-38.3-46.9-38.3-123.3 0-170.2 38.3-46.9 100.8-46.9 139.1 0 38.3 46.9 38.3 123.3 0 170.2-38.3 46.9-100.8 46.9-139.1 0z" />
        <circle cx="250" cy="250" r="40" fill="#764ABC" />
        <ellipse cx="250" cy="250" rx="220" ry="80" stroke="#764ABC" strokeWidth="30" fill="none" transform="rotate(30, 250, 250)" />
        <ellipse cx="250" cy="250" rx="220" ry="80" stroke="#764ABC" strokeWidth="30" fill="none" transform="rotate(90, 250, 250)" />
        <ellipse cx="250" cy="250" rx="220" ry="80" stroke="#764ABC" strokeWidth="30" fill="none" transform="rotate(150, 250, 250)" />
      </svg>
    );
  }

  if (normalized.includes("jest")) {
    return (
      <svg viewBox="0 0 256 281" className={className} xmlns="http://www.w3.org/2000/svg">
        <path fill="#C21325" d="M239.5 281c-4.5 0-9-1.8-12.4-5.2L128 176.7l-99.1 99.1c-6.8 6.8-17.9 6.8-24.7 0s-6.8-17.9 0-24.7l99.1-99.1L4.2 52.8C-2.6 46 -2.6 34.9 4.2 28.1s17.9-6.8 24.7 0L128 127.3l99.1-99.1c6.8-6.8 17.9-6.8 24.7 0s6.8 17.9 0 24.7l-99.1 99.1 99.1 99.1c6.8 6.8 6.8 17.9 0 24.7-3.4 3.4-7.9 5.2-12.4 5.2z" />
        <circle cx="128" cy="152" r="30" fill="#99424F" />
      </svg>
    );
  }

  if (normalized.includes("git")) {
    return (
      <svg viewBox="0 0 100 100" className={className} xmlns="http://www.w3.org/2000/svg">
        <path fill="#F05032" d="M98.2 47.1L52.9 1.8c-2.4-2.4-6.3-2.4-8.7 0L39 7.1l11.4 11.4c2.5-.8 5.4-.2 7.5 1.9 2.1 2.1 2.7 5.1 1.9 7.5L71.3 39.3c2.4-.8 5.4-.2 7.5 1.9 3.1 3.1 3.1 8.2 0 11.3-3.1 3.1-8.2 3.1-11.3 0-2.1-2.1-2.7-5.1-1.9-7.5L54.1 33.6v27.2c.8.3 1.5.8 2.1 1.4 3.1 3.1 3.1 8.2 0 11.3-3.1 3.1-8.2 3.1-11.3 0-2.1-2.1-2.7-5.1-1.9-7.5V33.6c-.8-.3-1.5-.8-2.1-1.4-2.1-2.1-2.7-5.1-1.9-7.5L27.6 13.3 1.8 39.1c-2.4 2.4-2.4 6.3 0 8.7l45.3 45.3c2.4 2.4 6.3 2.4 8.7 0l42.4-42.4c2.4-2.3 2.4-6.2 0-8.6z" />
      </svg>
    );
  }

  if (normalized.includes("tailwind")) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 3c.132 0 .263 0 .393.007a7.5 7.5 0 0 0 7.92 12.446A9 9 0 0 1 12 21c-.132 0-.263 0-.393-.007a7.5 7.5 0 0 0-7.92-12.446A9 9 0 0 1 12 3z" fill="#38BDF8" />
      </svg>
    );
  }

  if (normalized.includes("express")) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <text x="12" y="16" fontSize="11" fontFamily="-apple-system, sans-serif" fontWeight="bold" textAnchor="middle" fill="currentColor">EX</text>
        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" fill="none" />
      </svg>
    );
  }

  if (normalized.includes("postgres")) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="#336791" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
      </svg>
    );
  }

  

  if (normalized.includes("mongo")) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="#47A248" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 .3a1 1 0 0 0-.8.4L5.3 11a12.8 12.8 0 0 0 0 12.2 1 1 0 0 0 .8.5 1 1 0 0 0 .8-.5 12.8 12.8 0 0 0 0-12.2L12.8.7a1 1 0 0 0-.8-.4zm0 2.3l4.3 8.3a10.8 10.8 0 0 1 0 9.2L12 21.6V2.6z" />
      </svg>
    );
  }

  if (normalized.includes("mysql")) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="#00758f" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17h-2v-2h2v2zm2.07-7.75l-.9.9c-.72.73-1.17 1.85-1.17 2.85h-2c0-1.5.6-2.92 1.66-3.96l1.28-1.28c.37-.37.56-.88.56-1.41 0-1.1-.9-2-2-2s-2 .9-2 2h-2c0-2.2 1.8-4 4-4s4 1.8 4 4c0 .88-.36 1.68-.93 2.25z" />
      </svg>
    );
  }

  if (normalized.includes("graphql")) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="#e10098" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2L2 7l10 5 10-5-10-5zm-1 12.5v7l6-3.5v-7l-6 3.5zm-8-2.5v7l6 3.5v-7L3 12zm0-5l10 5v7L3 14V7z" />
      </svg>
    );
  }

  if (normalized.includes("docker")) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="#2496ed" xmlns="http://www.w3.org/2000/svg">
        <path d="M13.9 9.3h2.3V11h-2.3zm0-2.5h2.3v1.7h-2.3zm-3 2.5h2.3V11h-2.3zm0-2.5h2.3v1.7h-2.3zm-3 2.5h2.3V11H7.9zm0-2.5h2.3v1.7H7.9zM5 9.3h2.3V11H5zm0-2.5h2.3v1.7H5zm-3 5.4C2 17 6 18.5 12 18.5s10-1.5 10-6.3V11h-2.3c-.6 0-1 .4-1 1v1c0 .6-.4 1-1 1h-2.3c-.6 0-1-.4-1-1v-1c0-.6-.4-1-1-1h-2.3c-.6 0-1 .4-1 1v1c0 .6-.4 1-1 1H7.9c-.6 0-1-.4-1-1v-1c0-.6-.4-1-1-1H3.6v1.2z" />
      </svg>
    );
  }

  if (normalized.includes("postman") || normalized.includes("swagger")) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="#ff6c37" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15.5h-2v-2h2v2zm1.07-6.75l-.9.9c-.5.5-.8 1.1-.8 1.8h-2c0-1.1.4-2.1 1.1-2.8l1.2-1.2c.4-.4.6-.9.6-1.4 0-1.1-.9-2-2-2s-2 .9-2 2h-2c0-2.2 1.8-4 4-4s4 1.8 4 4c0 .88-.36 1.68-.93 2.25z" />
      </svg>
    );
  }

  if (normalized.includes("openai")) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={`${className} text-emerald-600 dark:text-emerald-400`} xmlns="http://www.w3.org/2000/svg">
        <path d="M21.3 10.6c.1-.4.1-.8 0-1.2-.1-.8-.6-1.5-1.3-1.8L13.8 4c-.7-.4-1.6-.4-2.3 0L5.3 7.6c-.7.3-1.2 1-1.3 1.8-.1.4-.1.8 0 1.2.1.8.6 1.5 1.3 1.8l6.2 3.6c.3.2.7.3 1.1.3s.8-.1 1.1-.3l6.2-3.6c.8-.3 1.3-1 1.4-1.8z" />
      </svg>
    );
  }

  if (normalized.includes("gemini")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className={`${className} text-purple-500 dark:text-purple-400`} xmlns="http://www.w3.org/2000/svg">
        <path d="M12 3v18M3 12h18M12 3c0 4.5 4.5 9 9 9M12 3C12 7.5 7.5 12 3 12M12 21c0-4.5 4.5-9 9-9M12 21c0-4.5-4.5-9-9-9" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  // Fallback API/Coding gear icon
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
      <circle cx="12" cy="12" r="4" />
    </svg>
  );
}
