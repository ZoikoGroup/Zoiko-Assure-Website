const faqs = [
  {
    question: "Where should I report a vulnerability?",
    answer:
      "Use only the verified Security reporting channel published in the current approved policy. If unavailable, do not send sensitive details through general inquiry forms.",
  },
  {
    question: "What should I include in a report?",
    answer:
      "Provide a concise summary, affected product, minimal reproduction outline and optional redacted impact—without passwords, tokens or customer records.",
  },
  {
    question: "Can I test a ZoikoAssure system?",
    answer:
      "Refer to the current signed disclosure policy. Nothing on this page grants testing authorization or safe harbor outside an explicitly approved scope.",
  },
  {
    question: "Will I receive status updates?",
    answer:
      "Follow-up depends on the approved reporting channel and whether contact details are provided; no fixed response SLA or public case-tracking UI is implied.",
  },
  {
    question: "Are monetary rewards or bounties offered?",
    answer:
      "No bug bounty or monetary reward is offered unless explicitly authorized and published in the current signed disclosure policy.",
  },
];

export default function FaqSection() {
  return (
    <section className="w-full bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto w-full max-w-[1280px] px-4 sm:px-6 md:px-8">
        <h2 className="max-w-[800px] text-2xl font-semibold tracking-tight text-[#0A2540] sm:text-[26px] lg:text-[28px] lg:leading-[1.25]">
          Frequently asked questions
        </h2>

        <div className="mt-10 sm:mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {faqs.map((faq) => (
            <div
              key={faq.question}
              className="flex flex-col rounded-lg border border-[#E2E8F0] bg-white p-6 pb-10 shadow-[0_2px_4px_rgba(0,0,0,0.02)] transition-shadow duration-200 hover:shadow-md"
            >
              <h3 className="text-[15px] font-semibold leading-snug text-[#0A2540]">
                {faq.question}
              </h3>
              <p className="mt-4 text-[13.5px] font-normal leading-[1.6] text-[#6B7280]">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
