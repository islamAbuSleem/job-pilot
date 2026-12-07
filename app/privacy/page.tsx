import type { Metadata } from "next";
import { cookies } from "next/headers";
import { LegalPage } from "@/components/legal/LegalPage";
import { LegalSection } from "@/components/legal/LegalSection";

export const metadata: Metadata = {
  title: "Privacy Policy — JobPilot",
  description:
    "What the JobPilot portfolio demo collects, why it collects it, and where that data goes.",
};

export default async function PrivacyPage() {
  const cookieStore = await cookies();
  const isAuthed = Boolean(cookieStore.get("insforge_access_token")?.value);

  return (
    <LegalPage
      isAuthed={isAuthed}
      path="/privacy"
      title="Privacy Policy"
      lastUpdated="December 7, 2026"
    >
      <p>
        This notice explains what the JobPilot demo collects, why it collects
        it, and where that data goes. It is a plain-language placeholder for a
        portfolio project and is not legal advice.
      </p>

      <LegalSection title="The short version">
        <p>
          JobPilot collects the account and profile information you provide, the
          resume you upload, and basic usage data. It uses that information to
          run the demo. It does not sell personal data. Because this is a demo,
          stored data may be deleted at any time.
        </p>
      </LegalSection>

      <LegalSection title="What we collect">
        <ul className="list-disc pl-5 flex flex-col gap-1">
          <li>
            Account details from Google or GitHub sign-in, such as name, email
            address, avatar, and provider account ID.
          </li>
          <li>
            Profile details you enter, such as contact information, work
            history, education, skills, and job preferences.
          </li>
          <li>
            The resume PDF you upload and any profile data extracted from it.
          </li>
          <li>
            Job searches, saved jobs, match results, and company research
            generated for you.
          </li>
          <li>
            Usage events and page views collected through PostHog, plus basic
            technical logs.
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="How we use it">
        <ul className="list-disc pl-5 flex flex-col gap-1">
          <li>authenticate you and maintain your session;</li>
          <li>build and display your profile;</li>
          <li>search for jobs and score them against your profile;</li>
          <li>research companies and generate dossiers;</li>
          <li>generate a resume PDF from your profile;</li>
          <li>show your dashboard and recent activity;</li>
          <li>
            keep the demo secure, debug failures, and understand which features
            are used.
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="AI processing">
        <p>
          Profile text, resume content, job descriptions, and public company
          pages may be sent to OpenAI to produce extractions, match scores,
          company research, and generated resumes. AI output can be wrong. Do
          not upload sensitive information such as government IDs, financial
          records, or health data.
        </p>
      </LegalSection>

      <LegalSection title="Cookies and local storage">
        <p>
          JobPilot uses cookies to keep you signed in, including the InsForge
          access and refresh cookies, and PostHog for analytics. It does not use
          advertising cookies. Clearing cookies signs you out. PostHog may
          store an identifier in your browser.
        </p>
      </LegalSection>

      <LegalSection title="Third-party services">
        <p>
          Data may be processed by InsForge (database, authentication, and
          storage), Adzuna (job listings), OpenAI (AI processing), Browserbase
          and Stagehand (company research browsing), PostHog (analytics),
          Cloudflare (hosting), and Google or GitHub (sign-in). Each service has
          its own privacy policy.
        </p>
      </LegalSection>

      <LegalSection title="Retention and deletion">
        <p>
          Demo data is kept only while the demo is running. It may be cleared,
          reset, or deleted at any time without notice. You can edit or remove
          profile details in the app, and you can request deletion of your
          account and stored files by contacting the maintainer through the
          project repository.
        </p>
      </LegalSection>

      <LegalSection title="Security">
        <p>
          Reasonable technical measures are used to protect stored data, but no
          internet service is completely secure. Use the demo with that in mind
          and avoid uploading sensitive documents.
        </p>
      </LegalSection>

      <LegalSection title="Your choices">
        <p>
          You can update or clear profile fields in the app, sign out at any
          time, and request deletion of your data. You can also block or clear
          cookies in your browser, although some features will stop working.
        </p>
      </LegalSection>

      <LegalSection title="Children">
        <p>
          JobPilot is not intended for anyone under 16, and the demo does not
          knowingly collect data from children.
        </p>
      </LegalSection>

      <LegalSection title="Changes to this notice">
        <p>
          This notice may be updated as the demo changes. The date at the top of
          this page shows the latest revision.
        </p>
      </LegalSection>

      <LegalSection title="Contact">
        <p>
          For privacy questions or removal requests, contact the maintainer
          through the repository where this project is hosted.
        </p>
      </LegalSection>

      <p className="rounded-md border border-border bg-surface-secondary px-4 py-3 text-[12px] leading-5 text-text-muted">
        This is a plain-language placeholder for a portfolio demo, not legal
        advice.
      </p>
    </LegalPage>
  );
}
