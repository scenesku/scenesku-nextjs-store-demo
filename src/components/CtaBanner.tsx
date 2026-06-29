import { Layers } from "lucide-react";

export function CtaBanner() {
  return (
    <section className="py-4.5">
      <div className="mx-auto max-w-280 px-4.5">
        <div className="card overflow-hidden">
          <div className="card-inner flex flex-col sm:flex-row items-center justify-between gap-6 p-6 sm:p-8">
            <div className="flex items-start gap-4">
              <div
                className="flex items-center justify-center w-12 h-12 rounded-2xl shrink-0"
                style={{ background: "color-mix(in srgb, var(--accent2) 12%, transparent)", color: "var(--accent2)" }}
              >
                <Layers size={24} strokeWidth={1.5} />
              </div>
              <div>
                <h2 className="text-lg font-bold text-text-primary m-0">
                  Looking for more scene packs?
                </h2>
                <p className="text-muted text-sm mt-1 leading-relaxed max-w-[50ch]">
                  Browse the full SceneSKU library for thousands of product scene packs across every category.
                </p>
              </div>
            </div>
            <a
              href="https://scenesku.com"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary shrink-0 whitespace-nowrap"
            >
              Visit SceneSKU →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
