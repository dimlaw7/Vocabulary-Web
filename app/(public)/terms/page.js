import LegalPage from "@/app/components/public/LegalPage";
import { site } from "@/lib/site";

export const metadata = {
  title: "Terms of Use",
  description: `The terms for using ${site.name}.`,
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Use" updated={site.updated}>
      <p>
        By using {site.name} at {site.url}, operated by {site.owner}, you agree
        to these terms. If you do not agree, please do not use the service.
      </p>

      <h2>The service</h2>
      <p>
        {site.name} is a free vocabulary-learning tool. We may change, suspend
        or discontinue any part of it at any time.
      </p>

      <h2>Your content</h2>
      <p>
        Words, definitions and sentences you enter belong to you and are stored
        on your device. You are responsible for what you enter, and for keeping
        a copy of anything important, because clearing your browser data removes
        it. Please do not enter unlawful or infringing content.
      </p>

      <h2>Acceptable use</h2>
      <ul>
        <li>
          Do not attempt to disrupt or gain unauthorized access to the service.
        </li>
        <li>
          Do not copy our guides or other original content for republication
          without permission.
        </li>
        <li>Do not use automated tools to place load on the site.</li>
      </ul>

      <h2>Our content</h2>
      <p>
        The site&apos;s design, guides and software are owned by {site.owner} or
        its licensors and are protected by copyright.
      </p>

      <h2>No warranty</h2>
      <p>
        The service is provided &ldquo;as is&rdquo; without warranties of any
        kind. We do not guarantee that it will be uninterrupted, error-free, or
        that it will produce specific learning results.
      </p>

      <h2>Limitation of liability</h2>
      <p>
        To the extent permitted by law, we are not liable for any indirect or
        consequential loss, including loss of data stored in your browser.
      </p>

      <h2>Governing law</h2>
      <p>These terms are governed by the laws of {site.country}.</p>

      <h2>Contact</h2>
      <p>
        Questions about these terms:{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
    </LegalPage>
  );
}
