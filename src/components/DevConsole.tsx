"use client";

import { useState } from "react";
import type { ScenePackUIItem } from "@/lib/types";

interface DevConsoleProps {
  packs: ScenePackUIItem[];
  categoryLabel: string;
}

export function DevConsole({ packs, categoryLabel }: DevConsoleProps) {
  const [open, setOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  const sampleJson = JSON.stringify(
    packs.slice(0, 2).map((p) => ({
      id: p.id,
      title: p.title,
      subtitle: p.subtitle,
      price: p.price,
      tags: p.tags,
      imageUrl: p.imageUrl,
      images: p.images,
      bulletPoints: p.bulletPoints,
      categoryIds: p.categoryIds,
    })),
    null,
    2,
  );

  return (
    <>
      {/* Floating widget */}
      <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-2">
        <div
          className={`transition-all duration-300 origin-bottom-right ${
            open
              ? "opacity-100 scale-100 pointer-events-auto"
              : "opacity-0 scale-95 pointer-events-none"
          }`}
        >
          <div
            className="w-72 rounded-2xl border text-xs font-mono"
            style={{
              background: "rgba(10,12,20,0.92)",
              borderColor: "rgba(102,211,255,0.18)",
              backdropFilter: "blur(20px)",
              boxShadow: "0 8px 32px rgba(0,0,0,0.5), 0 0 0 1px rgba(102,211,255,0.06)",
            }}
          >
            {/* Header bar */}
            <div
              className="flex items-center gap-1.5 px-3 py-2 border-b"
              style={{ borderColor: "rgba(102,211,255,0.12)" }}
            >
              <span className="w-2 h-2 rounded-full bg-red-500 opacity-70" />
              <span className="w-2 h-2 rounded-full bg-yellow-400 opacity-70" />
              <span className="w-2 h-2 rounded-full bg-green-400 opacity-70" />
              <span className="ml-2 text-[10px] tracking-widest uppercase" style={{ color: "rgba(102,211,255,0.5)" }}>
                SceneSKU DevTools
              </span>
            </div>

            <div className="px-3 py-3 space-y-2.5">
              {/* Data source */}
              <div>
                <span style={{ color: "rgba(102,211,255,0.45)" }}>data_source:</span>{" "}
                <a
                  href="https://scenesku.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold hover:underline"
                  style={{ color: "#66d3ff" }}
                >
                  SceneSKU AI Generator ↗
                </a>
              </div>

              {/* Current pack */}
              <div>
                <span style={{ color: "rgba(102,211,255,0.45)" }}>current_pack:</span>{" "}
                <span style={{ color: "#c8e6ff" }}>&quot;{categoryLabel}&quot;</span>
              </div>

              {/* Product count */}
              <div>
                <span style={{ color: "rgba(102,211,255,0.45)" }}>products_loaded:</span>{" "}
                <span style={{ color: "#8b7bff" }}>{packs.length}</span>
              </div>

              {/* View JSON button */}
              <button
                onClick={() => setModalOpen(true)}
                className="w-full mt-1 flex items-center justify-center gap-1.5 rounded-lg py-1.5 text-[11px] font-semibold tracking-wide transition-all"
                style={{
                  background: "rgba(102,211,255,0.1)",
                  border: "1px solid rgba(102,211,255,0.25)",
                  color: "#66d3ff",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.background = "rgba(102,211,255,0.18)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.background = "rgba(102,211,255,0.1)";
                }}
              >
                ⚡ View Raw JSON
              </button>

              {/* CTA */}
              <a
                href="https://scenesku.com"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-center text-[10px] py-1 rounded-lg font-semibold tracking-wide transition-all"
                style={{
                  background: "linear-gradient(135deg, #007aff22, #8b7bff22)",
                  border: "1px solid rgba(139,123,255,0.3)",
                  color: "#a89fff",
                }}
              >
                Get this data pack on SceneSKU →
              </a>
            </div>
          </div>
        </div>

        {/* Toggle button */}
        <button
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle developer console"
          className="w-10 h-10 rounded-full flex items-center justify-center text-base transition-all shadow-lg"
          style={{
            background: open
              ? "linear-gradient(135deg, #007aff, #8b7bff)"
              : "rgba(10,12,20,0.85)",
            border: "1px solid rgba(102,211,255,0.3)",
            color: open ? "#fff" : "#66d3ff",
            backdropFilter: "blur(12px)",
          }}
        >
          {open ? "×" : "</>"}
        </button>
      </div>

      {/* JSON Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center p-4"
          style={{ background: "rgba(0,0,0,0.75)", backdropFilter: "blur(6px)" }}
          onClick={() => setModalOpen(false)}
        >
          <div
            className="relative w-full max-w-2xl max-h-[80vh] rounded-2xl flex flex-col overflow-hidden"
            style={{
              background: "rgba(8,10,18,0.97)",
              border: "1px solid rgba(102,211,255,0.15)",
              boxShadow: "0 24px 80px rgba(0,0,0,0.7)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal header */}
            <div
              className="flex items-center justify-between px-5 py-3 border-b shrink-0"
              style={{ borderColor: "rgba(102,211,255,0.12)" }}
            >
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-semibold" style={{ color: "#66d3ff" }}>
                  SceneSKU Pack JSON
                </span>
                <span
                  className="text-[10px] px-2 py-0.5 rounded-full font-mono"
                  style={{ background: "rgba(102,211,255,0.1)", color: "rgba(102,211,255,0.7)" }}
                >
                  sample · {packs.length} products
                </span>
              </div>
              <button
                onClick={() => setModalOpen(false)}
                className="text-lg leading-none transition-opacity opacity-50 hover:opacity-100"
                style={{ color: "#66d3ff" }}
              >
                ×
              </button>
            </div>

            {/* Code block */}
            <pre
              className="flex-1 overflow-auto p-5 text-[11px] leading-relaxed font-mono"
              style={{ color: "#c8e6ff" }}
            >
              <code
                dangerouslySetInnerHTML={{
                  __html: sampleJson
                    .replace(/("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(?=\s*:))/g, '<span style="color:#66d3ff">$1</span>')
                    .replace(/("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*")/g, '<span style="color:#a8d8a8">$1</span>')
                    .replace(/\b(\d+\.?\d*)\b/g, '<span style="color:#f2c96a">$1</span>')
                    .replace(/\b(true|false|null)\b/g, '<span style="color:#ff9eb5">$1</span>'),
                }}
              />
            </pre>

            {/* CTA footer */}
            <div
              className="px-5 py-4 border-t flex items-center justify-between gap-3 shrink-0"
              style={{ borderColor: "rgba(102,211,255,0.12)", background: "rgba(102,211,255,0.04)" }}
            >
              <p className="text-[11px] font-mono" style={{ color: "rgba(200,230,255,0.55)" }}>
                Want this full data package?
              </p>
              <a
                href="https://scenesku.com"
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 text-[11px] font-semibold px-4 py-1.5 rounded-lg transition-all"
                style={{
                  background: "linear-gradient(135deg, #007aff, #8b7bff)",
                  color: "#fff",
                }}
              >
                Download JSON/CSV on SceneSKU ↗
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
