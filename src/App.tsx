import React, { useState } from "react";
import ChatInterface from "./components/ChatInterface";

type ThemeType = "royal" | "emerald";

export default function App() {
  const [theme, setTheme] = useState<ThemeType>("royal");

  // Helper theme-builder mapping for Bold Typography dynamic styles
  const getThemeColors = () => {
    switch (theme) {
      case "emerald":
        return {
          primary: "bg-[#00875a] hover:bg-[#006f49] text-white",
          primaryText: "text-[#00875a] dark:text-emerald-400",
          primaryBorder: "border-[#d4f1e6] dark:border-emerald-950/40",
          primaryBg: "bg-[#eefbf5] dark:bg-emerald-950/20",
          accentBadge: "bg-[#00875a] text-white",
          pillActive: "bg-[#d4f1e6] text-[#003822] dark:bg-emerald-900/40 dark:text-emerald-200",
          gradient: "from-[#00875a] to-[#005c3e]",
          glow: "shadow-[#00875a]/10"
        };
      case "royal":
      default:
        return {
          primary: "bg-[#6750a4] hover:bg-[#533f8a] text-white",
          primaryText: "text-[#6750a4] dark:text-purple-300",
          primaryBorder: "border-[#e1e2ec] dark:border-purple-950/40",
          primaryBg: "bg-[#f3f4ff] dark:bg-[#1c1b22]",
          accentBadge: "bg-[#6750a4] text-white",
          pillActive: "bg-[#e8def8] text-[#1d192b] dark:bg-purple-900/40 dark:text-purple-200",
          gradient: "from-[#6750a4] to-[#4f378b]",
          glow: "shadow-[#6750a4]/15"
        };
    }
  };

  const colors = getThemeColors();

  return (
    <div className="min-h-screen bg-[#f8f9ff] dark:bg-slate-950 flex flex-col transition-colors duration-200">
      
      {/* Dynamic Top Appbar (Bold Typography Theme styling) */}
      <header className="bg-white/95 dark:bg-slate-900/95 backdrop-blur-md sticky top-0 z-40 border-b border-[#e1e2ec] dark:border-slate-800 px-4 md:px-8 py-4 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-3.5">
          {/* Logo badge with bold typography */}
          <div className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${colors.gradient} flex items-center justify-center text-white font-black text-lg shadow-md ${colors.glow} tracking-tighter uppercase`}>
            CS
          </div>
          <div>
            <h1 className="font-black text-[#6750a4] dark:text-purple-300 text-lg md:text-2xl tracking-tighter leading-none uppercase flex items-center gap-2">
              CS TaTU
              <span className="text-[9px] font-extrabold tracking-widest px-2.5 py-0.5 bg-[#e8def8] text-[#1c1b1f] rounded-lg">Support</span>
            </h1>
            <p className="text-[9px] text-[#1c1b1f] dark:text-slate-400 font-extrabold tracking-[0.2em] uppercase mt-1 opacity-75">Tamale Technical University • Ghana</p>
          </div>
        </div>

        {/* Dynamic theme selector + Profile */}
        <div className="flex items-center gap-3">
          {/* Palette selector pill */}
          <div className="bg-[#f3f4ff] dark:bg-slate-800 p-1.5 rounded-full flex gap-1.5 border border-[#e1e2ec] dark:border-slate-850">
            {(["royal", "emerald"] as ThemeType[]).map((col) => (
              <button
                key={col}
                onClick={() => setTheme(col)}
                className={`w-5 h-5 rounded-full border-2 cursor-pointer transition-transform ${
                  col === "royal"
                    ? "bg-[#6750a4] border-purple-200"
                    : "bg-[#00875a] border-teal-200"
                } ${theme === col ? "scale-110 border-slate-900 ring-2 ring-white" : "border-transparent"}`}
                title={`Switch to ${col} theme`}
              />
            ))}
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-4xl w-full mx-auto px-2 py-3 md:p-6 lg:p-8 flex flex-col gap-4 md:gap-6">
        
        {/* Central Chat Interface with custom styling */}
        <section className="flex-1 min-h-[550px] flex flex-col">
          <ChatInterface onAskAboutTeacher={() => {}} triggerQuery={null} />
        </section>
      </main>
    </div>
  );
}
