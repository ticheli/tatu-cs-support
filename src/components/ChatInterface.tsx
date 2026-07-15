import React, { useState, useRef, useEffect } from "react";
import { Send, Bot, User, RefreshCw, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface Message {
  role: "user" | "assistant";
  content: string;
}

interface ChatInterfaceProps {
  onAskAboutTeacher?: (teacherName: string) => void;
  triggerQuery?: string | null;
}

export default function ChatInterface({ onAskAboutTeacher, triggerQuery }: ChatInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Welcome to the Department of Computer Science, Tamale Technical University (TaTU). How may I assist you today?"
    }
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  useEffect(() => {
    if (triggerQuery) {
      handleSendMessage(triggerQuery);
    }
  }, [triggerQuery]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim()) return;
    setError(null);
    setInput("");
    setIsLoading(true);

    const userMessage: Message = { role: "user", content: textToSend };
    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: updatedMessages }),
      });

      let data: any;
      try {
        data = await response.json();
      } catch (jsonErr) {
        // Response is not valid JSON
      }

      if (!response.ok) {
        const errorMsg = data?.error || `Server responded with status ${response.status}. Please try again shortly.`;
        throw new Error(errorMsg);
      }

      if (data?.error) {
        throw new Error(data.error);
      }

      setMessages((prev) => [...prev, { role: "assistant", content: data.reply }]);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Something went wrong. Please check your internet connection and try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setMessages([
      {
        role: "assistant",
        content: "How can I assist you today? You can ask me"
      }
    ]);
    setError(null);
  };

  // Simple Markdown-style parser for formatting bullets, bold text, and numbered lists in a clean Material theme
  const renderMessageContent = (content: string) => {
    const lines = content.split("\n");
    return lines.map((line, i) => {
      // Bold text formatting **text**
      let formattedText: React.ReactNode = line;
      const boldRegex = /\*\*(.*?)\*\*/g;
      if (boldRegex.test(line)) {
        const parts = line.split(boldRegex);
        formattedText = parts.map((part, index) => {
          if (index % 2 === 1) {
            return <strong key={index} className="font-semibold text-purple-950 dark:text-purple-300">{part}</strong>;
          }
          return part;
        });
      }

      // Check for bullet list
      if (line.trim().startsWith("- ") || line.trim().startsWith("* ")) {
        return (
          <li key={i} className="ml-4 list-disc text-sm my-1 leading-relaxed">
            {line.replace(/^[-*]\s+/, "")}
          </li>
        );
      }

      // Check for numbered list
      const numRegex = /^(\d+)\.\s+/;
      if (numRegex.test(line.trim())) {
        return (
          <li key={i} className="ml-5 list-decimal text-sm my-1 leading-relaxed">
            {formattedText}
          </li>
        );
      }

      // Empty line -> break
      if (!line.trim()) {
        return <div key={i} className="h-2" />;
      }

      return (
        <p key={i} className="text-sm my-1 leading-relaxed">
          {formattedText}
        </p>
      );
    });
  };

  return (
    <div id="chat-interface-wrapper" className="flex flex-col h-full bg-white dark:bg-slate-900 rounded-3xl overflow-hidden shadow-sm border border-[#e1e2ec] dark:border-slate-800">
      {/* Chat Header */}
      <div className="bg-[#f3f4ff] dark:bg-slate-800/80 px-5 py-4 flex justify-end items-center border-b border-[#e1e2ec] dark:border-slate-800">
        <button
          onClick={handleReset}
          className="p-2 text-slate-500 hover:text-[#6750a4] hover:bg-[#e8def8] dark:hover:bg-slate-800 rounded-full transition-colors cursor-pointer"
          title="Reset Chat History"
        >
          <RefreshCw size={16} />
        </button>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto p-3.5 md:p-6 space-y-3.5 md:space-y-4 max-h-[65vh] md:max-h-[65vh]">
        <AnimatePresence initial={false}>
          {messages.map((msg, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className={`flex gap-2.5 md:gap-3 max-w-[92%] md:max-w-[85%] ${msg.role === "user" ? "ml-auto flex-row-reverse" : ""}`}
            >
              <div
                className={`w-7 h-7 md:w-8 md:h-8 rounded-full flex items-center justify-center shrink-0 shadow-sm text-xs ${
                  msg.role === "user"
                    ? "bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300"
                    : "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                }`}
              >
                {msg.role === "user" ? <User size={13} /> : <Bot size={13} />}
              </div>
              <div className="flex flex-col">
                <div
                  className={`px-3.5 py-2.5 md:px-4 md:py-3 rounded-2xl font-medium ${
                    msg.role === "user"
                      ? "bg-[#6750a4] text-white rounded-tr-none"
                      : "bg-[#f3f4ff] text-[#1c1b1f] dark:bg-slate-800 dark:text-slate-200 rounded-tl-none border border-[#e1e2ec] dark:border-slate-800"
                  }`}
                >
                  <ul className="list-inside">{renderMessageContent(msg.content)}</ul>
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mt-1 px-1 self-end">
                  {msg.role === "user" ? "You" : "TaTU CS"}
                </span>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {isLoading && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex gap-2.5 md:gap-3 max-w-[92%] md:max-w-[85%]"
          >
            <div className="w-7 h-7 md:w-8 md:h-8 rounded-full bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 flex items-center justify-center shrink-0">
              <Bot size={13} />
            </div>
            <div className="bg-[#f3f4ff] dark:bg-slate-800 px-3.5 py-2.5 rounded-2xl rounded-tl-none border border-[#e1e2ec] dark:border-slate-800 flex items-center gap-1.5">
              <span className="w-2 h-2 bg-[#6750a4] rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></span>
              <span className="w-2 h-2 bg-[#6750a4] rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></span>
              <span className="w-2 h-2 bg-[#6750a4] rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></span>
            </div>
          </motion.div>
        )}

        {error && (
          <div className="bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900/30 text-red-700 dark:text-red-400 p-3 rounded-xl flex items-center gap-2.5 text-xs">
            <AlertCircle size={16} className="shrink-0" />
            <div className="flex-1 font-bold">{error}</div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSendMessage(input);
        }}
        className="p-3 md:p-4 border-t border-[#e1e2ec] dark:border-slate-800/80 bg-white dark:bg-slate-900 flex gap-2"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask TaTU CS ..."
          className="flex-1 bg-[#f3f4ff] dark:bg-slate-800 text-[#1c1b1f] dark:text-slate-200 text-sm px-4 py-3 rounded-2xl border border-[#e1e2ec] dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-[#6750a4] font-medium"
          disabled={isLoading}
        />
        <button
          type="submit"
          disabled={isLoading || !input.trim()}
          className="w-12 h-12 rounded-2xl bg-[#6750a4] hover:bg-[#533f8a] disabled:bg-purple-300 text-white flex items-center justify-center transition-colors shadow-sm cursor-pointer shadow-[#6750a4]/10 shrink-0"
        >
          <Send size={16} />
        </button>
      </form>
    </div>
  );
}
