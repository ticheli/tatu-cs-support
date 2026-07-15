import React, { useState } from "react";
import { CheckCircle2, XCircle, HelpCircle, Calculator, GraduationCap, Award } from "lucide-react";
import { programsData, ProgramDetails } from "../data/departmentData";
import { motion } from "motion/react";

interface GradeOption {
  grade: string;
  value: number;
}

export default function AdmissionsTab() {
  const [activeTab, setActiveTab] = useState<"reqs" | "checker">("checker");

  // Grades list for WASSCE (A1 = 1, B2 = 2, B3 = 3, C4 = 4, C5 = 5, C6 = 6, D7 = 7, E8 = 8, F9 = 9)
  const gradeOptions: GradeOption[] = [
    { grade: "A1", value: 1 },
    { grade: "B2", value: 2 },
    { grade: "B3", value: 3 },
    { grade: "C4", value: 4 },
    { grade: "C5", value: 5 },
    { grade: "C6", value: 6 },
    { grade: "D7", value: 7 },
    { grade: "E8", value: 8 },
    { grade: "F9", value: 9 }
  ];

  // Selected Grades
  const [coreEnglish, setCoreEnglish] = useState("A1");
  const [coreMaths, setCoreMaths] = useState("A1");
  const [coreScience, setCoreScience] = useState("A1");
  const [elective1, setElective1] = useState("A1");
  const [elective2, setElective2] = useState("A1");
  const [elective3, setElective3] = useState("A1");

  // Checker Results state
  const [hasChecked, setHasChecked] = useState(false);
  const [aggregate, setAggregate] = useState(6);
  const [isQualifiedBtech, setIsQualifiedBtech] = useState(false);
  const [isQualifiedHnd, setIsQualifiedHnd] = useState(false);
  const [failReason, setFailReason] = useState<string[]>([]);

  const handleCheckEligibility = () => {
    const coreEngVal = gradeOptions.find(g => g.grade === coreEnglish)?.value || 1;
    const coreMathVal = gradeOptions.find(g => g.grade === coreMaths)?.value || 1;
    const coreSciVal = gradeOptions.find(g => g.grade === coreScience)?.value || 1;
    const elec1Val = gradeOptions.find(g => g.grade === elective1)?.value || 1;
    const elec2Val = gradeOptions.find(g => g.grade === elective2)?.value || 1;
    const elec3Val = gradeOptions.find(g => g.grade === elective3)?.value || 1;

    // Calculate aggregate score (Sum of best 3 cores + best 3 electives)
    const computedAggregate = coreEngVal + coreMathVal + coreSciVal + elec1Val + elec2Val + elec3Val;
    setAggregate(computedAggregate);

    const reasons: string[] = [];

    // BTech rule: Core subjects must be credit pass (A1 - C6)
    const hasCoreEnglishBTech = coreEngVal <= 6;
    const hasCoreMathsBTech = coreMathVal <= 6;
    const hasCoreScienceBTech = coreSciVal <= 6;
    const hasElectivesBTech = elec1Val <= 6 && elec2Val <= 6 && elec3Val <= 6;

    if (!hasCoreEnglishBTech) reasons.push("Core English grade must be a credit (A1-C6) for BTech.");
    if (!hasCoreMathsBTech) reasons.push("Core Mathematics grade must be a credit (A1-C6) for BTech.");
    if (!hasCoreScienceBTech) reasons.push("Integrated Science grade must be a credit (A1-C6) for BTech.");
    if (!hasElectivesBTech) reasons.push("All 3 Elective grades must be a credit (A1-C6) for BTech.");
    if (computedAggregate > 36) reasons.push("WASSCE aggregate score must be 36 or better.");

    const btechQualified = hasCoreEnglishBTech && hasCoreMathsBTech && hasCoreScienceBTech && hasElectivesBTech && computedAggregate <= 36;
    setIsQualifiedBtech(btechQualified);

    // HND rule: Core English/Math/Science passes (A1-D7) & Electives credit passes (A1-C6)
    const hasCoreEnglishHnd = coreEngVal <= 7;
    const hasCoreMathsHnd = coreMathVal <= 7;
    const hasCoreScienceHnd = coreSciVal <= 7;
    const hasElectivesHnd = elec1Val <= 6 && elec2Val <= 6 && elec3Val <= 6;

    const hndQualified = hasCoreEnglishHnd && hasCoreMathsHnd && hasCoreScienceHnd && hasElectivesHnd && computedAggregate <= 36;
    setIsQualifiedHnd(hndQualified);

    setFailReason(reasons);
    setHasChecked(true);
  };

  const handleResetChecker = () => {
    setCoreEnglish("A1");
    setCoreMaths("A1");
    setCoreScience("A1");
    setElective1("A1");
    setElective2("A1");
    setElective3("A1");
    setHasChecked(false);
    setFailReason([]);
  };

  return (
    <div id="admissions-tab-wrapper" className="space-y-6">
      {/* Tab Switcher */}
      <div className="flex bg-slate-100 dark:bg-slate-800/80 p-1.5 rounded-2xl w-full max-w-md mx-auto">
        <button
          onClick={() => setActiveTab("checker")}
          className={`flex-1 py-2.5 px-4 rounded-xl text-xs md:text-sm font-semibold transition-all flex items-center justify-center gap-2 cursor-pointer ${
            activeTab === "checker"
              ? "bg-purple-600 text-white shadow-md shadow-purple-500/10"
              : "text-slate-600 dark:text-slate-400 hover:bg-slate-200/50 dark:hover:bg-slate-700/50"
          }`}
        >
          <Calculator size={15} />
          <span>Interactive Grade Checker</span>
        </button>
        <button
          onClick={() => setActiveTab("reqs")}
          className={`flex-1 py-2.5 px-4 rounded-xl text-xs md:text-sm font-semibold transition-all flex items-center justify-center gap-2 cursor-pointer ${
            activeTab === "reqs"
              ? "bg-purple-600 text-white shadow-md shadow-purple-500/10"
              : "text-slate-600 dark:text-slate-400 hover:bg-slate-200/50 dark:hover:bg-slate-700/50"
          }`}
        >
          <GraduationCap size={15} />
          <span>Detailed Requirements</span>
        </button>
      </div>

      {activeTab === "checker" ? (
        <div className="space-y-6">
          {/* Grade inputs */}
          <div className="p-6 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl shadow-sm space-y-6">
            <div>
              <h3 className="font-bold text-slate-800 dark:text-slate-200 text-base flex items-center gap-2">
                <Calculator size={18} className="text-purple-600" />
                Select Your WASSCE Grades
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Input your Core and Elective subject grades to check if you qualify for Computer Science programs
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Cores section */}
              <div className="space-y-4 bg-purple-50/20 dark:bg-slate-800/20 p-4 rounded-2xl border border-purple-100/10">
                <h4 className="text-xs font-bold text-purple-950 dark:text-purple-300 uppercase tracking-wider">Required Cores</h4>
                
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <label className="text-xs font-semibold text-slate-700 dark:text-slate-400">Core English</label>
                    <select
                      value={coreEnglish}
                      onChange={(e) => setCoreEnglish(e.target.value)}
                      className="bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 px-3 py-1.5 rounded-xl border border-purple-100/40 text-xs w-28"
                    >
                      {gradeOptions.map(g => <option key={g.grade} value={g.grade}>{g.grade}</option>)}
                    </select>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <label className="text-xs font-semibold text-slate-700 dark:text-slate-400">Core Mathematics</label>
                    <select
                      value={coreMaths}
                      onChange={(e) => setCoreMaths(e.target.value)}
                      className="bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 px-3 py-1.5 rounded-xl border border-purple-100/40 text-xs w-28"
                    >
                      {gradeOptions.map(g => <option key={g.grade} value={g.grade}>{g.grade}</option>)}
                    </select>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <label className="text-xs font-semibold text-slate-700 dark:text-slate-400">Integrated Science</label>
                    <select
                      value={coreScience}
                      onChange={(e) => setCoreScience(e.target.value)}
                      className="bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 px-3 py-1.5 rounded-xl border border-purple-100/40 text-xs w-28"
                    >
                      {gradeOptions.map(g => <option key={g.grade} value={g.grade}>{g.grade}</option>)}
                    </select>
                  </div>
                </div>
              </div>

              {/* Electives section */}
              <div className="space-y-4 bg-purple-50/20 dark:bg-slate-800/20 p-4 rounded-2xl border border-purple-100/10">
                <h4 className="text-xs font-bold text-purple-950 dark:text-purple-300 uppercase tracking-wider">Science/Technical Electives</h4>
                
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <label className="text-xs font-semibold text-slate-700 dark:text-slate-400">Elective 1 (e.g., E-Maths)</label>
                    <select
                      value={elective1}
                      onChange={(e) => setElective1(e.target.value)}
                      className="bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 px-3 py-1.5 rounded-xl border border-purple-100/40 text-xs w-28"
                    >
                      {gradeOptions.map(g => <option key={g.grade} value={g.grade}>{g.grade}</option>)}
                    </select>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <label className="text-xs font-semibold text-slate-700 dark:text-slate-400">Elective 2 (e.g., Physics)</label>
                    <select
                      value={elective2}
                      onChange={(e) => setElective2(e.target.value)}
                      className="bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 px-3 py-1.5 rounded-xl border border-purple-100/40 text-xs w-28"
                    >
                      {gradeOptions.map(g => <option key={g.grade} value={g.grade}>{g.grade}</option>)}
                    </select>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <label className="text-xs font-semibold text-slate-700 dark:text-slate-400">Elective 3 (e.g., ICT)</label>
                    <select
                      value={elective3}
                      onChange={(e) => setElective3(e.target.value)}
                      className="bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 px-3 py-1.5 rounded-xl border border-purple-100/40 text-xs w-28"
                    >
                      {gradeOptions.map(g => <option key={g.grade} value={g.grade}>{g.grade}</option>)}
                    </select>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex gap-3 justify-end pt-2 border-t border-slate-50 dark:border-slate-800/60">
              {hasChecked && (
                <button
                  onClick={handleResetChecker}
                  className="px-5 py-2.5 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 text-slate-500 hover:bg-slate-50 cursor-pointer"
                >
                  Clear Fields
                </button>
              )}
              <button
                onClick={handleCheckEligibility}
                className="px-6 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-semibold shadow-md shadow-purple-500/10 cursor-pointer"
              >
                Analyze Eligibility
              </button>
            </div>
          </div>

          {/* Results screen */}
          {hasChecked && (
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 shadow-sm space-y-4"
            >
              <div className="flex items-center justify-between">
                <h4 className="font-bold text-slate-800 dark:text-slate-200 text-sm">Admission Status Summary</h4>
                <div className="p-3 bg-purple-50 dark:bg-purple-950/20 text-purple-700 dark:text-purple-300 rounded-xl text-right">
                  <span className="text-[10px] block uppercase tracking-wider font-semibold">Your WASSCE Aggregate</span>
                  <span className="text-xl font-extrabold">{aggregate}</span>
                </div>
              </div>

              <div className="space-y-3">
                {/* BTech Status */}
                <div className="flex items-start gap-3 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100/10">
                  {isQualifiedBtech ? (
                    <CheckCircle2 size={20} className="text-green-600 shrink-0 mt-0.5" />
                  ) : (
                    <XCircle size={20} className="text-amber-500 shrink-0 mt-0.5" />
                  )}
                  <div>
                    <h5 className="text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                      Bachelor of Technology (BTech) in CS (4-Year)
                      <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
                        isQualifiedBtech ? "bg-green-100 text-green-700" : "bg-amber-100 text-amber-700"
                      }`}>
                        {isQualifiedBtech ? "Eligible" : "Pending"}
                      </span>
                    </h5>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                      {isQualifiedBtech
                        ? "Congratulations! Your grades meet the strict academic prerequisites for the BTech degree."
                        : "You do not meet one or more prerequisites for direct 4-Year BTech admission."}
                    </p>
                  </div>
                </div>

                {/* HND Status */}
                <div className="flex items-start gap-3 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100/10">
                  {isQualifiedHnd ? (
                    <CheckCircle2 size={20} className="text-green-600 shrink-0 mt-0.5" />
                  ) : (
                    <XCircle size={20} className="text-red-500 shrink-0 mt-0.5" />
                  )}
                  <div>
                    <h5 className="text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                      Higher National Diploma (HND) in CS (3-Year)
                      <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
                        isQualifiedHnd ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                      }`}>
                        {isQualifiedHnd ? "Eligible" : "Not Eligible"}
                      </span>
                    </h5>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                      {isQualifiedHnd
                        ? "Excellent! You meet all guidelines for HND Computer Science direct entry."
                        : "You do not meet direct registration criteria. You may need to upgrade some core papers."}
                    </p>
                  </div>
                </div>
              </div>

              {/* Feedbacks and recommendations */}
              {failReason.length > 0 ? (
                <div className="p-4 bg-amber-50/50 dark:bg-amber-950/15 border border-amber-200/20 dark:border-amber-900/30 rounded-2xl space-y-2">
                  <h5 className="text-xs font-bold text-amber-900 dark:text-amber-400">Academic Guidance & Action Plan:</h5>
                  <ul className="space-y-1 text-[11px] text-amber-800 dark:text-amber-400/80 list-disc pl-4">
                    {failReason.map((r, i) => <li key={i}>{r}</li>)}
                    <li className="font-semibold text-amber-900 dark:text-amber-300">
                      Alternative Route: If you are 25 years or older, you can register for the TTU Mature Students Entry Examinations to secure your admission!
                    </li>
                  </ul>
                </div>
              ) : (
                <div className="p-4 bg-green-50/30 dark:bg-green-950/10 border border-green-200/20 dark:border-green-900/30 rounded-2xl">
                  <p className="text-[11px] text-green-800 dark:text-green-400">
                    <strong>Direct Admission Plan:</strong> You qualify perfectly! Buy the TTU E-Voucher from any GCB, ADB, or Zenith bank, fill out the application at `https://admissions.ttu.edu.gh`, select Computer Science, and submit!
                  </p>
                </div>
              )}
            </motion.div>
          )}
        </div>
      ) : (
        <div className="space-y-6">
          {programsData.map((prog, idx) => (
            <div
              key={idx}
              className="p-5 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 rounded-3xl shadow-sm space-y-4"
            >
              <div className="flex items-center gap-2">
                <Award size={18} className="text-purple-600" />
                <h3 className="font-bold text-slate-800 dark:text-slate-200 text-sm md:text-base">{prog.name}</h3>
              </div>

              <div className="space-y-3.5 text-xs text-slate-600 dark:text-slate-400">
                <div>
                  <h4 className="font-bold text-purple-900 dark:text-purple-300 mb-1">Duration:</h4>
                  <p>{prog.duration}</p>
                </div>

                <div>
                  <h4 className="font-bold text-purple-900 dark:text-purple-300 mb-1">SSSCE/WASSCE Prerequisites:</h4>
                  <ul className="list-disc pl-4 space-y-1">
                    {prog.prerequisites.wassce.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>

                {prog.prerequisites.other && (
                  <div>
                    <h4 className="font-bold text-purple-900 dark:text-purple-300 mb-1">Alternative Modes (Mature / 'A' Levels):</h4>
                    <ul className="list-disc pl-4 space-y-1">
                      {prog.prerequisites.other.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
