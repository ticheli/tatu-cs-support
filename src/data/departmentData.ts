export interface Lecturer {
  id: string;
  name: string;
  title: string;
  role: string;
  phone: string;
  email: string;
  office: string;
  specialization: string;
}

export interface ProgramDetails {
  name: string;
  code: string;
  duration: string;
  prerequisites: {
    wassce: string[];
    other?: string[];
  };
  graduationRequirements: string[];
}

export interface TimetableEntry {
  courseCode: string;
  courseName: string;
  lecturer: string;
  time: string;
  room: string;
}

export interface DaySchedule {
  day: string;
  classes: TimetableEntry[];
}

export interface ProgramTimetable {
  programCode: string; // e.g. HND-1, BTECH-3
  timetable: DaySchedule[];
}

export interface FAQ {
  category: string;
  question: string;
  answer: string;
}

export interface ExamRule {
  rule: string;
  detail: string;
}

export const lecturersData: Lecturer[] = [
  {
    id: "hod_nawusu",
    name: "DR. YAKUBU ABDUL WAHAB NAWUSU",
    title: "Head of Department (HoD) & Senior Lecturer",
    role: "HOD",
    phone: "0246392966",
    email: "y.nawusu@ttu.edu.gh",
    office: "CS Block, Ground Floor, Room 1 (HoD Office)",
    specialization: "Database Management Systems, Software Engineering"
  },
  {
    id: "pasiba",
    name: "DR. ABEO TIMOTHY APASIBA",
    title: "Senior Lecturer",
    role: "Lecturer",
    phone: "0249227026",
    email: "t.apasiba@ttu.edu.gh",
    office: "CS Block, First Floor, Room 5",
    specialization: "Artificial Intelligence, Data Structures & Algorithms"
  },
  {
    id: "danaa",
    name: "PROFESSOR ABUKARI AZIZ DANAA",
    title: "Associate Professor",
    role: "Professor",
    phone: "0245189162",
    email: "a.danaa@ttu.edu.gh",
    office: "Main Administration, First Floor, Room 12",
    specialization: "Network Security, Wireless Communication"
  },
  {
    id: "mashud",
    name: "DR. ABUKAR ARNOLD MASHUD",
    title: "Senior Lecturer",
    role: "Lecturer",
    phone: "0244933212",
    email: "a.mashud@ttu.edu.gh",
    office: "CS Block, Ground Floor, Room 3",
    specialization: "Cybersecurity, Cloud Computing"
  },
  {
    id: "zakaria",
    name: "MR. ABUKAR ZAKARIA",
    title: "Lecturer",
    role: "Lecturer",
    phone: "0244703727",
    email: "z.abukar@ttu.edu.gh",
    office: "CS Block, First Floor, Room 8",
    specialization: "Web Technologies, Object Oriented Programming"
  },
  {
    id: "asiedu",
    name: "DR. ASIEDU DANIEL",
    title: "Senior Lecturer",
    role: "Lecturer",
    phone: "0247495457",
    email: "d.asiedu@ttu.edu.gh",
    office: "CS Block, First Floor, Room 7",
    specialization: "Human-Computer Interaction, Operating Systems"
  },
  {
    id: "jibreel",
    name: "DR. FUSEINI JIBREEL",
    title: "Senior Lecturer",
    role: "Exam coordinator",
    phone: "0547877900",
    email: "j.fuseini@ttu.edu.gh",
    office: "CS Block, Ground Floor, Room 2",
    specialization: "Computer Graphics, Digital Signal Processing"
  },
  {
    id: "gibrilla",
    name: "MR. GIBRILLA ISSAH",
    title: "Lecturer",
    role: "Lecturer",
    phone: "0244161067",
    email: "i.gibrilla@ttu.edu.gh",
    office: "CS Block, First Floor, Room 11",
    specialization: "Discrete Mathematics, Computation Theory"
  },
  {
    id: "iddrisu",
    name: "MR. IDDRISU IBRAHIM",
    title: "Lecturer",
    role: "Lecturer",
    phone: "0243186361",
    email: "i.iddrisu@ttu.edu.gh",
    office: "CS Block, Ground Floor, Room 4",
    specialization: "Software Architecture, System Analysis and Design"
  },
  {
    id: "kumangken",
    name: "PROFESSOR KUBUGA KENNEDY KUMANGKEN",
    title: "Professor",
    role: "Professor",
    phone: "0244887736",
    email: "k.kubuga@ttu.edu.gh",
    office: "Main CS Block, Ground Floor, Room 9",
    specialization: "Data Science, Machine Learning, Big Data"
  },
  {
    id: "diyawu",
    name: "PROFESSOR MUMIN DIYAWU",
    title: "Professor",
    role: "Professor",
    phone: "0206666774",
    email: "d.mumin@ttu.edu.gh",
    office: "Science Block, Ground Floor, Room 14",
    specialization: "Mathematical Foundations, Crypto Systems"
  },
  {
    id: "shiraz",
    name: "DR. SHIRAZ ISMAIL",
    title: "Senior Lecturer",
    role: "Lecturer",
    phone: "0200959495",
    email: "i.shiraz@ttu.edu.gh",
    office: "CS Block, First Floor, Room 6",
    specialization: "Embedded Systems, Mobile App Development, IoT"
  }
];

export const programsData: ProgramDetails[] = [
  {
    name: "Bachelor of Technology (BTech) in Computer Science (4-Year)",
    code: "BTECH-4Y",
    duration: "4 Years (8 Semesters)",
    prerequisites: {
      wassce: [
        "WASSCE / SSSCE Credit passes (A1-C6 / A-D) in 3 Core subjects: English Language, Core Mathematics, and Integrated Science.",
        "WASSCE / SSSCE Credit passes (A1-C6 / A-D) in 3 Elective subjects: Elective Mathematics, Physics, Chemistry, Applied Electricity, Electronics, Technical Drawing, or ICT/Computer Studies.",
        "Aggregate score must be 36 or better."
      ],
      other: [
        "A Level Applicants: 3 GCE 'A' Level credit passes including Mathematics and Physics, plus 5 GCE 'O' Level credits including English and Mathematics.",
        "Mature Applicants: Must be 25 years or older, provide proof of age, and pass the TTU Entrance Examinations (English, Mathematics, and General Paper)."
      ]
    },
    graduationRequirements: [
      "Accumulate a minimum of 144 credit hours over 8 semesters.",
      "Achieve a Cumulative Grade Point Average (CGPA) of at least 1.50.",
      "Pass all Core, Departmental, and General University courses.",
      "Successful completion and submission of the Final Year Capstone Project & Thesis (graded with Oral Defense).",
      "Successful completion of 2 separate Industrial Attachment (Internship) phases with graded reports."
    ]
  },
  {
    name: "Bachelor of Technology (BTech) in Computer Science (Top-Up)",
    code: "BTECH-TU",
    duration: "2 Years (4 Semesters)",
    prerequisites: {
      wassce: [
        "Applicants must possess a Higher National Diploma (HND) in Computer Science, Information Technology, Computer Engineering, or a highly related discipline.",
        "A minimum of Second Class Lower Division is generally required."
      ],
      other: [
        "Third Class HND graduates must have at least 2 years of relevant post-HND industrial work experience and pass a department interview."
      ]
    },
    graduationRequirements: [
      "Accumulate a minimum of 72 credit hours over 4 semesters.",
      "Achieve a Cumulative Grade Point Average (CGPA) of at least 1.50.",
      "Pass all Core, Departmental, and Seminar courses.",
      "Successful completion and defense of the BTech Project."
    ]
  },
  {
    name: "Higher National Diploma (HND) in Computer Science",
    code: "HND-CS",
    duration: "3 Years (6 Semesters)",
    prerequisites: {
      wassce: [
        "WASSCE Credits: Passes (A1-D7 / A-D) in Core English, Core Mathematics, and Integrated Science.",
        "Electives: Credit passes (A1-C6 / A-D) in any 3 elective science/technical subjects (e.g., Elective Maths, Physics, Chemistry, ICT, Applied Electricity).",
        "Total aggregate should be 36 or better for direct entry."
      ],
      other: [
        "Technical School (CTVET) Certificate II: Credit passes in English, Mathematics, and Science plus 3 elective technical/ICT courses.",
        "Mature Entry: Must be 25 years old at the time of application, and pass the TTU mature entry exam."
      ]
    },
    graduationRequirements: [
      "Accumulate a minimum of 110-120 credit hours over 6 semesters.",
      "Achieve a Cumulative Grade Point Average (CGPA) of at least 1.50.",
      "Successful completion of Industrial Attachment (Internship) with defense.",
      "Clear all trailing courses (no outstanding 'F' grades)."
    ]
  },
  {
    name: "MTech. Cyber Security (Research)",
    code: "MTECH-CY",
    duration: "2 Years (4 Semesters) - Research-focused",
    prerequisites: {
      wassce: [],
      other: [
        "Good First degree in related field of study (2nd class lower or better) from an accredited University."
      ]
    },
    graduationRequirements: [
      "Accumulate all required postgraduate course credits.",
      "Successful proposal presentation and defense.",
      "Research seminar presentations and publication drafts.",
      "Successful defense of an MTech Research Thesis / Dissertation."
    ]
  },
  {
    name: "MTech. Artificial Intelligence (Research)",
    code: "MTECH-AI",
    duration: "2 Years (4 Semesters) - Research-focused",
    prerequisites: {
      wassce: [],
      other: [
        "Good First degree in related field of study (2nd class lower or better) from an accredited University."
      ]
    },
    graduationRequirements: [
      "Accumulate all required postgraduate course credits.",
      "Successful proposal presentation and defense.",
      "Research seminar presentations and publication drafts.",
      "Successful defense of an MTech Research Thesis / Dissertation."
    ]
  },
  {
    name: "MTech. Information Technology (Research)",
    code: "MTECH-IT",
    duration: "2 Years (4 Semesters) - Research-focused",
    prerequisites: {
      wassce: [],
      other: [
        "Good First degree in related field of study (2nd class lower or better) from an accredited University."
      ]
    },
    graduationRequirements: [
      "Accumulate all required postgraduate course credits.",
      "Successful proposal presentation and defense.",
      "Research seminar presentations and publication drafts.",
      "Successful defense of an MTech Research Thesis / Dissertation."
    ]
  }
];

export const courseRegistrationSteps = [
  {
    step: 1,
    title: "Fee Payment & Financial Clearance",
    description: "Pay at least 60% of your semester fees at any designated bank (GCB Bank, Zenith Bank, ADB, or National Investment Bank) using your unique Student ID. Keep the receipt safe."
  },
  {
    step: 2,
    title: "Retrieve Login Credentials",
    description: "Ensure your account is active. New students get portal credentials upon admission, while continuing students use their existing logins at the TTU Academic Portal."
  },
  {
    step: 3,
    title: "Access Student Portal",
    description: "Visit the TTU Student Portal (https://portal.ttu.edu.gh) and log in using your student index number and secure password."
  },
  {
    step: 4,
    title: "Course Selection",
    description: "Navigate to the 'Course Registration' menu. The system will pre-load standard courses for your program and level. Select any electives if required by the syllabus."
  },
  {
    step: 5,
    title: "Submit and Print Registration Forms",
    description: "Review and confirm your selected courses. Click 'Register'. Download and print three (3) copies of the Course Registration Form."
  },
  {
    step: 6,
    title: "HOD Endorsement & Confirmation",
    description: "Submit the printed registration forms to the Computer Science Department Office. Dr. Yakubu Abdul Wahab Nawusu (HOD) or your level advisor will sign and stamp them to finalize your registration."
  }
];

export const timetablesData: ProgramTimetable[] = [
  {
    programCode: "HND-1",
    timetable: [
      {
        day: "Monday",
        classes: [
          { courseCode: "COMS-101", courseName: "Introduction to Computing", lecturer: "Mr. ABUKAR ZAKARIA", time: "08:00 AM - 10:00 AM", room: "CS Lab 1" },
          { courseCode: "MATH-111", courseName: "Algebra & Trigonometry", lecturer: "MR. GIBRILLA ISSAH", time: "10:30 AM - 12:30 PM", room: "LH 5" }
        ]
      },
      {
        day: "Tuesday",
        classes: [
          { courseCode: "COMS-103", courseName: "Programming in C++", lecturer: "DR. ABEO TIMOTHY APASIBA", time: "10:00 AM - 01:00 PM", room: "CS Lab 2" }
        ]
      },
      {
        day: "Wednesday",
        classes: [
          { courseCode: "COMS-105", courseName: "Digital Electronics", lecturer: "DR. FUSEINI JIBREEL", time: "08:00 AM - 10:00 AM", room: "LH 2" },
          { courseCode: "ENGL-101", courseName: "Communication Skills I", lecturer: "Liberal Studies Faculty", time: "02:00 PM - 04:00 PM", room: "Pavilion A" }
        ]
      },
      {
        day: "Thursday",
        classes: [
          { courseCode: "MATH-111", courseName: "Algebra & Trigonometry (Tutorial)", lecturer: "MR. GIBRILLA ISSAH", time: "08:00 AM - 10:00 AM", room: "LH 5" },
          { courseCode: "COMS-101", courseName: "Introduction to Computing (Practical)", lecturer: "Mr. ABUKAR ZAKARIA", time: "11:00 AM - 01:00 PM", room: "CS Lab 1" }
        ]
      },
      {
        day: "Friday",
        classes: [
          { courseCode: "COMS-103", courseName: "C++ Programming Lab", lecturer: "DR. ABEO TIMOTHY APASIBA", time: "09:00 AM - 12:00 PM", room: "CS Lab 2" }
        ]
      }
    ]
  },
  {
    programCode: "HND-2",
    timetable: [
      {
        day: "Monday",
        classes: [
          { courseCode: "COMS-201", courseName: "Database Management Systems", lecturer: "DR. YAKUBU ABDUL WAHAB NAWUSU", time: "10:00 AM - 01:00 PM", room: "CS Lab 1" }
        ]
      },
      {
        day: "Tuesday",
        classes: [
          { courseCode: "COMS-203", courseName: "Data Structures & Algorithms", lecturer: "DR. ABEO TIMOTHY APASIBA", time: "08:00 AM - 11:00 AM", room: "LH 3" },
          { courseCode: "COMS-205", courseName: "Systems Analysis & Design", lecturer: "MR. IDDRISU IBRAHIM", time: "01:00 PM - 03:00 PM", room: "LH 3" }
        ]
      },
      {
        day: "Wednesday",
        classes: [
          { courseCode: "COMS-207", courseName: "Web Technologies I", lecturer: "Mr. ABUKAR ZAKARIA", time: "11:00 AM - 01:00 PM", room: "CS Lab 2" }
        ]
      },
      {
        day: "Thursday",
        classes: [
          { courseCode: "COMS-201", courseName: "DBMS Practicals", lecturer: "DR. YAKUBU ABDUL WAHAB NAWUSU", time: "08:00 AM - 11:00 AM", room: "CS Lab 1" },
          { courseCode: "COMS-209", courseName: "Operating Systems", lecturer: "DR. ASIEDU DANIEL", time: "02:00 PM - 04:00 PM", room: "LH 2" }
        ]
      },
      {
        day: "Friday",
        classes: [
          { courseCode: "COMS-207", courseName: "Web Technologies Lab", lecturer: "Mr. ABUKAR ZAKARIA", time: "10:00 AM - 01:00 PM", room: "CS Lab 2" }
        ]
      }
    ]
  },
  {
    programCode: "BTECH-3",
    timetable: [
      {
        day: "Monday",
        classes: [
          { courseCode: "BTEC-301", courseName: "Advanced Software Engineering", lecturer: "MR. IDDRISU IBRAHIM", time: "08:00 AM - 11:00 AM", room: "LH 8" },
          { courseCode: "BTEC-303", courseName: "Network Security & Cryptography", lecturer: "PROFESSOR ABUKARI AZIZ DANAA", time: "01:00 PM - 04:00 PM", room: "LH 8" }
        ]
      },
      {
        day: "Tuesday",
        classes: [
          { courseCode: "BTEC-305", courseName: "Artificial Intelligence & Expert Systems", lecturer: "DR. ABEO TIMOTHY APASIBA", time: "10:00 AM - 01:00 PM", room: "CS Lab 1" }
        ]
      },
      {
        day: "Wednesday",
        classes: [
          { courseCode: "BTEC-307", courseName: "Mobile Application Development", lecturer: "DR. SHIRAZ ISMAIL", time: "08:00 AM - 11:00 AM", room: "CS Lab 2" },
          { courseCode: "BTEC-309", courseName: "Research Methods", lecturer: "DR. YAKUBU ABDUL WAHAB NAWUSU", time: "02:00 PM - 04:00 PM", room: "LH 8" }
        ]
      },
      {
        day: "Thursday",
        classes: [
          { courseCode: "BTEC-307", courseName: "Mobile App Lab (Flutter/M3)", lecturer: "DR. SHIRAZ ISMAIL", time: "11:00 AM - 02:00 PM", room: "CS Lab 2" }
        ]
      },
      {
        day: "Friday",
        classes: [
          { courseCode: "BTEC-311", courseName: "Theory of Computation", lecturer: "MR. GIBRILLA ISSAH", time: "09:00 AM - 12:00 PM", room: "LH 6" }
        ]
      }
    ]
  }
];

export const examRules: ExamRule[] = [
  { rule: "Examination Hall Admission", detail: "Arrive at least 30 minutes before the scheduled exam starting time. You will not be admitted if you are more than 30 minutes late." },
  { rule: "Student Identification", detail: "You must present a valid Tamale Technical University Student ID card and your signed registration form to invigilators before entry." },
  { rule: "Prohibited Items", detail: "Mobile phones, smartwatches, programmable calculators (unless specifically allowed), notebooks, and notes are strictly prohibited inside the exam hall. Posession of these is considered a level A examination offense." },
  { rule: "Examination Offenses", detail: "Cheating, talking, whispering, exchanging materials, or copying from other students will result in an immediate fail grade, suspension, or expulsion from the university." },
  { rule: "Answer Booklet Instructions", detail: "Read all instructions carefully. Ensure your Index Number, Program, and Subject Name are written correctly. Do not write your name anywhere on the answer booklets." }
];

export const examScheduleData = [
  { courseCode: "COMS-101", courseName: "Introduction to Computing", date: "August 10, 2026", time: "09:00 AM - 12:00 PM", venue: "Great Hall" },
  { courseCode: "COMS-201", courseName: "Database Management Systems", date: "August 11, 2026", time: "01:00 PM - 04:00 PM", venue: "Pavilion A" },
  { courseCode: "BTEC-303", courseName: "Network Security & Cryptography", date: "August 13, 2026", time: "09:00 AM - 12:00 PM", venue: "LH 8" },
  { courseCode: "COMS-103", courseName: "Programming in C++", date: "August 14, 2026", time: "01:00 PM - 04:00 PM", venue: "CS Lab 1 & 2" },
  { courseCode: "BTEC-307", courseName: "Mobile Application Development", date: "August 17, 2026", time: "09:00 AM - 12:00 PM", venue: "CS Lab 2" }
];

export const faqsData: FAQ[] = [
  {
    category: "General",
    question: "Who is the Head of Department (HOD) of Computer Science?",
    answer: "The Head of Department is DR. YAKUBU ABDUL WAHAB NAWUSU. His office is located in the CS Block, Ground Floor, Room 1, and you can contact him at 0246392966 or via email at y.nawusu@ttu.edu.gh."
  },
  {
    category: "Academics",
    question: "What should I do if I trail (fail) a course?",
    answer: "If you trail a course (get an F grade), you must register and re-sit the course during the next academic year when the course is offered, or register for the re-sit/supplementary examinations usually organized before the start of a new semester. Contact Dr. Abeo Timothy Apasiba or your level advisor to arrange a study plan."
  },
  {
    category: "Academics",
    question: "How do I get an Internship/Industrial Attachment?",
    answer: "Industrial Attachment is a graduation requirement for both HND and BTech programs. You should apply for an attachment letter from the TTU Industrial Liaison Office at the end of your second year (for HND) or during designated semesters (for BTech). Submit the signed organization confirmation back to the department and complete your weekly logbook."
  },
  {
    category: "Portal",
    question: "I cannot log into the student portal. How do I fix this?",
    answer: "First, verify that your password and student index number are correct. If you still cannot log in, contact the TTU ICT Directorate or visit their support desk near the main library. Ensure your fees have been cleared as late payment may lead to portal access suspension."
  },
  {
    category: "Admissions",
    question: "Does the Computer Science department accept mature student entries?",
    answer: "Yes, TTU admits mature applicants who are 25 years or older. Applicants must submit birth certificates, show 2+ years of work experience, and pass the TTU Entrance Exams in English, Mathematics, and General Paper."
  },
  {
    category: "Admissions",
    question: "What postgraduate programs are offered, and what are the entry requirements?",
    answer: "The department offers MTech. Cyber Security (Research), MTech. Artificial Intelligence (Research), and MTech. Information Technology (Research). The entry requirements for these Master's programs are: a Good First degree in related field of study (2nd class lower or better) from an accredited University."
  },
  {
    category: "Graduation",
    question: "What CGPA do I need to graduate?",
    answer: "You need a minimum Cumulative Grade Point Average (CGPA) of 1.50 to graduate. However, keeping your CGPA above 2.00 (Second Class Lower) is highly recommended for employment and top-up admissions."
  }
];
