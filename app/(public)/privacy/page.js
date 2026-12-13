import LegalPage from "@/app/components/public/LegalPage";
import { site } from "@/lib/site";

export const metadata = {
  title: "Privacy Policy",
  description: `How ${site.name} handles your data, cookies and advertising.`,
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated={site.updated}>
      <p>
        This policy explains what {site.name} (&ldquo;we&rdquo;,
        &ldquo;us&rdquo;), operated by {site.owner}, does with information when
        you use {site.url}. You can contact us at{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>

      <h2>Information we do not collect</h2>
      <p>
        You do not need an account. The words, definitions, sentences, review
        history and settings you enter into the app are stored in your own
        browser (using IndexedDB). They stay on your device and are not sent to
        our servers. Clearing your browser&apos;s site data for this site will
        remove them.
      </p>

      <h2>Information collected automatically</h2>
      <p>
        Like most websites, our hosting provider may keep standard server logs,
        such as IP address, browser type, pages requested and timestamps, for
        security and to keep the service running.
      </p>

      <h2>Cookies and advertising</h2>
      <p>
        Our public pages (such as the guides) may display advertising served by
        Google AdSense. Third-party vendors, including Google, use cookies and
        similar technologies to serve ads based on a user&apos;s previous visits
        to this and other websites. Google&apos;s use of advertising cookies
        enables it and its partners to serve ads to you based on your visit to
        our site and/or other sites on the internet.
      </p>
      <ul>
        <li>
          You can opt out of personalized advertising in{" "}
          <a href="https://adssettings.google.com">Google Ads Settings</a>, or
          visit <a href="https://www.aboutads.info">aboutads.info</a>.
        </li>
        <li>
          You can learn how Google uses data from sites that use its services at{" "}
          <a href="https://policies.google.com/technologies/partner-sites">
            policies.google.com/technologies/partner-sites
          </a>
          .
        </li>
        <li>
          If you are in the European Economic Area, the United Kingdom or
          Switzerland, we ask for your consent before using cookies or similar
          technologies for advertising, and you can change your choice at any
          time through the privacy settings link provided with that message.
        </li>
      </ul>
      <p>
        The app screens themselves (dashboard, study, progress, settings) do not
        show advertising.
      </p>

      <h2>Children</h2>
      <p>
        {site.name} is not directed at children under 13, and we do not
        knowingly collect personal information from them.
      </p>

      <h2>Your rights</h2>
      <p>
        Depending on where you live, including under the Nigeria Data Protection
        Act 2023 and, where applicable, the GDPR, you may have rights to access,
        correct or delete personal data we hold, and to object to certain
        processing. Because we do not hold your vocabulary data, most of it is
        under your direct control in your browser. For any other request,
        contact <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>

      <h2>Third-party links</h2>
      <p>
        Our pages may link to other websites. We are not responsible for their
        privacy practices.
      </p>

      <h2>Changes to this policy</h2>
      <p>
        We may update this policy and will change the date above when we do.
      </p>
    </LegalPage>
  );
}
