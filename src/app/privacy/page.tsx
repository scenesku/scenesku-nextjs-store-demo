import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "SceneSKU privacy policy.",
};

export default function PrivacyPage() {
  return (
    <main className="pt-8 pb-12">
      <div className="mx-auto max-w-280 px-4.5">
        <div className="max-w-2xl prose">
          <h1>Privacy Policy</h1>
          <p className="text-muted text-sm">Last updated: June 2025</p>

          <h2>Overview</h2>
          <p>
            SceneSKU (&quot;we&quot;, &quot;us&quot;) is committed to protecting your privacy. This policy explains what data we collect and how we use it.
          </p>

          <h2>Data we collect</h2>
          <p>
            This is a demo store. We do not process real payments or store payment information. If you submit your email via the checkout flow, it is used solely to notify you when the store goes live.
          </p>

          <h2>Analytics</h2>
          <p>
            With your consent, we use Google Analytics 4 to understand how visitors interact with the store. Analytics are disabled by default and only activated after you accept cookies.
          </p>

          <h2>Cookies</h2>
          <p>
            We use localStorage for cart state and theme preference. No tracking cookies are set without your explicit consent.
          </p>

          <h2>Contact</h2>
          <p>
            For privacy inquiries, contact us at{" "}
            <a href="mailto:hello@scenesku.com">hello@scenesku.com</a>.
          </p>
        </div>
      </div>
    </main>
  );
}
