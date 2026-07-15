import React, { useState } from "react";
import { BookOpen, HelpCircle, Laptop, Landmark, ClipboardList, CheckSquare } from "lucide-react";
import { courseRegistrationSteps } from "../data/departmentData";
import { motion } from "motion/react";

export default function RegistrationTab() {
  const [activeStep, setActiveStep] = useState<number>(1);

  const getStepIcon = (step: number) => {
    switch (step) {
      case 1:
        return <Landmark size={16} />;
      case 2:
      case 3:
        return <Laptop size={16} />;
      case 4:
        return <BookOpen size={16} />;
      case 5:
        return <ClipboardList size={16} />;
      case 6:
        return <CheckSquare size={16} />;
      default:
        return <HelpCircle size={16} />;
    }
  };

  return (
    <div id="registration-tab-wrapper" className="space-y-6">
      {/* Intro Panel */}
      <div className="bg-purple-50/50 dark:bg-slate-800/40 p-4 rounded-3xl border border-purple-100/30 dark:border-slate-800">
        <h2 className="text-xl font-bold text-purple-950 dark:text-purple-100 flex items-center gap-2">
          <BookOpen size={22} className="text-purple-600" />
          Course Registration Advisor
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Official semester guidelines, fee thresholds, and step-by-step procedures for the Computer Science department
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Step details content */}
        <div className="md:col-span-2 space-y-4">
          <div className="space-y-3">
            {courseRegistrationSteps.map((s, idx) => (
              <button
                key={s.step}
                onClick={() => setActiveStep(s.step)}
                className={`w-full p-5 rounded-3xl border text-left transition-all flex gap-4 cursor-pointer ${
                  activeStep === s.step
                    ? "bg-purple-50 border-purple-300 dark:bg-purple-950/20 dark:border-purple-800"
                    : "bg-white border-slate-100 dark:bg-slate-900 dark:border-slate-800 hover:border-purple-200"
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                    activeStep === s.step
                      ? "bg-purple-600 text-white"
                      : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400"
                  }`}
                >
                  {getStepIcon(s.step)}
                </div>

                <div className="space-y-1.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-purple-600 dark:text-purple-400">
                    Step {s.step} of 6
                  </span>
                  <h4 className="font-bold text-slate-800 dark:text-slate-200 text-sm md:text-base leading-tight">
                    {s.title}
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    {s.description}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Portal Portal Box & Checklist */}
        <div className="space-y-6">
          <div className="p-6 bg-purple-600 text-white rounded-3xl shadow-md shadow-purple-500/10 space-y-4">
            <div>
              <span className="text-[10px] uppercase font-bold tracking-widest bg-purple-700/60 px-2 py-0.5 rounded">Quick Link</span>
              <h3 className="font-bold text-lg mt-2">Academic Student Portal</h3>
              <p className="text-xs text-purple-100 leading-relaxed mt-1">
                Log in directly to make your selections, check trailing grades, and print your index forms.
              </p>
            </div>
            
            <a
              href="https://portal.ttu.edu.gh"
              target="_blank"
              rel="noopener noreferrer"
              className="block text-center bg-white text-purple-700 hover:bg-purple-50 font-bold text-xs py-3 rounded-2xl transition-colors cursor-pointer"
            >
              Open Student Portal &rarr;
            </a>
          </div>

          <div className="p-6 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl shadow-sm space-y-4">
            <h4 className="font-bold text-slate-800 dark:text-slate-200 text-xs uppercase tracking-wider">Required Submission Packet</h4>
            <p className="text-[11px] text-slate-400">Deliver these to Dr. Yakubu Abdul Wahab Nawusu's office (Room 1) for stamps:</p>
            
            <div className="space-y-2.5 text-xs text-slate-600 dark:text-slate-400">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-purple-600 rounded-full shrink-0" />
                <span>3 Signed Registration Forms (PDF prints)</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-purple-600 rounded-full shrink-0" />
                <span>Original Bank Fee receipt (Stamped by bank)</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-purple-600 rounded-full shrink-0" />
                <span>Endorsement by Level Tutor</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
