import fs from 'fs';
import path from 'path';

// Helper to get absolute path to data files
const DATA_DIR = path.join(process.cwd(), 'src', 'db', 'data');

// Ensure directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// Interfaces
export interface Program {
  id: string;
  name: string;
  code: string;
  level: 'UG' | 'PG' | 'PhD' | 'Diploma';
  school: string;
  duration: string;
  description: string;
  eligibility: string;
  fees: string;
}

export interface News {
  id: string;
  title: string;
  titleTa?: string; // Tamil version
  category: 'Circular' | 'Notification' | 'Workshop' | 'Conference' | 'Event' | 'Sports';
  content: string;
  contentTa?: string;
  date: string;
  isImportant: boolean;
}

export interface Event {
  id: string;
  title: string;
  titleTa?: string;
  date: string;
  time: string;
  location: string;
  description: string;
  category: 'Academic' | 'Cultural' | 'Sports' | 'Seminar';
}

export interface Enquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  programOfInterest: string;
  message: string;
  status: 'New' | 'Contacted' | 'Closed';
  createdAt: string;
}

export interface Application {
  id: string;
  studentName: string;
  email: string;
  phone: string;
  programId: string;
  status: 'Submitted' | 'In Review' | 'Approved' | 'Rejected';
  createdAt: string;
}

export interface StudentRecord {
  studentId: string;
  name: string;
  program: string;
  school: string;
  semester: number;
  attendance: {
    subject: string;
    conducted: number;
    attended: number;
  }[];
  internalMarks: {
    subject: string;
    test1: number;
    test2: number;
    assignment: number;
    total: number;
  }[];
  timetable: {
    day: string;
    slots: { time: string; subject: string; room: string }[];
  }[];
  fees: {
    total: number;
    paid: number;
    due: number;
    history: { date: string; amount: number; reference: string }[];
  };
}

export interface FacultyRecord {
  facultyId: string;
  name: string;
  designation: string;
  school: string;
  coursesTaught: { code: string; name: string; studentsCount: number }[];
  publications: { title: string; journal: string; year: number }[];
}

export interface User {
  id: string;
  username: string;
  passwordHash: string; // for simplicity, plain text is checked but we call it passwordHash
  name: string;
  role: 'admin' | 'faculty' | 'student';
  linkedId: string; // matches studentId or facultyId
}

// Database Engine
class JsonDatabase {
  private getFilePath(collection: string) {
    return path.join(DATA_DIR, `${collection}.json`);
  }

  private readCollection<T>(collection: string, defaultData: T[] = []): T[] {
    const filePath = this.getFilePath(collection);
    if (!fs.existsSync(filePath)) {
      this.writeCollection(collection, defaultData);
      return defaultData;
    }
    try {
      const data = fs.readFileSync(filePath, 'utf8');
      return JSON.parse(data) as T[];
    } catch (e) {
      console.error(`Error reading database file ${collection}:`, e);
      return defaultData;
    }
  }

  private writeCollection<T>(collection: string, data: T[]): void {
    const filePath = this.getFilePath(collection);
    try {
      fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
    } catch (e) {
      console.error(`Error writing database file ${collection}:`, e);
    }
  }

  // API Methods
  getUsers = () => this.readCollection<User>('users', seedUsers);
  saveUsers = (users: User[]) => this.writeCollection('users', users);

  getPrograms = () => this.readCollection<Program>('programs', seedPrograms);
  savePrograms = (programs: Program[]) => this.writeCollection('programs', programs);

  getNews = () => this.readCollection<News>('news', seedNews);
  saveNews = (news: News[]) => this.writeCollection('news', news);

  getEvents = () => this.readCollection<Event>('events', seedEvents);
  saveEvents = (events: Event[]) => this.writeCollection('events', events);

  getEnquiries = () => this.readCollection<Enquiry>('enquiries', []);
  saveEnquiries = (enquiries: Enquiry[]) => this.writeCollection('enquiries', enquiries);

  getApplications = () => this.readCollection<Application>('applications', []);
  saveApplications = (apps: Application[]) => this.writeCollection('applications', apps);

  getStudentRecords = () => this.readCollection<StudentRecord>('student_records', seedStudentRecords);
  saveStudentRecords = (records: StudentRecord[]) => this.writeCollection('student_records', records);

  getFacultyRecords = () => this.readCollection<FacultyRecord>('faculty_records', seedFacultyRecords);
  saveFacultyRecords = (records: FacultyRecord[]) => this.writeCollection('faculty_records', records);
}

export const db = new JsonDatabase();

// Seed Data definition
const seedUsers: User[] = [
  { id: 'u1', username: 'admin', passwordHash: 'admin123', name: 'Super Admin', role: 'admin', linkedId: 'admin' },
  { id: 'u2', username: 'faculty', passwordHash: 'faculty123', name: 'Dr. Rajesh Kumar', role: 'faculty', linkedId: 'F1001' },
  { id: 'u3', username: 'student', passwordHash: 'student123', name: 'Amit Sharma', role: 'student', linkedId: 'S2023001' }
];

const seedPrograms: Program[] = [
  // School of Computing
  { id: 'p1', name: 'B.Tech Computer Science & Engineering', code: 'CSE-UG', level: 'UG', school: 'School of Computing', duration: '4 Years', description: 'Advanced study of algorithms, software engineering, and systems infrastructure with AI integration.', eligibility: '12th Standard with Mathematics, Physics, and Chemistry (Min 60%)', fees: 'INR 1,20,000 / Semester' },
  { id: 'p2', name: 'B.Tech Information Technology', code: 'IT-UG', level: 'UG', school: 'School of Computing', duration: '4 Years', description: 'Focuses on database systems, network engineering, and information system management.', eligibility: '12th Standard with Mathematics, Physics, and Chemistry (Min 55%)', fees: 'INR 1,10,000 / Semester' },
  { id: 'p3', name: 'M.Tech Computer Science & Engineering', code: 'CSE-PG', level: 'PG', school: 'School of Computing', duration: '2 Years', description: 'Mastery of advanced computer science paradigms, cloud computing, and big data analysis.', eligibility: 'B.E./B.Tech in CSE/IT or equivalent (Min 55% cgpa)', fees: 'INR 90,000 / Semester' },
  { id: 'p4', name: 'PhD Computer Science', code: 'CSE-PHD', level: 'PhD', school: 'School of Computing', duration: '3-5 Years', description: 'Doctoral research focused on cutting-edge computer sciences, AI, machine learning, and cryptography.', eligibility: 'Post graduation (M.E./M.Tech) in relevant disciplines (Min 60%)', fees: 'INR 50,000 / Year' },
  
  // School of Engineering
  { id: 'p5', name: 'B.Tech Electronics & Communication Engineering', code: 'ECE-UG', level: 'UG', school: 'School of Engineering', duration: '4 Years', description: 'Study of microelectronics, telecommunication systems, VLSI, and signal processing.', eligibility: '12th Standard with Mathematics, Physics, and Chemistry (Min 60%)', fees: 'INR 1,00,000 / Semester' },
  { id: 'p6', name: 'B.Tech Mechanical Engineering', code: 'ME-UG', level: 'UG', school: 'School of Engineering', duration: '4 Years', description: 'Comprehensive design, manufacturing, and mechanics concepts with modern CAD/CAM software.', eligibility: '12th Standard with Mathematics, Physics, and Chemistry (Min 55%)', fees: 'INR 90,000 / Semester' },
  
  // School of Management
  { id: 'p7', name: 'Master of Business Administration (MBA)', code: 'MBA-PG', level: 'PG', school: 'School of Management', duration: '2 Years', description: 'Elite business degree preparing students for strategic leadership in finance, marketing, and HR.', eligibility: 'Graduation in any discipline with CAT/MAT/TANCET scores (Min 50%)', fees: 'INR 1,50,000 / Semester' },
  { id: 'p8', name: 'Bachelor of Business Administration (BBA)', code: 'BBA-UG', level: 'UG', school: 'School of Management', duration: '3 Years', description: 'Foundational course in management principles, marketing, business accounting, and entrepreneurship.', eligibility: '12th Standard in any stream (Min 50%)', fees: 'INR 60,000 / Semester' },

  // School of Law
  { id: 'p9', name: 'B.A. LL.B. (Hons.)', code: 'LAW-UG5', level: 'UG', school: 'School of Law', duration: '5 Years Integrated', description: 'Dual integrated degree of Bachelor of Arts and Bachelor of Laws focusing on constitutional, civil, and criminal law.', eligibility: '12th Standard (Min 45%), CLAT or VELS Entrance Exam (VEE) scores', fees: 'INR 1,10,000 / Semester' },

  // School of Pharmacy
  { id: 'p10', name: 'Bachelor of Pharmacy (B.Pharm)', code: 'PHARM-UG', level: 'UG', school: 'School of Pharmacy', duration: '4 Years', description: 'Professional study of pharmaceutical chemistry, pharmacology, pharmacognosy, and clinical practices.', eligibility: '12th Standard with Physics, Chemistry, Biology/Mathematics (Min 50%)', fees: 'INR 85,000 / Semester' },

  // School of Aviation
  { id: 'p11', name: 'B.Sc. Aviation', code: 'AV-UG', level: 'UG', school: 'School of Aviation', duration: '3 Years', description: 'Academic course combined with practical flight training and aviation safety standards.', eligibility: '12th Standard with Physics and Mathematics (Min 50%)', fees: 'INR 1,20,000 / Semester' }
];

const seedNews: News[] = [
  {
    id: 'n1',
    title: 'Admissions Open 2026: Apply online for UG, PG and PhD Programs',
    titleTa: 'சேர்க்கை 2026: இளநிலை, முதுநிலை மற்றும் பிஎச்டி படிப்புகளுக்கு விண்ணப்பிக்கவும்',
    category: 'Notification',
    content: 'Vels University is now accepting applications for the 2026 academic year. Students can apply online through the unified admission portal. Scholarships are available for meritorious candidates.',
    contentTa: 'வேல்ஸ் பல்கலைக்கழகம் 2026 கல்வி ஆண்டிற்கான விண்ணப்பங்களை வரவேற்கிறது. மாணவர்கள் ஆன்லைன் போர்டல் மூலம் விண்ணப்பிக்கலாம்.',
    date: '2026-06-15',
    isImportant: true
  },
  {
    id: 'n2',
    title: 'Vels University Ranked among Top 100 in NIRF 2025 Rankings',
    titleTa: 'என்.ஐ.ஆர்.எஃப் தரவரிசையில் டாப் 100-இல் வேல்ஸ் பல்கலைக்கழகம்',
    category: 'Notification',
    content: 'We are proud to announce that Vels University has achieved outstanding placement and academic ranks in the NIRF National Rankings. We continue to strive for quality education.',
    contentTa: 'வேல்ஸ் பல்கலைக்கழகம் தேசிய அளவில் மிகச் சிறந்த தரவரிசையை அடைந்துள்ளது என்பதை மகிழ்ச்சியுடன் தெரிவித்துக் கொள்கிறோம்.',
    date: '2026-06-20',
    isImportant: true
  },
  {
    id: 'n3',
    title: 'National Conference on Generative AI and Web Technology',
    titleTa: 'உற்பத்தி ஏஐ மற்றும் வலைத் தொழில்நுட்பம் பற்றிய தேசிய மாநாடு',
    category: 'Conference',
    content: 'School of Computing presents a 2-day national conference on Emerging AI Trends. Guest speakers include industry researchers and technologists from Microsoft and Google.',
    contentTa: 'கம்ப்யூட்டிங் பள்ளி சார்பாக வளர்ந்து வரும் ஏஐ போக்குகள் குறித்த 2 நாள் மாநாடு.',
    date: '2026-07-10',
    isImportant: false
  },
  {
    id: 'n4',
    title: 'Important: Semester Exam Registration Circular June 2026',
    titleTa: 'முக்கிய அறிவிப்பு: செமஸ்டர் தேர்வு பதிவு ஜூன் 2026',
    category: 'Circular',
    content: 'All students are requested to complete their examination registration for the upcoming end-semester examinations by June 30th without fail.',
    contentTa: 'அனைத்து மாணவர்களும் ஜூன் 30 ஆம் தேதிக்குள் தேர்வு கட்டணப் பதிவை முடிக்க வேண்டும்.',
    date: '2026-06-22',
    isImportant: true
  }
];

const seedEvents: Event[] = [
  { id: 'e1', title: 'TechFest 2026: National Level Hackathon', titleTa: 'டெக்பெஸ்ட் 2026: தேசிய அளவிலான ஹேக்கத்தான்', date: '2026-07-15', time: '09:00 AM - 05:00 PM', location: 'Computing Block Seminar Hall', description: 'A massive 24-hour coding challenge testing student innovation on local environment problems.', category: 'Academic' },
  { id: 'e2', title: 'Aalapanai: Annual Cultural Carnival', titleTa: 'ஆலாபனை: ஆண்டு கலாச்சார விழா', date: '2026-08-05', time: '04:00 PM - 09:30 PM', location: 'Open Air Theatre (OAT)', description: 'Grand annual festival featuring music, dance, theatrical performances, and celebrity guests.', category: 'Cultural' },
  { id: 'e3', title: 'Inter-University Cricket Championship', titleTa: 'பல்கலைக்கழகங்களுக்கு இடையேயான கிரிக்கெட் போட்டி', date: '2026-07-28', time: '08:00 AM - 04:00 PM', location: 'University Sports Ground', description: 'Welcoming 16 university teams for the annual cricket gold cup.', category: 'Sports' }
];

const seedStudentRecords: StudentRecord[] = [
  {
    studentId: 'S2023001',
    name: 'Amit Sharma',
    program: 'B.Tech Computer Science & Engineering',
    school: 'School of Computing',
    semester: 6,
    attendance: [
      { subject: 'Software Engineering (CSE-301)', conducted: 40, attended: 36 },
      { subject: 'Machine Learning (CSE-302)', conducted: 45, attended: 41 },
      { subject: 'Compiler Design (CSE-303)', conducted: 35, attended: 28 },
      { subject: 'Computer Networks (CSE-304)', conducted: 42, attended: 38 }
    ],
    internalMarks: [
      { subject: 'Software Engineering (CSE-301)', test1: 22, test2: 24, assignment: 9, total: 55 }, // out of 60
      { subject: 'Machine Learning (CSE-302)', test1: 18, test2: 21, assignment: 10, total: 49 },
      { subject: 'Compiler Design (CSE-303)', test1: 20, test2: 19, assignment: 8, total: 47 },
      { subject: 'Computer Networks (CSE-304)', test1: 23, test2: 22, assignment: 9, total: 54 }
    ],
    timetable: [
      {
        day: 'Monday',
        slots: [
          { time: '09:00 AM - 10:00 AM', subject: 'Machine Learning', room: 'C-201' },
          { time: '10:15 AM - 11:15 AM', subject: 'Compiler Design', room: 'C-202' },
          { time: '01:30 PM - 03:30 PM', subject: 'Networks Lab', room: 'Lab 3' }
        ]
      },
      {
        day: 'Tuesday',
        slots: [
          { time: '09:00 AM - 10:00 AM', subject: 'Computer Networks', room: 'C-203' },
          { time: '11:30 AM - 12:30 PM', subject: 'Software Engineering', room: 'C-201' }
        ]
      },
      {
        day: 'Wednesday',
        slots: [
          { time: '10:15 AM - 11:15 AM', subject: 'Compiler Design', room: 'C-202' },
          { time: '01:30 PM - 02:30 PM', subject: 'Machine Learning', room: 'C-201' }
        ]
      }
    ],
    fees: {
      total: 120000,
      paid: 120000,
      due: 0,
      history: [
        { date: '2026-01-10', amount: 120000, reference: 'TXN8917283921' }
      ]
    }
  }
];

const seedFacultyRecords: FacultyRecord[] = [
  {
    facultyId: 'F1001',
    name: 'Dr. Rajesh Kumar',
    designation: 'Professor & Head',
    school: 'School of Computing',
    coursesTaught: [
      { code: 'CSE-302', name: 'Machine Learning', studentsCount: 65 },
      { code: 'CSE-501', name: 'Advanced Algorithms', studentsCount: 22 }
    ],
    publications: [
      { title: 'Optimized Neural Networks in Edge Computing Environments', journal: 'IEEE Transactions on Computers', year: 2024 },
      { title: 'Secure Cryptographic Protocol for IoT Smart Grid Networks', journal: 'Springer Journal of Cyber Security', year: 2025 }
    ]
  }
];
