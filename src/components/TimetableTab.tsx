import React, { useState } from "react";
import { Calendar, Clock, MapPin, User, AlertTriangle, ShieldCheck, ListFilter, ClipboardCheck } from "lucide-react";
import { timetablesData, examRules, examScheduleData, ProgramTimetable, DaySchedule, TimetableEntry } from "../data/departmentData";
import { motion } from "motion/react";

interface TimetableTabProps {
  onAskAI: (query: string) => void;
}

export default function TimetableTab({ onAskAI }: TimetableTabProps) {
  const [subTab, setSubTab] = useState<"class" | "exam">("class");
  const [selectedProgram, setSelectedProgram] = useState<string>("HND-1");
  const [selectedDay, setSelectedDay] = useState<string>("Monday");

  const currentProgramData = timetablesData.find((p) => p.programCode === selectedProgram);
  const currentDayData = currentProgramData?.timetable.find((d) => d.day === selectedDay);

  const programsList = [
    { code: "HND-1", name: "HND CS - Year 1" },
    { code: "HND-2", name: "HND CS - Year 2" },
    { code: "BTECH-3", name: "BTech CS - Year 3" }
  ];

  const daysOfWeek = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

  return (
    <div id="timetable-tab-wrapper" className="space-y-6">
      {/* Sub-tab Toggle */}
      <div className="flex bg-slate-100 dark:bg-slate-800/80 p-1.5 rounded-2xl w-full max-w-md mx-auto">
        <button
          onClick={() => setSubTab("class")}
          className={`flex-1 py-2.5 px-4 rounded-xl text-xs md:text-sm font-semibold transition-all flex items-center justify-center gap-2 cursor-pointer ${
            subTab === "class"
              ? "bg-purple-600 text-white shadow-md shadow-purple-500/10"
              : "text-slate-600 dark:text-slate-400 hover:bg-slate-200/50 dark:hover:bg-slate-700/50"
          }`}
        >
          <Calendar size={15} />
          <span>Class Timetable</span>
        </button>
        <button
          onClick={() => setSubTab("exam")}
          className={`flex-1 py-2.5 px-4 rounded-xl text-xs md:text-sm font-semibold transition-all flex items-center justify-center gap-2 cursor-pointer ${
            subTab === "exam"
              ? "bg-purple-600 text-white shadow-md shadow-purple-500/10"
              : "text-slate-600 dark:text-slate-400 hover:bg-slate-200/50 dark:hover:bg-slate-700/50"
          }`}
        >
          <ClipboardCheck size={15} />
          <span>Exams & Rules</span>
        </button>
      </div>

      {subTab === "class" ? (
        <div className="space-y-6">
          {/* Controls Panel */}
          <div className="bg-purple-50/40 dark:bg-slate-800/30 p-5 rounded-3xl border border-purple-100/30 dark:border-slate-800/80 space-y-4">
            {/* Program Selection */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div>
                <h3 className="font-bold text-slate-800 dark:text-slate-200 text-sm flex items-center gap-1.5">
                  <ListFilter size={16} className="text-purple-600" />
                  Select Program & Year
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">View weekly lectures schedule by class cohort</p>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {programsList.map((prog) => (
                  <button
                    key={prog.code}
                    onClick={() => setSelectedProgram(prog.code)}
                    className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                      selectedProgram === prog.code
                        ? "bg-purple-100 border-purple-300 text-purple-800 dark:bg-purple-950/40 dark:border-purple-800 dark:text-purple-300"
                        : "bg-white border-slate-100 dark:bg-slate-900 dark:border-slate-800 text-slate-600 dark:text-slate-400"
                    }`}
                  >
                    {prog.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Day Selector */}
            <div className="pt-3 border-t border-purple-100/20 dark:border-slate-800/40 flex flex-wrap gap-2">
              {daysOfWeek.map((d) => (
                <button
                  key={d}
                  onClick={() => setSelectedDay(d)}
                  className={`flex-1 min-w-[70px] py-2 rounded-xl text-xs font-medium transition-all cursor-pointer ${
                    selectedDay === d
                      ? "bg-purple-600 text-white shadow-sm"
                      : "bg-purple-50/50 hover:bg-purple-100/50 text-purple-950 dark:bg-slate-800/50 dark:text-slate-300 dark:hover:bg-slate-800"
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          {/* Timeline Cards */}
          <div className="space-y-3">
            <h4 className="font-bold text-slate-700 dark:text-slate-300 text-xs uppercase tracking-wider pl-1">
              Lectures on {selectedDay} ({selectedProgram})
            </h4>

            {currentDayData && currentDayData.classes.length > 0 ? (
              <div className="space-y-4">
                {currentDayData.classes.map((cls, idx) => (
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    key={idx}
                    className="p-5 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 rounded-3xl shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4"
                  >
                    <div className="flex items-start md:items-center gap-4">
                      {/* Time slot tag */}
                      <div className="p-3 bg-purple-50 dark:bg-purple-950/20 text-purple-700 dark:text-purple-300 rounded-2xl flex flex-col items-center justify-center min-w-[110px] text-center border border-purple-100/30">
                        <Clock size={14} className="mb-1" />
                        <span className="text-[10px] font-bold tracking-tight">{cls.time}</span>
                      </div>

                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold px-2 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-md uppercase">
                            {cls.courseCode}
                          </span>
                          <h5 className="font-bold text-slate-800 dark:text-slate-200 text-sm md:text-base">
                            {cls.courseName}
                          </h5>
                        </div>
                        <div className="flex flex-wrap items-center gap-y-1 gap-x-4 text-xs text-slate-500 dark:text-slate-400 pt-0.5">
                          <span className="flex items-center gap-1">
                            <User size={13} className="text-purple-500" />
                            {cls.lecturer}
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin size={13} className="text-purple-500" />
                            {cls.room}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Ask AI Helper */}
                    <button
                      onClick={() => onAskAI(`What is covered in the course ${cls.courseCode} (${cls.courseName})? Who teaches it and what materials should I study?`)}
                      className="text-xs text-purple-600 dark:text-purple-400 font-bold hover:underline self-end md:self-auto cursor-pointer"
                    >
                      Ask AI syllabus details &rarr;
                    </button>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="py-12 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/60 rounded-3xl text-center text-slate-400 dark:text-slate-500 text-sm">
                No lectures scheduled for {selectedDay}. Enjoy your private study time!
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Exam Schedules */}
          <div className="space-y-4">
            <h3 className="font-bold text-slate-800 dark:text-slate-200 text-base flex items-center gap-2">
              <Calendar size={18} className="text-purple-600" />
              Proposed Exams Slots
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {examScheduleData.map((sch, idx) => (
                <div
                  key={idx}
                  className="p-4 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 rounded-2xl shadow-sm space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold px-2 py-0.5 bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300 rounded uppercase">
                      {sch.courseCode}
                    </span>
                    <span className="text-xs text-slate-400 font-medium">{sch.date}</span>
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 dark:text-slate-200 text-sm">{sch.courseName}</h4>
                  </div>
                  <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 pt-1 border-t border-slate-50 dark:border-slate-800/50">
                    <span className="flex items-center gap-1">
                      <Clock size={12} />
                      {sch.time}
                    </span>
                    <span className="flex items-center gap-1 font-semibold text-slate-700 dark:text-slate-300">
                      <MapPin size={12} className="text-purple-500" />
                      {sch.venue}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Exam Rules card */}
          <div className="bg-amber-50/40 dark:bg-amber-950/10 border border-amber-200/40 dark:border-amber-900/30 p-5 rounded-3xl space-y-4">
            <h3 className="font-bold text-amber-900 dark:text-amber-400 text-base flex items-center gap-2">
              <AlertTriangle size={18} className="text-amber-600" />
              TTU Examination Regulations
            </h3>

            <div className="space-y-3">
              {examRules.map((rule, idx) => (
                <div key={idx} className="flex gap-3 text-xs leading-relaxed">
                  <ShieldCheck size={14} className="text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-amber-950 dark:text-amber-300">{rule.rule}</h4>
                    <p className="text-amber-900/80 dark:text-amber-400/80 mt-0.5">{rule.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
