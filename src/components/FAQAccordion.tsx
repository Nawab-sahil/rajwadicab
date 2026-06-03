"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQItem } from "@/data/faqs";
import { motion, AnimatePresence } from "framer-motion";

interface FAQAccordionProps {
  faq: FAQItem;
}

export default function FAQAccordion({ faq }: FAQAccordionProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="mb-4">
      <motion.div
        layout
        className="glass-panel rounded-xl overflow-hidden transition-all duration-500 border border-white/5 shadow-md"
        animate={{
          backgroundColor: isExpanded
            ? "rgba(255, 255, 255, 0.08)"
            : "rgba(255, 255, 255, 0.03)",
          borderColor: isExpanded
            ? "rgba(212, 165, 116, 0.4)"
            : "rgba(255, 255, 255, 0.05)",
          boxShadow: isExpanded
            ? "0 10px 30px rgba(212, 165, 116, 0.06)"
            : "0 4px 12px rgba(0, 0, 0, 0.01)",
        }}
      >
        {/* Accordion Header */}
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center justify-between w-full p-5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-gold select-none cursor-pointer"
        >
          <span className={`font-sora text-base font-semibold tracking-wide leading-snug transition-colors duration-300 ${
            isExpanded ? "text-gold" : "text-white"
          }`}>
            {faq.question}
          </span>
          <motion.div
            animate={{ rotate: isExpanded ? 180 : 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
            className={`shrink-0 ml-4 p-1.5 rounded-lg transition-colors duration-300 ${
              isExpanded ? "text-gold bg-gold/15" : "text-white/60 bg-white/5"
            }`}
          >
            <ChevronDown className="h-4.5 w-4.5" />
          </motion.div>
        </button>

        {/* Accordion Answer */}
        <AnimatePresence initial={false}>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: "easeInOut" }}
              className="border-t border-white/5"
            >
              <div className="p-5 font-inter text-[14px] sm:text-[15px] font-normal leading-relaxed text-white/80 bg-black/5">
                {faq.answer}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
