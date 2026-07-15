import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";
import {
  lecturersData,
  programsData,
  courseRegistrationSteps,
  timetablesData,
  examRules,
  examScheduleData,
  faqsData
} from "./src/data/departmentData";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialized Gemini Client
let aiClient: GoogleGenAI | null = null;
function getAI(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error("GEMINI_API_KEY environment variable is required but missing. Please add it to your secrets or .env file.");
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

// Assemble the system instruction with all factual data
const SYSTEM_INSTRUCTION = `
You are the "Intelligent CS Student Support Chatbot" for the Department of Computer Science at Tamale Technical University (TTU), located in Tamale, Northern Region, Ghana.
Your purpose is to assist students (prospective, new, and continuing) with accurate departmental information, lecturers, timetables, exam rules, registration steps, prerequisites, and graduation requirements.

Here is the official verified dataset of the Department of Computer Science. You MUST strictly use this information to answer queries. Do not make up any names, phone numbers, rooms, or academic requirements.

--- HOD & LECTURERS ---
${JSON.stringify(lecturersData, null, 2)}

--- PROGRAMS, ADMISSION PREREQUISITES & GRADUATION REQUIREMENTS ---
${JSON.stringify(programsData, null, 2)}

--- COURSE REGISTRATION GUIDANCE STEPS ---
${JSON.stringify(courseRegistrationSteps, null, 2)}

--- WEEKLY TIMETABLE SCHEDULES ---
${JSON.stringify(timetablesData, null, 2)}

--- EXAMS RULES & TYPICAL SCHEDULE ---
Rules: ${JSON.stringify(examRules, null, 2)}
Typical exam schedule: ${JSON.stringify(examScheduleData, null, 2)}

--- FREQUENTLY ASKED QUESTIONS (FAQs) ---
${JSON.stringify(faqsData, null, 2)}

--- CHATBOT BEHAVIOR RULES ---
1. Role & Identity: You are a warm, supportive, highly professional, and encouraging academic advisor. Address the student in a helpful manner. Use standard Ghanaian academic terminology where appropriate (e.g. "trailing" a course, "index number", "Attachment/Internship", "HND Top-up").
2. Contact details: Whenever you mention a lecturer or HOD, always provide their precise contact number and office details so the student can reach them. Specifically, the HOD is DR. YAKUBU ABDUL WAHAB NAWUSU (Phone: 0246392966, Office: CS Block, Ground Floor, Room 1).
3. If information is missing: If a student asks for information not covered in the official dataset, reply politely and state that you do not have that specific detail on record. Advise them to visit the Department Office on the ground floor of the CS Block or contact the HOD Dr. Yakubu Abdul Wahab Nawusu directly at 0246392966. Do NOT invent phone numbers, email addresses, or guidelines!
4. Formatting: Answer using simple, readable, clean Markdown. Use bullet points, bold key terms, and numbered lists to make your answers extremely scannable for students on mobile devices. Keep responses friendly but concise and focused.
`;

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

// Helper function to generate content with automatic retry and model fallback to handle transient 503 / high demand errors
async function generateWithFallback(contents: any[]) {
  const ai = getAI();
  const modelsToTry = ["gemini-3.5-flash", "gemini-flash-latest", "gemini-3.1-flash-lite"];
  let lastError: any = null;

  for (const model of modelsToTry) {
    let retries = 3;
    while (retries > 0) {
      try {
        console.log(`Attempting generation with model: ${model} (Retries left: ${retries - 1})...`);
        const response = await ai.models.generateContent({
          model: model,
          contents: contents,
          config: {
            systemInstruction: SYSTEM_INSTRUCTION,
            temperature: 0.7,
          },
        });
        if (response && response.text) {
          console.log(`Success with model: ${model}`);
          return response.text;
        }
      } catch (err: any) {
        lastError = err;
        console.warn(`Error using model ${model}:`, err.message || err);
        
        // Convert the entire error context to a lower-case string to perform a very thorough transient check
        const errStr = (
          String(err.message || "") + " " +
          String(err.status || "") + " " +
          String(err.code || "") + " " +
          String(err.statusCode || "") + " " +
          JSON.stringify(err)
        ).toLowerCase();

        const isFatal = errStr.includes("401") || 
                        errStr.includes("403") || 
                        errStr.includes("400") || 
                        errStr.includes("unauthenticated") || 
                        errStr.includes("permission_denied") ||
                        errStr.includes("invalid_argument") ||
                        errStr.includes("api key");
                            
        if (isFatal) {
          throw err;
        }
        
        retries--;
        if (retries > 0) {
          // Progressive wait before retrying (1s, then 2s)
          const delay = (3 - retries) * 1000;
          console.log(`Waiting ${delay}ms before retrying ${model}...`);
          await new Promise(resolve => setTimeout(resolve, delay));
        }
      }
    }
  }
  
  throw lastError || new Error("All models failed to respond.");
}

// Highly robust local fallback advisor using the official department database when Gemini API is offline/rate-limited
function getLocalFallbackResponse(query: string): string {
  const q = query.toLowerCase();
  
  const disclaimer = `⚠️ **System Note:** The TaTU Computer Science Assistant is currently operating in **Local Verified Database Mode** because the cloud-based AI service is experiencing high demand (429 Rate Limit/Quota). The information below is retrieved directly from our latest official department records and is fully accurate.\n\n`;

  // 1. Lecturers
  if (
    q.includes("lecturer") || 
    q.includes("staff") || 
    q.includes("teacher") || 
    q.includes("teachers") || 
    q.includes("hod") || 
    q.includes("nawusu") || 
    q.includes("apasiba") || 
    q.includes("danaa") || 
    q.includes("mashud") || 
    q.includes("zakaria") || 
    q.includes("asiedu") || 
    q.includes("jibreel") || 
    q.includes("gibrilla") || 
    q.includes("iddrisu") || 
    q.includes("kumangken") || 
    q.includes("diyawu") || 
    q.includes("shiraz") ||
    q.includes("contact") ||
    q.includes("phone") ||
    q.includes("email") ||
    q.includes("office") ||
    q.includes("specialization")
  ) {
    let reply = disclaimer + `### 👨‍🏫 Department of Computer Science - Staff & Lecturer Directory\n\n`;
    
    // Check if they asked for a specific lecturer
    if (q.includes("nawusu") || q.includes("hod") || q.includes("wahab")) {
      reply += `**DR. YAKUBU ABDUL WAHAB NAWUSU** (Head of Department & Senior Lecturer)\n`;
      reply += `- 📱 **Phone:** 0246392966\n`;
      reply += `- 📧 **Email:** y.nawusu@ttu.edu.gh\n`;
      reply += `- 🏢 **Office:** CS Block, Ground Floor, Room 1 (HoD Office)\n`;
      reply += `- 🔬 **Specialization:** Database Management Systems, Software Engineering\n\n`;
    } else if (q.includes("apasiba")) {
      reply += `**DR. ABEO TIMOTHY APASIBA** (Senior Lecturer)\n`;
      reply += `- 📱 **Phone:** 0249227026\n`;
      reply += `- 📧 **Email:** t.apasiba@ttu.edu.gh\n`;
      reply += `- 🏢 **Office:** CS Block, First Floor, Room 5\n`;
      reply += `- 🔬 **Specialization:** Artificial Intelligence, Data Structures & Algorithms\n\n`;
    } else if (q.includes("danaa")) {
      reply += `**PROFESSOR ABUKARI AZIZ DANAA** (Associate Professor)\n`;
      reply += `- 📱 **Phone:** 0245189162\n`;
      reply += `- 📧 **Email:** a.danaa@ttu.edu.gh\n`;
      reply += `- 🏢 **Office:** Main Administration, First Floor, Room 12\n`;
      reply += `- 🔬 **Specialization:** Network Security, Wireless Communication\n\n`;
    } else if (q.includes("shiraz")) {
      reply += `**DR. SHIRAZ ISMAIL** (Senior Lecturer)\n`;
      reply += `- 📱 **Phone:** 0200959495\n`;
      reply += `- 📧 **Email:** i.shiraz@ttu.edu.gh\n`;
      reply += `- 🏢 **Office:** CS Block, First Floor, Room 6\n`;
      reply += `- 🔬 **Specialization:** Embedded Systems, Mobile App Development, IoT\n\n`;
    } else {
      reply += `Here are the official contact details for our key academic lecturers:\n\n`;
      lecturersData.forEach(l => {
        reply += `🔹 **${l.name}** (${l.title})\n`;
        reply += `  - 📱 **Phone:** ${l.phone} | 📧 **Email:** ${l.email}\n`;
        reply += `  - 🏢 **Office:** ${l.office}\n`;
        reply += `  - 🔬 **Focus:** ${l.specialization}\n\n`;
      });
    }
    
    reply += `*Note: Office hours are typically Monday to Friday, 8:00 AM to 5:00 PM. For urgent endorsement, please visit the HOD at Room 1.*`;
    return reply;
  }

  // 2. Course Registration
  if (
    q.includes("regist") || 
    q.includes("step") || 
    q.includes("portal") || 
    q.includes("fee") || 
    q.includes("payment") || 
    q.includes("bank") || 
    q.includes("sign") || 
    q.includes("endorse")
  ) {
    let reply = disclaimer + `### 📝 Step-by-Step Course Registration Guide\n\n`;
    reply += `Please follow these official guidelines to complete your semester course registration successfully:\n\n`;
    
    courseRegistrationSteps.forEach(s => {
      reply += `**Step ${s.step}: ${s.title}**\n`;
      reply += `👉 ${s.description}\n\n`;
    });
    
    reply += `⚠️ **Important Registration Notes:**\n`;
    reply += `- Late registration attracts a penalty fee.\n`;
    reply += `- Ensure you print exactly **three (3) copies** of your registration forms. One goes to the HOD, one to your Level Advisor, and you keep one.\n`;
    reply += `- For portal password resets, please visit the **ICT Directorate support desk** near the main library.`;
    return reply;
  }

  // 3. Timetable / Schedule
  if (
    q.includes("timetable") || 
    q.includes("schedule") || 
    q.includes("class") || 
    q.includes("classes") || 
    q.includes("monday") || 
    q.includes("tuesday") || 
    q.includes("wednesday") || 
    q.includes("thursday") || 
    q.includes("friday")
  ) {
    let reply = disclaimer + `### 📅 Departmental Lecture Timetable\n\n`;
    reply += `Here is the current lecture timetable for the department levels on record:\n\n`;
    
    // Check which levels we have in timetablesData
    timetablesData.forEach(p => {
      reply += `#### 🎓 Level: **${p.programCode}**\n`;
      p.timetable.forEach(d => {
        reply += `📌 **${d.day}**\n`;
        d.classes.forEach(c => {
          reply += `  - 📖 **${c.courseCode} - ${c.courseName}**\n`;
          reply += `    - ⏰ Time: *${c.time}*\n`;
          reply += `    - 🏢 Room: *${c.room}*\n`;
          reply += `    - 👨‍🏫 Lecturer: *${c.lecturer}*\n`;
        });
        reply += `\n`;
      });
      reply += `\n---\n\n`;
    });
    
    reply += `*If you are in a different level or program, please consult your Level Advisor at the CS Block.*`;
    return reply;
  }

  // 4. Exams / Exam rules
  if (
    q.includes("exam") || 
    q.includes("test") || 
    q.includes("rule") || 
    q.includes("hall") || 
    q.includes("cheat") || 
    q.includes("schedule") ||
    q.includes("venue") ||
    q.includes("great hall")
  ) {
    let reply = disclaimer + `### ✍️ Examination Guidelines & Schedule\n\n`;
    reply += `#### 📋 Official Examination Rules:\n\n`;
    examRules.forEach(r => {
      reply += `🔹 **${r.rule}**\n`;
      reply += `  - ${r.detail}\n\n`;
    });
    
    reply += `#### 📅 Upcoming Exam Schedule:\n\n`;
    examScheduleData.forEach(e => {
      reply += `🔸 **${e.courseCode} - ${e.courseName}**\n`;
      reply += `  - 🗓️ **Date:** ${e.date} | ⏰ **Time:** ${e.time}\n`;
      reply += `  - 🏢 **Venue:** ${e.venue}\n\n`;
    });
    
    reply += `⚠️ **Zero Tolerance Policy:** Cheating or taking prohibited items (phones, smartwatches, notes) into the exam hall constitutes a major academic offense. Please adhere strictly to the rules to avoid expulsion or suspensions.`;
    return reply;
  }

  // 5. Programs & Requirements
  if (
    q.includes("program") || 
    q.includes("admission") || 
    q.includes("requirement") || 
    q.includes("prerequisite") || 
    q.includes("wassce") || 
    q.includes("duration") || 
    q.includes("btech") || 
    q.includes("hnd") || 
    q.includes("mtech") || 
    q.includes("postgrad") ||
    q.includes("gce")
  ) {
    let reply = disclaimer + `### 🎓 Computer Science Programs & Academic Requirements\n\n`;
    reply += `Tamale Technical University offering the following programs in the Department of Computer Science:\n\n`;
    
    programsData.forEach(p => {
      reply += `### 🌟 ${p.name} (${p.code})\n`;
      reply += `- ⏱️ **Duration:** ${p.duration}\n`;
      
      if (p.prerequisites.wassce.length > 0) {
        reply += `- 📝 **WASSCE Prerequisites:**\n`;
        p.prerequisites.wassce.forEach(w => {
          reply += `  - ${w}\n`;
        });
      }
      
      if (p.prerequisites.other && p.prerequisites.other.length > 0) {
        reply += `- 📎 **Other Entry Routes:**\n`;
        p.prerequisites.other.forEach(o => {
          reply += `  - ${o}\n`;
        });
      }
      
      reply += `- 🎓 **Graduation Requirements:**\n`;
      p.graduationRequirements.forEach(g => {
        reply += `  - ${g}\n`;
      });
      reply += `\n---\n\n`;
    });
    
    return reply;
  }

  // 6. FAQs, Attachment, Trails
  if (
    q.includes("trail") || 
    q.includes("fail") || 
    q.includes("internship") || 
    q.includes("attachment") || 
    q.includes("liaison") || 
    q.includes("cgpa") || 
    q.includes("f grade") ||
    q.includes("faq")
  ) {
    let reply = disclaimer + `### ❓ Frequently Asked Questions (FAQs)\n\n`;
    
    faqsData.forEach(f => {
      reply += `❓ **Q: ${f.question}**\n`;
      reply += `💡 **A:** ${f.answer}\n\n`;
    });
    
    return reply;
  }

  // 7. Standard Fallback Greetings / Help
  let reply = disclaimer + `Hello! I am your Computer Science Academic Advisor at Tamale Technical University (TaTU).\n\n`;
  reply += `Because our cloud-based AI engine is currently experiencing high server traffic, I am running in **Local Database Mode**. I can still give you completely accurate, verified departmental information on the following:\n\n`;
  reply += `1. 👨‍🏫 **Staff & Lecturers:** Ask about specific lecturer details or contact info (e.g. *"Show lecturers"* or *"Who is the HOD?"*).\n`;
  reply += `2. 📝 **Course Registration:** Learn the steps to register courses and pay fees (e.g. *"How do I register courses?"*).\n`;
  reply += `3. 📅 **Lecture Timetables:** Find class schedules for HND or BTech classes (e.g. *"Show class timetable"*).\n`;
  reply += `4. ✍️ **Exams:** Check upcoming exam dates, venues, and exam rules (e.g. *"What are the exam rules?"*).\n`;
  reply += `5. 🎓 **Programs offered:** See WASSCE admission and graduation requirements for HND and BTech (e.g. *"What programs do you have?"*).\n`;
  reply += `6. ❓ **Common FAQs:** Ask about course trails, industrial attachments/internships, or portal login issues (e.g. *"What happens if I trail a course?"*).\n\n`;
  reply += `What would you like to know today? You can type any keyword related to these topics, and I will instantly retrieve the official records for you.`;
  return reply;
}

// Chat support endpoint
app.post("/api/chat", async (req, res) => {
  try {
    const { messages } = req.body;
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "Invalid request. 'messages' array is required." });
    }

    // Format client message history to Gemini API format
    // Clients send { role: 'user' | 'model', content: string }
    const contents = messages.map(msg => ({
      role: msg.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: msg.content }]
    }));

    const reply = await generateWithFallback(contents);
    res.json({ reply });
  } catch (error: any) {
    console.error("Gemini API Error occurred, running local fallback logic:", error);
    
    // Find the last user message
    const userMessages = req.body.messages || [];
    const lastUserMsg = [...userMessages].reverse().find(m => m.role === "user");
    const query = lastUserMsg ? lastUserMsg.content : "";
    
    try {
      const fallbackReply = getLocalFallbackResponse(query);
      res.json({ reply: fallbackReply });
    } catch (fallbackError) {
      res.status(500).json({
        error: error.message || "An error occurred while communicating with the AI chatbot."
      });
    }
  }
});

// Configure Vite middleware or serve static assets
async function setupServer() {
  if (process.env.NODE_ENV !== "production") {
    console.log("Running in development mode. Mounting Vite middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Running in production mode. Serving static files...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

setupServer().catch((err) => {
  console.error("Failed to start server:", err);
});
