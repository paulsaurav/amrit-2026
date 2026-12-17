import React, { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";

/** Helper: Contentful fetch + asset resolution */
/* Contentful-backed notices, kept for reference until the 2026 notices are published.
async function fetchNotices() {
  const space = "j7dpw7o71s1p";
  const token = "w3ny8pL3PkOOaOI8jfxtNActyRNudriMrst88fRsCr8";
  const env = "master";
  const ctype = "notice";

  const url = `https://cdn.contentful.com/spaces/${space}/environments/${env}/entries?content_type=${ctype}&include=2&order=-sys.createdAt`;

  const res = await fetch(url, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) throw new Error(`Contentful error: ${res.status}`);
  const data = await res.json();

  // Build assets map
  const assets = new Map();
  (data.includes?.Asset || []).forEach((a) => assets.set(a.sys.id, a));

  // Normalize entries
  const notices = (data.items || []).map((item) => {
    const fRef = item.fields?.file?.sys?.id || item.fields?.file?.sys?.id;
    const asset =
      fRef && (data.includes?.Asset || []).find((a) => a.sys.id === fRef);

    // Some people store media directly in a field called 'asset' or 'file'
    const assetId =
      item.fields?.asset?.sys?.id ||
      item.fields?.file?.sys?.id ||
      item.fields?.document?.sys?.id;
    const resolved = asset || (assetId ? assets.get(assetId) : null);

    let url = resolved?.fields?.file?.url;
    if (url && url.startsWith("//")) url = "https:" + url;
    const contentType = resolved?.fields?.file?.contentType || "";
    const filename = resolved?.fields?.file?.fileName || "notice";

    return {
      id: item.sys.id,
      title: item.fields?.title || "Untitled Notice",
      subtitle: item.fields?.subtitle || "Click to view",
      url,
      contentType,
      filename,
    };
  });

  return notices;
}
*/

/** Notices published with the site (files live in /public/notices). Newest first. */
const NOTICES = [
  {
    id: "acceptance-list-2",
    title: "Acceptance List – 2",
    subtitle: "List of accepted papers for AMRIT-2026",
    date: "17 Dec 2026",
    url: "/notices/AMRIT2026-Acceptance-List-2.pdf",
    filename: "AMRIT2026-Acceptance-List-2.pdf",
    isNew: true,
  },
  {
    id: "acceptance-list-1",
    title: "Acceptance List – 1",
    subtitle: "List of accepted papers for AMRIT-2026",
    date: "13 Dec 2026",
    url: "/notices/AMRIT2026-Acceptance-List-1.pdf",
    filename: "AMRIT2026-Acceptance-List-1.pdf",
    isNew: false,
  },
];

const DownloadIcon = ({ className = "h-4 w-4" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <path d="m7 10 5 5 5-5" />
    <path d="M12 15V3" />
  </svg>
);

const ExternalIcon = ({ className = "h-4 w-4" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 3h6v6" />
    <path d="M10 14 21 3" />
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
  </svg>
);

const PdfBadge = ({ className = "" }) => (
  <span className={`flex shrink-0 items-center justify-center rounded-lg bg-red-50 text-red-600 ring-1 ring-red-100 ${className}`}>
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6" />
      <path d="M8 13h8M8 17h5" />
    </svg>
  </span>
);

/** PDF preview. Browsers without a built-in PDF viewer (e.g. Chrome on Android) get open/download options instead. */
function PdfPreview({ notice }) {
  const canEmbed =
    typeof navigator === "undefined" || navigator.pdfViewerEnabled !== false;

  if (!canEmbed) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-4 p-8 text-center">
        <PdfBadge className="h-14 w-14" />
        <div>
          <p className="font-semibold text-gray-900">{notice.filename}</p>
          <p className="mt-1 text-sm text-gray-500">
            Your browser can't preview PDFs here. Open or download the file to view it.
          </p>
        </div>
        <a
          href={notice.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg bg-[#1d4ed8] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1e40af]"
        >
          <ExternalIcon /> Open PDF
        </a>
      </div>
    );
  }

  return (
    <iframe
      title={notice.title}
      src={`${notice.url}#view=FitH`}
      className="h-full w-full bg-white"
    />
  );
}

function NoticeModal({ notice, onClose }) {
  // Close on Escape and lock background scroll while open
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return createPortal(
    <div
      className="fixed inset-0 z-[1000] flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="notice-modal-title"
    >
      {/* Backdrop */}
      <div
        className="animate-notice-fade absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Panel */}
      <div className="animate-notice-pop relative flex h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-black/10">
        {/* Header */}
        <div className="flex items-start gap-4 bg-gradient-to-r from-[#1d4ed8] to-[#4f46e5] px-5 py-4 text-white sm:px-6">
          <span className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/15 ring-1 ring-white/25 sm:flex">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <path d="M14 2v6h6" />
              <path d="M8 13h8M8 17h5" />
            </svg>
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold uppercase tracking-widest text-white/70">
              AMRIT-2026 · Notice
            </p>
            <h3 id="notice-modal-title" className="mt-0.5 text-lg font-bold leading-snug sm:text-xl">
              {notice.title}
            </h3>
            <p className="mt-1 text-sm text-white/80">
              {notice.subtitle} · Published {notice.date}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/25"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Preview */}
        <div className="min-h-0 flex-1 bg-slate-100">
          <PdfPreview notice={notice} />
        </div>

        {/* Footer */}
        <div className="flex flex-col-reverse gap-2 border-t border-gray-200 bg-white px-5 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p className="truncate text-xs text-gray-500">{notice.filename}</p>
          <div className="flex gap-2">
            <a
              href={notice.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 sm:flex-none"
            >
              <ExternalIcon /> Open in new tab
            </a>
            <a
              href={notice.url}
              download={notice.filename}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#1d4ed8] px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1e40af] sm:flex-none"
            >
              <DownloadIcon /> Download
            </a>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}

export default function NoticesPanel() {
  const [active, setActive] = useState(null);
  const close = useCallback(() => setActive(null), []);

  return (
    <div className="w-full">
      <h2 className="text-2xl font-bold mt-2 text-gray-900">NOTICES</h2>

      {/* Card */}
      <div className="rounded-2xl bg-white shadow-lg ring-1 ring-black/5 overflow-hidden">
        {/* Blue header bar */}
        <div className="bg-[#1d4ed8] text-white px-5 py-3 font-semibold">
          Latest Announcements
        </div>

        {/* Body */}
        <ul className="divide-y divide-black/5 p-2">
          {NOTICES.map((n) => (
            <li key={n.id}>
              <button
                type="button"
                onClick={() => setActive(n)}
                className="group flex w-full cursor-pointer items-start gap-3 rounded-xl px-3 py-3 text-left transition hover:bg-blue-50"
              >
                <PdfBadge className="h-10 w-10" />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-semibold text-gray-900 group-hover:text-[#1d4ed8]">
                      {n.title}
                    </span>
                    {n.isNew && (
                      <span className="rounded-full bg-red-500 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white animate-pulse">
                        New
                      </span>
                    )}
                  </div>
                  <div className="mt-0.5 text-sm text-gray-600">{n.subtitle}</div>
                  <div className="mt-1 text-xs text-gray-400">
                    {n.date} · PDF · Click to view
                  </div>
                </div>
                <span className="mt-2 text-gray-400 transition group-hover:translate-x-0.5 group-hover:text-[#1d4ed8]">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m9 18 6-6-6-6" /></svg>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {active && <NoticeModal notice={active} onClose={close} />}
    </div>
  );
}
