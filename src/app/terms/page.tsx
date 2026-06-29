import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "SceneSKU terms of service.",
};

export default function TermsPage() {
  return (
    <main className="pt-8 pb-12">
      <div className="mx-auto max-w-280 px-4.5">
        <div className="max-w-2xl prose">
          <h1>Terms of Service</h1>
          <p className="text-muted text-sm">Last updated: June 2025</p>

          <h2>Demo store</h2>
          <p>
            This is a demonstration store for SceneSKU scene packs. No real purchases are processed and no money is charged. Product data is served live from the SceneSKU API.
          </p>

          <h2>License</h2>
          <p>
            Scene pack images displayed in this demo are owned by SceneSKU and are used here for demonstration purposes. In the full store, each pack purchase grants a commercial license to use the images in your own products, ads, and marketing materials.
          </p>

          <h2>Prohibited use</h2>
          <p>
            You may not scrape, reproduce, or redistribute scene pack images from this demo without a valid license from SceneSKU.
          </p>

          <h2>Changes</h2>
          <p>
            We reserve the right to update these terms at any time. Continued use of the site constitutes acceptance of the updated terms.
          </p>

          <h2>Contact</h2>
          <p>
            Questions about these terms? Contact us at{" "}
            <a href="mailto:hello@scenesku.com">hello@scenesku.com</a>.
          </p>
        </div>
      </div>
    </main>
  );
}
