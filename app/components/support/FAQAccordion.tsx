"use client";

import { useState } from "react";
import { FAQItem } from "../../data/support";

interface FAQAccordionProps {
    faqs: FAQItem[];
}

export default function FAQAccordion({ faqs }: FAQAccordionProps) {
    const [openId, setOpenId] = useState<string | null>(null);

    const toggleFAQ = (id: string) => {
        setOpenId(openId === id ? null : id);
    };

    return (
        <div className="space-y-3">
            {faqs.map((faq, index) => (
                <div
                    key={faq.id}
                    className="bg-card-dark rounded-xl border border-border-dark overflow-hidden animate-fadeInUp opacity-0"
                    style={{ animationDelay: `${index * 50}ms`, animationFillMode: "forwards" }}
                >
                    <button
                        onClick={() => toggleFAQ(faq.id)}
                        className="w-full flex items-center justify-between p-5 text-left hover:bg-[#1e2a40] transition-colors"
                    >
                        <span className="font-semibold text-white pr-4">{faq.question}</span>
                        <span
                            className={`material-symbols-outlined text-primary shrink-0 transition-transform duration-300 ${openId === faq.id ? "rotate-180" : ""
                                }`}
                        >
                            expand_more
                        </span>
                    </button>

                    <div
                        className={`grid transition-all duration-300 ease-in-out ${openId === faq.id ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                            }`}
                    >
                        <div className="overflow-hidden">
                            <div className="px-5 pb-5 text-gray-400 text-sm leading-relaxed border-t border-border-dark pt-4">
                                {faq.answer}
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}
