import type { Metadata } from "next";

export const metadata: Metadata = { title: "Enquiry privacy", description: "How Aubit handles information submitted through the enquiry form.", alternates: { canonical: "/privacy" } };

export default function PrivacyPage() {
  return (
    <main id="main-content" aria-labelledby="privacy-title">
      <header className="hero audit-hero">
        <div className="wrap privacy-content privacy-hero">
          <h1 id="privacy-title">Enquiry <em>privacy</em></h1>
        </div>
      </header>
      <section className="light-section">
        <div className="wrap privacy-content">
          <p>When you send an enquiry, we collect the name, email address, company and project details you provide. We use them to respond, clarify the scope and keep a record of the conversation.</p>
          <p>The form stores enquiries with the website’s hosting service and sends the details to our enquiry inbox. Please only include information needed to describe the project. You can arrange account access or share any exports separately if you choose to work with us.</p>
          <p>To ask about your enquiry details or request a correction or deletion, use the enquiry form and select “Something else”.</p>
          <a className="button button-ink" href="/contact">Contact us</a>
        </div>
      </section>
    </main>
  );
}
