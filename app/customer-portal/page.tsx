import {
  CustomerPortalHero,
  PortalModulesAndIsolation,
  PortalCaseWorkspaceAndFaqs,
} from "@/components/customer-portal";

export default function CustomerPortalPage() {
  return (
    <main>
      <CustomerPortalHero />
      <PortalModulesAndIsolation />
      <PortalCaseWorkspaceAndFaqs />
    </main>
  );
}
