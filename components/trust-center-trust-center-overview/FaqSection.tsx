const faqs = [
  {
    question: "Are controls independently certified?",
    answer:
      "Only current independently verifiable attestations are referenced, with issuer, scope and period. A standards reference alone is not a certification.",
  },
  {
    question: "How is customer data governed?",
    answer:
      "Privacy responsibilities, retention, transfers and subprocessors must be evaluated against current approved notices and applicable contracts.",
  },
  {
    question: "What uptime or SLA commitments apply?",
    answer:
      "Actual service commitments and supported deployments depend on the applicable agreement and verified operating model.",
  },
  {
    question: "Can I request restricted audit evidence?",
    answer:
      "Restricted procurement and audit materials require authorization and an approved request process; no confidential artifacts are exposed publicly.",
  },
  {
    question: "Does this overview replace legal notices?",
    answer:
      "No. This public overview describes governance topics and routes to specialist pages; binding terms live in approved legal notices and signed agreements.",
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
