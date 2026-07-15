import React, { useState } from "react";
import { Search, ChevronDown, ChevronUp, MessageCircle, HelpCircle, GraduationCap, Laptop, Landmark } from "lucide-react";
import { faqsData, FAQ } from "../data/departmentData";
import { motion, AnimatePresence } from "motion/react";

interface FAQsTabProps {
  onAskAI: (query: string) => void;
}

export default function FAQsTab({ onAskAI }: FAQsTabProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const categories = ["All", "General", "Academics", "Portal", "Admissions", "Graduation"];

  const filteredFAQs = faqsData.filter((faq) => {
    const matchesCategory = selectedCategory === "All" || faq.category === selectedCategory;
    const matchesSearch =
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const toggleExpand = (idx: number) => {
    setExpandedIndex(expandedIndex === idx ? null : idx);
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "Academics":
        return <GraduationCap size={14} className="text-purple-600" />;
      case "Portal":
        return <Laptop size={14} className="text-purple-600" />;
      case "General":
        return <HelpCircle size={14} className="text-purple-600" />;
      default:
        return <Landmark size={14} className="text-purple-600" />;
    }
  };

  return (
    <div id="faqs-tab-wrapper" className="space-y-6">
      {/* Filters Header */}
      <div className="bg-purple-50/50 dark:bg-slate-800/40 p-4 rounded-3xl border border-purple-100/30 dark:border-slate-800 flex flex-col md:flex-row gap-4 items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-purple-950 dark:text-purple-100 flex items-center gap-2">
            <HelpCircle size={22} className="text-purple-600" />
            Common Student FAQs
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Frequently asked questions for prospective, new, and continuing Computer Science students
          </p>
        </div>

        {/* Search */}
        <div className="relative w-full md:w-72">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search FAQs..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 pl-10 pr-4 py-2 rounded-2xl border border-purple-100/40 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
          />
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => {
              setSelectedCategory(cat);
              setExpandedIndex(null);
            }}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
              selectedCategory === cat
                ? "bg-purple-600 border-purple-600 text-white shadow-sm"
                : "bg-white border-slate-100 dark:bg-slate-900 dark:border-slate-800 text-slate-600 dark:text-slate-400"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* FAQ Accordion List */}
      <div className="space-y-3.5">
        {filteredFAQs.length > 0 ? (
          filteredFAQs.map((faq, idx) => {
            const isExpanded = expandedIndex === idx;
            return (
              <div
                key={idx}
                className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl overflow-hidden shadow-sm"
              >
                <button
                  onClick={() => toggleExpand(idx)}
                  className="w-full p-5 text-left flex justify-between items-center gap-4 cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl bg-purple-50 dark:bg-slate-800 flex items-center justify-center">
                      {getCategoryIcon(faq.category)}
                    </div>
                    <span className="font-bold text-slate-800 dark:text-slate-200 text-sm md:text-base leading-tight">
                      {faq.question}
                    </span>
                  </div>
                  <span className="text-slate-400">
                    {isExpanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: "auto" }}
                      exit={{ height: 0 }}
                      transition={{ duration: 0.15 }}
                      className="overflow-hidden border-t border-slate-50 dark:border-slate-800/50 bg-slate-50/30 dark:bg-slate-900/40"
                    >
                      <div className="p-5 text-xs md:text-sm text-slate-600 dark:text-slate-400 leading-relaxed space-y-4">
                        <p>{faq.answer}</p>
                        
                        <div className="flex justify-end">
                          <button
                            onClick={() => onAskAI(`I have a question: ${faq.question}. Can you tell me more about this or give me some related details?`)}
                            className="flex items-center gap-1.5 text-xs text-purple-600 hover:text-purple-700 dark:text-purple-300 font-bold cursor-pointer"
                          >
                            <MessageCircle size={14} />
                            <span>Ask AI for deeper details</span>
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })
        ) : (
          <div className="py-12 text-center text-slate-400 dark:text-slate-500 text-sm">
            No FAQ answers found matching your filters.
          </div>
        )}
      </div>

      {/* Didn't find answer footer */}
      <div className="p-6 bg-purple-50 dark:bg-slate-800/40 rounded-3xl border border-purple-100/30 dark:border-slate-800 text-center space-y-3">
        <h4 className="font-bold text-slate-800 dark:text-slate-200 text-sm">Didn't find what you are looking for?</h4>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Ask our Intelligent Assistant! It has access to the complete student guidelines database.
        </p>
        <button
          onClick={() => onAskAI("Hello, I need some help that is not in the standard FAQ.")}
          className="inline-flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white px-5 py-2.5 rounded-2xl text-xs font-semibold shadow-sm cursor-pointer shadow-purple-500/10"
        >
          <MessageCircle size={14} />
          <span>Start Live AI Chat</span>
        </button>
      </div>
    </div>
  );
}
