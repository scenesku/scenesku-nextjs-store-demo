import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "Learn about SceneSKU — AI-generated ecommerce scene packs with images and product data, delivered together.",
};

export default function AboutPage() {
  return (
    <main className="pt-8 pb-12">
      <div className="mx-auto max-w-280 px-4.5">
        <div className="max-w-2xl">
          <span className="pill mb-4 inline-flex">
            <span className="pill-dot" />
            About SceneSKU
          </span>

          <h1 className="text-3xl font-extrabold text-text-primary tracking-tight mb-4">
            AI-generated ecommerce Scene Packs. Images and product data, delivered together.
          </h1>

          <div className="space-y-4 text-muted leading-relaxed">
            <p>
              SceneSKU is an AI-powered platform that generates ecommerce mock products — combining realistic product imagery with structured catalog data including titles, descriptions, variants, categories, and tags.
            </p>
            <p>
              Whether you&apos;re building a storefront prototype, populating a demo environment, or testing an ecommerce workflow, SceneSKU eliminates the manual work. Browse 120+ ready-made Scene Packs across categories like apparel, footwear, beauty, and pet supplies — or generate your own private pack by describing a product.
            </p>
            <p>
              Every pack ships with consistent imagery across multiple angles and structured product data ready for your store or testing pipeline. No more fragmented stock photos or hand-crafted mock data.
            </p>

            <div className="card p-6 mt-6">
              <h2 className="text-lg font-bold text-text-primary mb-3">Who it&apos;s for</h2>
              <ul className="space-y-2 text-sm">
                {[
                  "SaaS demo builders and template designers",
                  "Store developers and agencies",
                  "QA teams conducting ecommerce testing",
                  "Anyone building product catalogs, UI kits, or storefront prototypes",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <p className="text-sm mt-4">
              Learn more or get started at{" "}
              <a href="https://scenesku.com" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
                scenesku.com
              </a>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
