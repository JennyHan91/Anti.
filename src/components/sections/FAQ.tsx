import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";

const faqs = [
    {
        question: "Is this template free properly licensed?",
        answer: "Yes, this template is designed to be a starting point for your projects. Check the specific license details on the download page.",
    },
    {
        question: "Can I use this for commercial projects?",
        answer: "Absolutely! You can use this template for both personal and commercial projects without any restrictions.",
    },
    {
        question: "Do I need to know code to use this?",
        answer: "Ideally, yes. This is a Next.js template, so familiarity with React, TypeScript, and Tailwind CSS is recommended.",
    },
    {
        question: "How do I deploy this website?",
        answer: "We recommend deploying to Vercel. It's the creators of Next.js and offers the best integration and performance.",
    },
];

export function FAQ() {
    return (
        <Section id="faq">
            <Container max-w="lg">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl mb-4">
                        Frequently Asked Questions
                    </h2>
                    <p className="text-muted-foreground text-lg">
                        Have questions? We're here to help.
                    </p>
                </div>

                <div className="max-w-3xl mx-auto space-y-4">
                    {faqs.map((faq, i) => (
                        <details
                            key={i}
                            className="group border border-border rounded-xl bg-background [&_summary::-webkit-details-marker]:hidden"
                        >
                            <summary className="flex cursor-pointer items-center justify-between gap-1.5 p-6 text-foreground font-medium hover:bg-muted/50 transition-colors rounded-t-xl group-open:rounded-b-none focus:outline-none">
                                <span className="text-lg">{faq.question}</span>
                                <span className="shrink-0 rounded-full bg-white p-1.5 text-gray-900 sm:p-3">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        className="size-5 shrink-0 transition duration-300 group-open:-rotate-180"
                                        viewBox="0 0 20 20"
                                        fill="currentColor"
                                    >
                                        <path
                                            fillRule="evenodd"
                                            d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                                            clipRule="evenodd"
                                        />
                                    </svg>
                                </span>
                            </summary>
                            <div className="px-6 pb-6 text-muted-foreground leading-relaxed">
                                {faq.answer}
                            </div>
                        </details>
                    ))}
                </div>
            </Container>
        </Section>
    );
}
