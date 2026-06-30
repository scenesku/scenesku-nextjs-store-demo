import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Developer Documentation — SceneSKU",
  description:
    "Learn how to integrate SceneSKU's e-commerce scene pack API into your Next.js app. Realistic product mock data, structured JSON/CSV, and AI-generated images for developer demos.",
};

const fetchExample = `// app/products/page.tsx — Next.js 15 Server Component
import type { ScenePacksResponse } from "@/lib/types";

export const revalidate = 3600; // ISR: revalidate hourly

export default async function ProductsPage() {
  const res = await fetch(
    "https://api.scenesku.com/v1/scene-packs?category=electronics&per_page=12",
    {
      headers: {
        Authorization: \`Bearer \${process.env.SCENESKU_API_KEY}\`,
        "Content-Type": "application/json",
      },
      next: { revalidate: 3600 },
    }
  );

  if (!res.ok) throw new Error("SceneSKU API error: " + res.status);

  const { data }: ScenePacksResponse = await res.json();

  return (
    <div className="grid grid-cols-4 gap-4">
      {data.map((pack) => (
        <article key={pack.id}>
          <img
            src={pack.images[0]?.image_url}
            alt={\`\${pack.product_data.product_title} — SceneSKU mock image\`}
          />
          <h2>{pack.product_data.product_title}</h2>
          <p>{pack.product_data.price}</p>
        </article>
      ))}
    </div>
  );
}`;

const staticParamsExample = `// app/products/[id]/page.tsx — SSG with generateStaticParams
export async function generateStaticParams() {
  const res = await fetch("https://api.scenesku.com/v1/scene-packs?per_page=100", {
    headers: { Authorization: \`Bearer \${process.env.SCENESKU_API_KEY}\` },
  });
  const { data } = await res.json();
  return data.map((pack: { id: string }) => ({ id: pack.id }));
}

export default async function ProductPage({ params }: { params: { id: string } }) {
  const res = await fetch(\`https://api.scenesku.com/v1/scene-packs/\${params.id}\`, {
    headers: { Authorization: \`Bearer \${process.env.SCENESKU_API_KEY}\` },
  });
  const pack = await res.json();
  // ...render product detail
}`;

const envExample = `# .env.local
SCENESKU_API_KEY=your_api_key_here`;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "TechArticle",
  headline: "SceneSKU API Developer Documentation",
  description:
    "Complete guide to integrating SceneSKU's e-commerce scene pack API with Next.js App Router for realistic product mock data.",
  author: { "@type": "Organization", name: "SceneSKU", url: "https://scenesku.com" },
  publisher: { "@type": "Organization", name: "SceneSKU", url: "https://scenesku.com" },
};

export default function DeveloperPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main className="mx-auto max-w-3xl px-4.5 py-12">
        {/* Breadcrumb */}
        <nav className="text-sm text-muted mb-8 flex items-center gap-2">
          <Link href="/" className="hover:text-text-primary transition-colors">Home</Link>
          <span>/</span>
          <span className="text-text-primary">Developer Docs</span>
        </nav>

        {/* Hero */}
        <div className="mb-10">
          <div className="inline-flex items-center gap-2 text-xs font-mono px-3 py-1 rounded-full mb-4" style={{ background: "rgba(0,122,255,0.08)", border: "1px solid rgba(0,122,255,0.2)", color: "var(--accent)" }}>
            ⚡ SceneSKU API · v1
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-text-primary mb-3">
            Developer Documentation
          </h1>
          <p className="text-muted text-base leading-relaxed">
            Stop building demos with <code className="text-accent bg-accent/8 px-1 rounded text-sm">&quot;Product 1&quot;</code> and Lorem Ipsum.{" "}
            <a href="https://scenesku.com" target="_blank" rel="noopener noreferrer" className="text-accent font-semibold hover:underline">
              SceneSKU
            </a>{" "}
            provides AI-generated, category-specific scene packs — realistic product titles, descriptions, pricing, tags, and{" "}
            professional lifestyle images — ready for your Next.js project in minutes.
          </p>
        </div>

        {/* Quick links */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-10">
          {[
            { label: "Get API Key", href: "https://scenesku.com", desc: "Sign up for free" },
            { label: "Browse Packs", href: "/", desc: "See live demo" },
            { label: "API Docs", href: "https://scenesku.com/docs", desc: "Full API reference" },
            { label: "View on GitHub", href: "https://github.com/scenesku/scenesku-nextjs-store-demo", desc: "This demo's source" },
          ].map((l) => (
            <a
              key={l.href}
              href={l.href}
              target={l.href.startsWith("http") ? "_blank" : undefined}
              rel={l.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="card p-4 hover:border-accent/40 transition-colors group"
            >
              <div className="font-semibold text-sm text-text-primary group-hover:text-accent transition-colors">{l.label} →</div>
              <div className="text-xs text-muted mt-0.5">{l.desc}</div>
            </a>
          ))}
        </div>

        <hr className="border-line my-8" />

        {/* Why section */}
        <section className="mb-10">
          <h2 className="text-xl font-bold text-text-primary mb-3">Why SceneSKU?</h2>
          <p className="text-muted leading-relaxed mb-4">
            Every e-commerce developer faces the same friction: client demos look unprofessional with placeholder data, and sourcing real product content is time-consuming, legally ambiguous, and category-inconsistent.
          </p>
          <ul className="space-y-2 text-muted text-sm">
            {[
              "8 professionally art-directed lifestyle images per pack, AI-generated with commercial license",
              "Structured product data: titles, descriptions, pricing, tags, bullet points, options",
              "Category-specific packs: Women's Fashion, Men's Fashion, Beauty & Skincare, Home & Living, Pet Supplies, and more",
              "JSON and CSV export — drop directly into your database seed scripts",
              "Optimized for SEO: schema-ready product data with realistic copy",
              "REST API compatible with any framework: Next.js, Nuxt, Remix, SvelteKit",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="text-accent mt-0.5">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <hr className="border-line my-8" />

        {/* Setup */}
        <section className="mb-10">
          <h2 className="text-xl font-bold text-text-primary mb-1">Quick Start</h2>
          <p className="text-muted text-sm mb-5">
            Get your API key from{" "}
            <a href="https://scenesku.com" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline font-medium">
              scenesku.com
            </a>
            {" "}and add it to your environment.
          </p>

          <h3 className="text-sm font-semibold text-text-primary mb-2 font-mono">.env.local</h3>
          <pre className="card p-4 text-sm font-mono overflow-x-auto mb-6 text-accent">
            <code>{envExample}</code>
          </pre>

          <h3 className="text-sm font-semibold text-text-primary mb-2">Fetch products in a Server Component</h3>
          <pre className="card p-4 text-xs font-mono overflow-x-auto mb-6 leading-relaxed text-text-primary">
            <code>{fetchExample}</code>
          </pre>

          <h3 className="text-sm font-semibold text-text-primary mb-2">Static generation with <code className="text-accent">generateStaticParams</code></h3>
          <pre className="card p-4 text-xs font-mono overflow-x-auto leading-relaxed text-text-primary">
            <code>{staticParamsExample}</code>
          </pre>
        </section>

        <hr className="border-line my-8" />

        {/* API Reference */}
        <section className="mb-10">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-text-primary">API Reference</h2>
            <a href="https://scenesku.com/docs" target="_blank" rel="noopener noreferrer" className="text-sm text-accent hover:underline font-medium">
              Full docs ↗
            </a>
          </div>

          <div className="space-y-4">
            {[
              {
                method: "GET",
                endpoint: "/v1/scene-packs",
                desc: "List scene packs. Supports ?category=<slug>, ?page=<n>, ?per_page=<n>.",
              },
              {
                method: "GET",
                endpoint: "/v1/scene-packs/:id",
                desc: "Fetch a single pack with full image set and product data.",
              },
              {
                method: "GET",
                endpoint: "/v1/categories",
                desc: "List all available category slugs.",
              },
            ].map((r) => (
              <div key={r.endpoint} className="card p-4 flex gap-4 items-start">
                <span className="shrink-0 text-xs font-mono font-bold px-2 py-0.5 rounded" style={{ background: "rgba(0,122,255,0.1)", color: "var(--accent)" }}>
                  {r.method}
                </span>
                <div>
                  <code className="text-sm font-mono text-text-primary">{r.endpoint}</code>
                  <p className="text-xs text-muted mt-1">{r.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <hr className="border-line my-8" />

        {/* CTA */}
        <section className="card p-8 text-center">
          <h2 className="text-xl font-bold text-text-primary mb-2">Ready to build?</h2>
          <p className="text-muted text-sm mb-6 max-w-md mx-auto">
            Create a free account on SceneSKU and get your first scene pack in under 2 minutes. No credit card required.
          </p>
          <a
            href="https://scenesku.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-sm transition-all"
            style={{ background: "linear-gradient(135deg, var(--accent), var(--accent2))", color: "#fff" }}
          >
            Get Started on SceneSKU ↗
          </a>
        </section>
      </main>
    </>
  );
}
