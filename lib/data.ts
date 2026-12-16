export type Course = {
  id: string; title: string; klass: string;
  category: "Secondary" | "Class XI" | "Class XII" | "Commerce" | "Degree" | "Board";
  tags: string[]; description: string; outcomes: string[]; syllabus: string[];
  level: string; accent: string; fee: number;
};
const c = (id:string,title:string,klass:string,category:Course["category"],tags:string[],description:string,outcomes:string[],syllabus:string[],level:string,accent:string,fee:number):Course =>
  ({id,title,klass,category,tags,description,outcomes,syllabus,level,accent,fee});

export const courses: Course[] = [
  c("class-9-commercial-studies","Class IX — Commercial Studies & Commerce Foundation","Class 9","Secondary",["Secondary","Board","Commerce"],
    "Your first step into commerce: how businesses work, trade and marketing basics, and the language of accounts — built strong in Class IX (ICSE, CBSE & NIOS) before board year.",
    ["Strong commerce basics","Chapter-wise clarity","Confidence for Class X boards"],
    ["Commercial Studies","Introduction to Accounting","Business Organisations","Trade & Commerce Basics","Project Guidance"],
    "Secondary · Class IX · ICSE · CBSE · NIOS","#14337F",1000),
  c("class-10-commercial-studies","Class X — Commercial Studies (ICSE, CBSE & NIOS)","Class 10","Secondary",["Secondary","Board","Commerce"],
    "Class X board year, handled chapter by chapter: Commercial Studies concepts, project guidance, board-pattern answers and revision tests for ICSE, CBSE & NIOS.",
    ["Board-pattern answer writing","Project and exam guidance","Revision system before boards"],
    ["Commercial Studies","Accounting Basics","Marketing & Advertising","Consumer Protection","Previous-Year Questions"],
    "Secondary · Class X · ICSE · CBSE · NIOS","#C9A227",1000),
  c("class-11-commerce","Class XI Commerce — Accountancy, Business Studies & Economics","Class 11","Class XI",["Class XI","Commerce","Board"],
    "The big commerce jump, made manageable: journal entries to trial balance, business organisations to microeconomics — Accountancy, Business Studies and Economics with Mr. Avishek Dam, M.Com, B.Ed (ISC, CBSE & NIOS).",
    ["Concept clarity from day one","Numerical practice in Accountancy","Weekly doubt-solving"],
    ["Accountancy — Journal, Ledger & Trial Balance","Business Studies — Nature & Forms of Business","Economics — Microeconomics Basics","Commercial Mathematics Support"],
    "Intermediate · Class XI · Commerce","#0D9488",1200),
  c("class-12-commerce","Class XII Commerce — Accountancy, Business Studies & Economics","Class 12","Class XII",["Class XII","Commerce","Board"],
    "Board year with a system: partnership and company accounts, ratio and cash-flow analysis, management principles and macroeconomics — previous-year questions and full revision cycles for ISC, CBSE & NIOS.",
    ["Board-pattern answers","Previous-year question practice","Revision and mock tests"],
    ["Partnership & Company Accounts","Ratio & Cash Flow Analysis","Principles of Management","Macroeconomics & Indian Economy","Previous-Year Questions"],
    "Advanced · Class XII · Commerce","#14337F",1200),
  c("accountancy-11-12","Accountancy — Classes XI–XII","Classes 11–12","Commerce",["Class XI","Class XII","Commerce"],
    "Only accounts, all focus: journal → ledger → trial balance → financial statements, then partnership and company accounts — practised until every format is automatic and marks-ready.",
    ["Format mastery","Numerical speed and accuracy","Board readiness"],
    ["Journal & Ledger","Financial Statements","Partnership Accounts","Company Accounts","Ratio & Cash Flow"],
    "Commerce · Classes XI–XII","#0D9488",1000),
  c("business-economics-11-12","Business Studies & Economics — Classes XI–XII","Classes 11–12","Commerce",["Class XI","Class XII","Commerce"],
    "Theory that sticks: management and marketing through real business examples, Economics with graphs drawn and explained — structured notes and board-pattern answers.",
    ["Concept clarity","Graph and diagram practice","Revision system"],
    ["Principles of Management","Marketing & Finance","Microeconomics","Macroeconomics","Indian Economic Development"],
    "Commerce · Classes XI–XII","#14337F",1000),
  c("bcom","B.Com — Commerce Degree Support","B.Com","Degree",["Degree","Commerce"],
    "Degree commerce without the panic: financial and cost accounting, taxation basics, business law and finance — semester-wise guidance and examination preparation.",
    ["Semester examination readiness","Accounting and finance clarity","Personal guidance"],
    ["Financial Accounting","Cost & Management Accounting","Income Tax Basics","Business Law","Financial Management"],
    "Degree · B.Com","#C9A227",1500),
  c("bba","BBA — Management Degree Support","BBA","Degree",["Degree","Commerce"],
    "Management degree, explained simply: principles of management, marketing, finance and business communication — with project guidance and examination-focused revision.",
    ["Management concept clarity","Examination preparation","Project guidance"],
    ["Principles of Management","Marketing Management","Financial Management","Business Communication","Project Guidance"],
    "Degree · BBA","#14337F",1500),
  c("mba","MBA — Management Support","MBA","Degree",["Degree","Commerce"],
    "Postgraduate support with structure: financial and marketing management, operations, HR and business research — guidance for examinations, assignments and projects.",
    ["Advanced concept clarity","Assignment and project guidance","Examination preparation"],
    ["Financial Management","Marketing Management","Operations & HR Basics","Business Research","Project Guidance"],
    "Postgraduate · MBA","#0D9488",1500),
  c("board-preparation","Board Examination Preparation — ICSE, ISC, CBSE & NIOS","Classes 9–12","Board",["Board","Secondary","Class XI","Class XII"],
    "The final lap for ICSE, ISC, CBSE and NIOS commerce: answer-writing practice, previous-year questions, model tests and a personal revision plan before the examination.",
    ["Board-pattern answer writing","Model test practice","Personal revision plan"],
    ["Answer Writing Practice","Previous-Year Questions","Model Tests","Revision Planning","Doubt-Clearing Sessions"],
    "Board students · Classes IX–XII","#C9A227",1200),
];

export const filters = ["All Courses","Secondary","Class XI","Class XII","Commerce","Degree","Board Preparation"] as const;

export const faqs = [
  { q:"Which classes do you teach?", a:"Classes IX–X Commercial Studies, Classes XI–XII Accountancy, Business Studies and Economics, plus B.Com, BBA and MBA support — all taught by Mr. Avishek Dam, M.Com, B.Ed." },
  { q:"Which boards do you cover?", a:"ICSE, ISC, CBSE and NIOS. Teaching follows your school board's syllabus and examination pattern." },
  { q:"Which subjects are taught?", a:"School commerce: Commercial Studies (IX–X) and Accountancy, Business Studies & Economics (XI–XII). Degree support: accounting, finance, taxation, marketing and management for B.Com, BBA and MBA." },
  { q:"Who teaches at Commerce Insight Tutorial?", a:"Mr. Avishek Dam, M.Com, B.Ed. Students praise his clear explanations, patience, individual attention and supportive guidance in Google reviews." },
  { q:"What are the centre timings?", a:"Monday to Saturday, 9:00 AM–9:00 PM; Sunday closed. Exact batch timings for your class are confirmed on enquiry — call or WhatsApp 098044 88560." },
  { q:"What is the course fee?", a:"Indicative fees shown on this website start at ₹1,000/month and go up to ₹1,500/month, plus a one-time ₹500 admission fee. These are preview figures for the demo checkout — the final fee is confirmed personally by the centre before admission." },
  { q:"How can I enrol?", a:"Tap Enroll Now on your course to read the course details and preview the demo checkout (PhonePe, Google Pay, UPI or card — no real charge and nothing is stored). Final admission and fee are confirmed by the centre; you can also enquire on WhatsApp at 098044 88560." },
  { q:"Where is the centre located?", a:"1, Sodepur Road, Bankimpally, South Bankimpally, Madhyamgram, Kolkata, West Bengal 700129. Tap Get Directions on Google Maps in the contact section." },
  { q:"How can parents contact the centre?", a:"Parents can call or WhatsApp 098044 88560, or use the admission enquiry form on this page. The centre is open Monday to Saturday, 9:00 AM–9:00 PM." },
  { q:"How is Commerce Insight Tutorial rated?", a:"Commerce Insight Tutorial is rated 5.0 on Google with 290 reviews from commerce students in Madhyamgram. Its motto is Strive for Excellence." },
];

export const gallery = [
  { src:"/images/real-gallery-students.jpg?v=20261216-4", label:"Commerce students learning together", category:"Students" },
  { src:"/images/real-gallery-group.jpg?v=20261216-4", label:"The Commerce Insight student family", category:"Events" },
  { src:"/images/real-gallery-achievements.jpg?v=20261216-4", label:"Certificates, books & commerce achievements", category:"Achievements" },
  { src:"/images/real-gallery-signboard.jpg?v=20261216-4", label:"Commerce Insight Tutorial, Madhyamgram", category:"Events" },
  { src:"/images/real-gallery-centre.jpg?v=20261216-4", label:"Inside the Madhyamgram centre", category:"Students" },
];

export const googleReviews = [
  { name:"SSK Hits", when:"Commerce student", text:"One of the best coaching centre.. One of the best knowledgeable teacher. Best tutorial house for commerce aspirants." },
  { name:"Soumily Bose", when:"Commerce student", text:"Great teacher indeed. Got a lot of help from him. A big thanks to him for all the help i recieved." },
  { name:"Ruma Das", when:"Commerce student", text:"Sir is very calm and good in nature. If we are not getting one chapter he makes understand that chapter again and again." },
  { name:"Kabil Dhar", when:"Commerce student", text:"Very nice tutorial. Best commerce teacher in madhyamgram." },
  { name:"Archita", when:"Commerce student", text:"Most respectful teacher Avishek sir. I am really happy to get avishek sir as my teacher." },
  { name:"Swastika Mary Roy", when:"Commerce student", text:"This place is lovely, it is a perfect tution for study commerce and other commerce subject." },
] as const;
