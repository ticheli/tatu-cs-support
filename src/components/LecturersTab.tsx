import React, { useState } from "react";
import { Search, Phone, Mail, MapPin, UserCheck, BookOpen, MessageSquareCode } from "lucide-react";
import { lecturersData, Lecturer } from "../data/departmentData";
import { motion } from "motion/react";

interface LecturersTabProps {
  onAskAI: (query: string) => void;
}

export default function LecturersTab({ onAskAI }: LecturersTabProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredLecturers = lecturersData.filter(
    (lec) =>
      lec.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lec.specialization.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lec.role.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div id="lecturers-tab-wrapper" className="space-y-6">
      {/* Search Header */}
      <div className="bg-[#f3f4ff] dark:bg-slate-900/60 p-5 rounded-3xl border border-[#e1e2ec] dark:border-slate-800 flex flex-col md:flex-row gap-4 items-center justify-between">
        <div>
          <h2 className="text-xl md:text-2xl font-black text-[#1c1b1f] dark:text-purple-100 flex items-center gap-2 uppercase tracking-tight">
            <UserCheck size={22} className="text-[#6750a4] shrink-0" />
            Lecturers Directory
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-400 font-medium">
            Official staff details, office numbers, and direct contacts for the Computer Science department
          </p>
        </div>
        
        {/* Search Input bar */}
        <div className="relative w-full md:w-72">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search name or specialty..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 pl-10 pr-4 py-2.5 rounded-2xl border border-[#e1e2ec] dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-[#6750a4] text-sm font-medium"
          />
        </div>
      </div>

      {/* Grid List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredLecturers.length > 0 ? (
          filteredLecturers.map((lec) => (
            <motion.div
              layout
              key={lec.id}
              className={`p-5 rounded-3xl border bg-white dark:bg-slate-900 transition-all shadow-sm flex flex-col justify-between ${
                lec.role === "HOD"
                  ? "border-[#6750a4] ring-2 ring-[#e8def8] dark:ring-purple-950/30"
                  : "border-[#e1e2ec] dark:border-slate-800"
              }`}
            >
              <div>
                {/* Header with Avatar and badges */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-[#f3f4ff] dark:bg-purple-900/30 text-[#6750a4] dark:text-purple-300 flex items-center justify-center font-black text-lg shadow-inner">
                      {lec.name
                        .replace(/(PROFESSOR\.|DR\.|MR\.|Mr\.)/g, "")
                        .trim()
                        .charAt(0)}
                    </div>
                    <div>
                      <h3 className="font-black text-[#1c1b1f] dark:text-slate-200 text-sm md:text-base leading-tight uppercase tracking-tight">
                        {lec.name}
                      </h3>
                      <p className="text-[10px] text-[#6750a4] dark:text-purple-400 font-extrabold uppercase tracking-wider mt-1">{lec.title}</p>
                    </div>
                  </div>
                  {lec.role === "HOD" && (
                    <span className="text-[9px] font-black uppercase tracking-widest bg-[#6750a4] text-white px-2.5 py-1 rounded-lg">
                      HOD
                    </span>
                  )}
                </div>

                {/* Body details */}
                <div className="mt-4 space-y-2.5 text-xs text-slate-600 dark:text-slate-400 font-medium">
                  <div className="flex items-start gap-2.5">
                    <MapPin size={14} className="text-[#6750a4] shrink-0 mt-0.5" />
                    <span>{lec.office}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <BookOpen size={14} className="text-[#6750a4] shrink-0" />
                    <span className="italic">{lec.specialization}</span>
                  </div>
                </div>
              </div>

              {/* Action contacts footer */}
              <div className="mt-5 pt-4 border-t border-[#e1e2ec] dark:border-slate-800/50 flex flex-wrap items-center justify-between gap-2">
                <div className="flex gap-1.5">
                  <a
                    href={`tel:${lec.phone}`}
                    className="flex items-center gap-1.5 bg-[#f3f4ff] hover:bg-[#e8def8] text-[#1c1b1f] dark:bg-green-950/20 dark:text-green-400 px-3 py-1.5 rounded-full transition-colors font-bold text-xs border border-[#e1e2ec] cursor-pointer"
                  >
                    <Phone size={12} className="text-[#6750a4]" />
                    <span>{lec.phone}</span>
                  </a>
                  <a
                    href={`mailto:${lec.email}`}
                    className="flex items-center justify-center bg-[#f3f4ff] hover:bg-[#e8def8] text-[#1c1b1f] dark:bg-blue-950/20 dark:text-blue-400 p-2 rounded-full transition-colors border border-[#e1e2ec] cursor-pointer"
                    title={`Email ${lec.name}`}
                  >
                    <Mail size={12} className="text-[#6750a4]" />
                  </a>
                </div>

                <button
                  onClick={() => onAskAI(`Tell me more about the lecturer ${lec.name}, their background, where to find them, and how to reach them.`)}
                  className="flex items-center gap-1 text-[9px] font-black uppercase tracking-widest text-[#1c1b1f] hover:text-[#6750a4] bg-[#f3f4ff] hover:bg-[#e8def8] dark:bg-purple-950/40 dark:text-purple-300 px-3 py-1.5 rounded-full transition-all border border-[#e1e2ec] cursor-pointer"
                >
                  <MessageSquareCode size={12} className="text-[#6750a4]" />
                  <span>Ask AI Profile</span>
                </button>
              </div>
            </motion.div>
          ))
        ) : (
          <div className="col-span-full py-12 text-center text-slate-400 dark:text-slate-500 text-sm">
            No lecturers found matching your search.
          </div>
        )}
      </div>
    </div>
  );
}
