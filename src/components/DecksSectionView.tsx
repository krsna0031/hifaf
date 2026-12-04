"use client";

import React, { useState } from "react";
import {
  BookOpen,
  Download,
  ExternalLink,
  FileText,
  Layers,
  X,
} from "lucide-react";
import { DeckDocument, FESTIVAL_DECKS } from "@/data/festival-data";
import { SectionBanner } from "./HifafBrand";

export function DecksSectionView() {
  const [previewDeck, setPreviewDeck] = useState<DeckDocument | null>(null);

  return (
    <div className="space-y-5">
      <SectionBanner
        eyebrow="4 Official Competition & Festival Decks"
        title="HiFAF Deck PDFs"
        subtitle="Explore the 4 vertical decks shaping HiFAF 2026 in Manali. Open natively on iPhone Safari, preview inline, or download."
        tone="pine"
      />

      <div className="grid gap-4 md:grid-cols-2">
        {FESTIVAL_DECKS.map((deck, idx) => (
          <article
            key={deck.id}
            className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#D8CCB4] bg-[#FCF9F2] shadow-xs transition hover:shadow-md"
          >
            {/* Artistic Deck Cover Header */}
            <div>
              <div
                style={{
                  backgroundColor: deck.accentBg,
                  borderBottomColor: deck.accentBorder,
                }}
                className="relative border-b px-5 py-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    style={{
                      backgroundColor: deck.badgeColor,
                    }}
                    className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-white"
                  >
                    <Layers className="h-3 w-3" />
                    Deck {idx + 1} · {deck.vertical}
                  </span>
                  <span
                    style={{ color: deck.accentText }}
                    className="font-mono text-xs font-bold"
                  >
                    {deck.pages} Slides · PDF
                  </span>
                </div>

                <h3
                  style={{ color: deck.accentText }}
                  className="mt-3 font-serif text-3xl font-bold italic leading-tight"
                >
                  {deck.title}
                </h3>
                <p
                  style={{ color: deck.accentText }}
                  className="mt-1 text-xs font-semibold opacity-85 sm:text-sm"
                >
                  {deck.subtitle}
                </p>
              </div>

              {/* Metrics Row */}
              <div className="grid grid-cols-3 divide-x divide-[#EAE1CE] border-b border-[#EAE1CE] bg-[#F6F1E6]/70">
                {deck.metrics.map((m) => (
                  <div key={m.label} className="px-3 py-2.5 text-center">
                    <p className="font-mono text-sm font-extrabold text-[#13352D]">
                      {m.value}
                    </p>
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-[#52635C]">
                      {m.label}
                    </p>
                  </div>
                ))}
              </div>

              {/* Deck Highlights */}
              <div className="space-y-2.5 p-4 sm:p-5">
                <p className="text-xs leading-relaxed text-[#142621] sm:text-sm">
                  {deck.tagline}
                </p>
                <ul className="space-y-1.5 text-xs leading-relaxed text-[#52635C]">
                  {deck.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span
                        style={{ backgroundColor: deck.badgeColor }}
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                      />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Safari-friendly Actions */}
            <div className="flex flex-wrap items-center gap-2 border-t border-[#EAE1CE] bg-[#F6F1E6]/80 px-4 py-3 sm:px-5">
              <a
                href={deck.filePath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#13352D] px-3.5 py-2 text-xs font-bold text-[#FCF9F2] transition hover:bg-[#0C231E]"
              >
                <ExternalLink className="h-3.5 w-3.5 text-[#EFE29E]" />
                Open PDF
              </a>

              <button
                type="button"
                onClick={() => setPreviewDeck(deck)}
                className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#D8CCB4] bg-white px-3.5 py-2 text-xs font-bold text-[#13352D] transition hover:bg-[#EAE1CE]"
              >
                <BookOpen className="h-3.5 w-3.5 text-[#C84534]" />
                Preview
              </button>

              <a
                href={deck.filePath}
                download={`${deck.id}.pdf`}
                className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#D8CCB4] bg-white px-3 py-2 text-xs font-bold text-[#13352D] transition hover:bg-[#EAE1CE]"
                aria-label={`Download ${deck.title} PDF`}
              >
                <Download className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Save</span>
              </a>
            </div>
          </article>
        ))}
      </div>

      {/* Inline PDF Preview Modal (with explicit iPhone Safari native fallback) */}
      {previewDeck && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-3 backdrop-blur-xs sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`${previewDeck.title} PDF Preview`}
        >
          <div className="flex h-[88dvh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#D8CCB4] bg-[#FCF9F2] shadow-2xl">
            <div className="flex items-center justify-between gap-3 border-b border-[#D8CCB4] bg-[#13352D] px-4 py-3 text-[#FCF9F2]">
              <div className="flex items-center gap-2 min-w-0">
                <FileText className="h-4 w-4 shrink-0 text-[#EFE29E]" />
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold">
                    {previewDeck.title}
                  </p>
                  <p className="truncate text-[11px] text-[#DCE4D3]">
                    {previewDeck.vertical} · {previewDeck.pages} slides
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={previewDeck.filePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full bg-[#C84534] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#A63526]"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Full Screen
                </a>
                <button
                  type="button"
                  onClick={() => setPreviewDeck(null)}
                  aria-label="Close PDF preview"
                  className="rounded-full bg-white/10 p-1.5 text-white hover:bg-white/20"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* iPhone Safari tip banner */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EAE1CE] bg-[#FBF0D1] px-4 py-2 text-xs text-[#5C4508]">
              <span>
                On iPhone Safari? Tap <strong>Full Screen</strong> above to
                scroll &amp; pinch-zoom all {previewDeck.pages} slides smoothly.
              </span>
              <a
                href={previewDeck.filePath}
                download={`${previewDeck.id}.pdf`}
                className="font-bold underline"
              >
                Download PDF
              </a>
            </div>

            <div className="relative flex-1 bg-[#EAE1CE]">
              <iframe
                src={`${previewDeck.filePath}#view=FitH`}
                title={`${previewDeck.title} PDF`}
                className="h-full w-full border-0"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
