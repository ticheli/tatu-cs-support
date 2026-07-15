import React, { useState } from "react";
import { CheckSquare, Square, Award, AlertCircle, Sparkles, CheckCircle } from "lucide-react";
import { programsData } from "../data/departmentData";
import { motion } from "motion/react";

export default function GraduationTab() {
  const [cgpa, setCgpa] = useState<string>("2.50");
  
  // Checklist items
  const [checklist, setChecklist] = useState([
    { id: "core_passes", label: "Passed all Departmental & General Core courses", checked: true, weight: 20 },
    { id: "credit_hours", label: "Completed required Credit Hours (HND: 110+, BTech: 144+)", checked: false, weight: 20 },
    { id: "no_trails", label: "Cleared all 'F' grade trailing papers (Zero trailers)", checked: true, weight: 20 },
    { id: "attachment", label: "Completed Industrial Attachment & submitted graded report", checked: false, weight: 20 },
    { id: "capstone", label: "Submitted and successfully defended Final Year Project", checked: false, weight: 20 }
  ]);

  const toggleCheck = (id: string) => {
    setChecklist(
      checklist.map((item) =>
        item.id === id ? { ...item, checked: !item.checked } : item
      )
    );
  };

  // GPA calculation checks
  const numGpa = parseFloat(cgpa) || 0;
  const isGpaValid = numGpa >= 1.50;

  // Compute overall readiness percentage
  const totalWeight = checklist.reduce((sum, item) => sum + item.weight, 0);
  const checkedWeight = checklist.reduce(
    (sum, item) => (item.checked ? sum + item.weight : sum),
    0
  );

  // Core readiness includes passing GPA threshold
  const readinessPercentage = isGpaValid ? Math.round((checkedWeight / totalWeight) * 100) : 0;

  return (
    <div id="graduation-tab-wrapper" className="space-y-6">
      {/* Overview Block */}
      <div className="bg-purple-50/50 dark:bg-slate-800/40 p-4 rounded-3xl border border-purple-100/30 dark:border-slate-800 flex flex-col md:flex-row gap-4 justify-between items-start md:items-center">
        <div>
          <h2 className="text-xl font-bold text-purple-950 dark:text-purple-100 flex items-center gap-2">
            <Award size={22} className="text-purple-600" />
            Graduation Requirements Tracker
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Check your CGPA and clear academic benchmarks to verify if you qualify for graduation
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* GPA input and progress */}
        <div className="p-6 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl shadow-sm space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            <div>
              <h3 className="font-bold text-slate-800 dark:text-slate-200 text-sm">GPA Requirements</h3>
              <p className="text-[11px] text-slate-400">The absolute minimum Cumulative GPA required for graduation is 1.50</p>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-600 dark:text-slate-400 block">Enter Current CGPA</label>
              <input
                type="number"
                step="0.01"
                min="0.00"
                max="4.00"
                value={cgpa}
                onChange={(e) => setCgpa(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200 px-4 py-2.5 rounded-xl border border-purple-100/20 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 font-bold"
              />
            </div>

            {!isGpaValid && (
              <div className="p-3 bg-red-50 dark:bg-red-950/20 text-red-700 dark:text-red-400 border border-red-100/10 rounded-xl text-xs flex items-center gap-2">
                <AlertCircle size={14} className="shrink-0" />
                <span>GPA is below the 1.50 minimum limit. You are currently not eligible.</span>
              </div>
            )}
          </div>

          {/* Progress circle/bar */}
          <div className="pt-4 border-t border-slate-50 dark:border-slate-800/60 space-y-3">
            <div className="flex items-center justify-between text-xs font-semibold">
              <span className="text-slate-600 dark:text-slate-400">Ready for Senate Clearance</span>
              <span className="text-purple-700 dark:text-purple-300 font-extrabold">{readinessPercentage}%</span>
            </div>
            
            <div className="w-full bg-slate-100 dark:bg-slate-800 h-3 rounded-full overflow-hidden">
              <div
                className="bg-purple-600 h-full rounded-full transition-all duration-300"
                style={{ width: `${readinessPercentage}%` }}
              />
            </div>

            {readinessPercentage === 100 ? (
              <div className="bg-green-50 dark:bg-green-950/20 text-green-700 dark:text-green-400 border border-green-100/20 p-3 rounded-xl text-[10px] font-bold flex items-center gap-1.5 justify-center">
                <Sparkles size={12} className="animate-bounce" />
                <span>100% Cleared! Submit clearance dossier.</span>
              </div>
            ) : (
              <p className="text-[10px] text-slate-400 dark:text-slate-500 text-center">
                Complete the checklists to qualify for graduation
              </p>
            )}
          </div>
        </div>

        {/* Requirements Checklist */}
        <div className="p-6 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl shadow-sm md:col-span-2 space-y-4">
          <div>
            <h3 className="font-bold text-slate-800 dark:text-slate-200 text-sm">Graduation Milestones</h3>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">Mark completed milestones to compute your readiness score</p>
          </div>

          <div className="space-y-2.5">
            {checklist.map((item) => (
              <button
                key={item.id}
                onClick={() => toggleCheck(item.id)}
                className="w-full p-3.5 bg-slate-50 hover:bg-purple-50/20 dark:bg-slate-800/40 dark:hover:bg-slate-800/60 border border-slate-100/10 rounded-2xl flex items-center gap-3.5 text-left transition-all group cursor-pointer"
              >
                <span className="shrink-0 text-purple-600 dark:text-purple-400 group-hover:scale-105 transition-transform">
                  {item.checked ? <CheckSquare size={18} /> : <Square size={18} />}
                </span>
                <span className={`text-xs font-medium ${item.checked ? "text-slate-800 dark:text-slate-200" : "text-slate-500 dark:text-slate-400"}`}>
                  {item.label}
                </span>
              </button>
            ))}
          </div>

          <div className="p-4 bg-purple-50/30 dark:bg-purple-950/10 border border-purple-100/10 rounded-2xl">
            <h4 className="text-xs font-bold text-purple-950 dark:text-purple-300 flex items-center gap-1.5 mb-1">
              <AlertCircle size={14} className="text-purple-600" />
              Senate Clearance Note
            </h4>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
              Industrial Attachments must be defended. If you have trails (failures), register immediately during the supplementary/re-sit exams. Projects must be signed off by Dr. Yakubu Abdul Wahab Nawusu (HOD) and the assigned External Assessor.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
