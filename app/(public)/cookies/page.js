import LegalPage from "@/app/components/public/LegalPage";
import { site } from "@/lib/site";

export const metadata = {
  title: "Cookie Policy",
  description: `How ${site.name} uses cookies and browser storage.`,
  alternates: { canonical: "/cookies" },
};

export default function CookiesPage() {
  return (
    <LegalPage title="Cookie Policy" updated={site.updated}>
      <p>
        This page explains the cookies and similar technologies used on{" "}
        {site.url}.
      </p>

      <h2>Essential browser storage</h2>
      <p>
        The app stores your words, review history and settings in your
        browser&apos;s IndexedDB so that it works. This storage is necessary for
        the app to function and stays on your device.
      </p>

      <h2>Advertising cookies</h2>
      <p>
        On our public content pages, Google and its partners may place cookies
        or use similar identifiers to show and measure ads, and, where you
        agree, to personalize them. Advertising is not shown inside the study
        app.
      </p>

      <h2>Your choices</h2>
      <ul>
        <li>
          Use the consent message shown to visitors in the EEA, UK and
          Switzerland, and reopen it through the privacy settings link, to
          change your choice at any time.
        </li>
        <li>
          Manage personalized ads at{" "}
          <a href="https://adssettings.google.com">Google Ads Settings</a>.
        </li>
        <li>
          Block or delete cookies in your browser settings. Note that clearing
          all site data also removes your saved words.
        </li>
      </ul>

      <p>
        More detail is in our <a href="/privacy">Privacy Policy</a>.
      </p>
    </LegalPage>
  );
}
