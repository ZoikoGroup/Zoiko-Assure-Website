import {
  ContactSecurityHero,
  ContactReportingPathsAndEvidence,
  ContactTriageAndFaqs,
} from "@/components/security-contact";

export default function SecurityContactPage() {
  return (
    <main>
      <ContactSecurityHero />
      <ContactReportingPathsAndEvidence />
      <ContactTriageAndFaqs />
    </main>
  );
}
