import React from "react";
import { Link } from "react-router-dom";

const items = [
  { text: "New: Acceptance List – 3 is now available", href: "#notices" },
  { text: "Check the notices below for the acceptance lists", href: "#notices" },
  {
    text: "Download the PPT format for presentations",
    href: "/template/AMRIT-2026.pptx",
    download: "AMRIT-2026.pptx",
  },
  { text: "Registration closes Dec 18, 2026", to: "/registration" },
  {
    text: "Conference: Dec 23–24, 2026 (Assam University, Silchar)",
    to: "/registration",
  },
];

export default function Marquee() {
  return (
    <div className="relative w-full bg-blue-600 text-white h-10 overflow-hidden">
      {/* Scroll container */}
      <div className="marquee flex items-center h-full whitespace-nowrap">
        <MarqueeRow items={items} />
        <MarqueeRow items={items} />
      </div>
    </div>
  );
}

function MarqueeRow({ items }) {
  return (
    <ul className="flex items-center gap-12 px-6 shrink-0 min-w-max">
      {items.map((item) => (
        <li key={item.text} className="font-semibold">
          {item.href ? (
            <a
              href={item.href}
              download={item.download}
              className="hover:underline"
            >
              {item.text}
            </a>
          ) : (
            <Link to={item.to} className="hover:underline">
              {item.text}
            </Link>
          )}
        </li>
      ))}
    </ul>
  );
}
