"use client";

import Image from "next/image";
import Link from "next/link";

const workspaceModules = [
  {
    title: "Overview & tenant scope",
    description:
      "Displays only server-authorized organization memberships, active role context and verified refresh timestamps without unverified KPIs.",
  },
  {
    title: "Support cases",
    description:
      "Tenant-scoped case list, redacted subjects, timeline replies and idempotent submission. Confirmations appear only after server acknowledgement.",
  },
  {
    title: "Approved documents",
    description:
      "Entitlement-checked document library with version provenance and short-lived, server-reauthorized downloads. No raw storage URLs.",
  },
  {
    title: "Service notices",
    description:
      "Owner-published, tenant-scoped communications with explicit as-of dates and revision tracking. No invented uptime or incident claims.",
  },
  {
    title: "Account & roles",
    description:
      "Scoped user profile and delegated tenant-admin membership requests within bounded IAM policy. No privilege escalation or impersonation.",
  },
  {
    title: "Security & sessions",
    description:
      "Provider-managed MFA, idle and absolute session timeouts, coordinated cross-tab sign-out and immediate cache purge on revocation.",
  },
];

export default function PortalModulesAndIsolation() {
  return (
    <div className="w-full">
      {/* Top Subsection: Authorized Workspace Modules Grid */}
      <section className="w-full bg-white py-16 md:py-20 lg:py-[90px]">
        <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 md:px-8">
          <h2 className="text-left text-2xl font-semibold leading-[28.8px] text-[#0A2540] sm:text-3xl">
            Authorized workspace modules
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {workspaceModules.map((moduleItem) => (
              <div
                key={moduleItem.title}
                className="flex flex-col justify-start rounded-[8px] border border-[#D9E2EC] bg-white p-6 shadow-[0px_2px_4px_0px_rgba(0,0,0,0.02)] transition-shadow duration-200 hover:shadow-md"
              >
                <h4 className="text-[16px] font-semibold leading-[22.4px] text-[#0A2540]">
                  {moduleItem.title}
                </h4>
                <p className="mt-4 text-[14px] font-normal leading-[22.4px] text-[#5F6B7A]">
                  {moduleItem.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Subsection: Authentication & Tenant Isolation */}
      <section className="w-full bg-white py-16 md:py-20 lg:py-[90px]">
        <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 md:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
            {/* Left Column: Content */}
            <div className="flex flex-col items-start">
              <h3 className="text-xl font-semibold leading-[28.8px] text-[#0A2540] sm:text-2xl">
                Authentication &amp; tenant isolation
              </h3>

              <p className="mt-4 text-[14px] font-normal leading-[22.4px] text-[#5F6B7A]">
                <strong className="font-semibold text-[#0A2540]">
                  Verified identity handoff:
                </strong>{" "}
                Sign-in is gated on an owner-approved Identity Provider (IdP)
                with validated redirect URIs, invite-only onboarding and
                accessible recovery that never discloses account existence.
              </p>

              <p className="mt-4 text-[14px] font-normal leading-[22.4px] text-[#5F6B7A]">
                <strong className="font-semibold text-[#0A2540]">
                  Server-side RBAC &amp; ABAC:
                </strong>{" "}
                Every case query, count, document download and admin mutation
                validates subject, tenant, role and entitlement server-side.
                Cross-tenant URL tampering returns a neutral denial and writes
                an audit event.
              </p>

              <p className="mt-4 text-[14px] font-normal leading-[22.4px] text-[#5F6B7A]">
                <strong className="font-semibold text-[#0A2540]">
                  Shared-device safety:
                </strong>{" "}
                Signing out or switching organizations immediately clears
                private client caches so no customer data remains accessible via
                browser Back navigation.
              </p>

              <div className="mt-8">
                <Link
                  href="/trust-center-security"
                  className="inline-flex items-center justify-center rounded-[4px] border border-[#F58220] px-6 py-3 text-[16px] font-semibold leading-[25.6px] text-[#F58220] transition-colors duration-200 hover:bg-[#F58220]/10"
                >
                  Visit Trust Center Security
                </Link>
              </div>
            </div>

            {/* Right Column: Image (Raw display adhering strictly to no-border/shadow/radius rule for content images) */}
            <div className="flex w-full flex-col items-center lg:items-end">
              <div className="w-full max-w-[540px]">
                <div className="relative aspect-[540/380] w-full">
                  <Image
                    src="/portal/2.png"
                    alt="Authentication and tenant isolation"
                    fill
                    sizes="(max-width: 1024px) 100vw, 540px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
