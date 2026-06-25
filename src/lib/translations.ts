export const translations = {
  en: {
    // Navigation
    navHome: "Home",
    navAbout: "About Us",
    navAdmissions: "Admissions",
    navAcademics: "Academics",
    navResearch: "Research & Innovation",
    navPlacements: "Placements",
    navCampusLife: "Campus Life",
    navExams: "Examinations",
    navPortalStudent: "Student Portal",
    navPortalFaculty: "Faculty Portal",
    navPortalAdmin: "Admin Panel",
    navContact: "Contact Us",

    // Banner / CTA
    admissionOpen: "Admissions Open 2026",
    applyNow: "Apply Now",
    explorePrograms: "Explore Programs",
    virtualTour: "Virtual Campus Tour",
    aiAssistant: "AI Admission Assistant",
    downloadBrochure: "Download Brochure",
    contactAdmissions: "Contact Admissions",

    // Home Sections
    quickStats: "Vels at a Glance",
    highlights: "University Highlights",
    schoolsGrid: "Schools & Departments",
    latestNews: "Latest News & Announcements",
    upcomingEvents: "Upcoming Events",
    recruitmentPartners: "Top Recruitment Partners",
    testimonials: "What People Say",
    successStories: "Student Success Stories",

    // Program finder
    programFinder: "Program Finder",
    searchPlaceholder: "Search for degrees, subjects, or careers...",
    filterLevel: "Study Level",
    filterSchool: "School / Department",
    allLevels: "All Levels",
    allSchools: "All Schools",
    duration: "Duration",
    eligibility: "Eligibility",
    fees: "Fee Structure",

    // Portals
    login: "Log In",
    logout: "Log Out",
    welcome: "Welcome",
    dashboard: "Dashboard",
    attendance: "Attendance",
    marks: "Internal Marks",
    timetable: "Academic Timetable",
    feeDetails: "Fee Details",
    assignments: "Assignments",

    // Language Toggle
    langSwitch: "தமிழ்",
  },
  ta: {
    // Navigation
    navHome: "முகப்பு",
    navAbout: "எங்களைப் பற்றி",
    navAdmissions: "சேர்க்கை",
    navAcademics: "கல்வித் துறைகள்",
    navResearch: "ஆராய்ச்சி & கண்டுபிடிப்பு",
    navPlacements: "வேலைவாய்ப்பு",
    navCampusLife: "வளாக வாழ்க்கை",
    navExams: "தேர்வுகள்",
    navPortalStudent: "மாணவர் போர்டல்",
    navPortalFaculty: "ஆசிரியர் போர்டல்",
    navPortalAdmin: "நிர்வாகக் குழு",
    navContact: "தொடர்பு கொள்ள",

    // Banner / CTA
    admissionOpen: "மாணவர் சேர்க்கை 2026",
    applyNow: "விண்ணப்பிக்கவும்",
    explorePrograms: "படிப்புகளை ஆராய்க",
    virtualTour: "மெய்நிகர் வளாகப் பயணம்",
    aiAssistant: "ஏஐ சேர்க்கை உதவியாளர்",
    downloadBrochure: "விளக்கப் புத்தகத்தை பதிவிறக்குக",
    contactAdmissions: "சேர்க்கை அலுவலகத் தொடர்பு",

    // Home Sections
    quickStats: "வேல்ஸ் ஒரு பார்வையில்",
    highlights: "பல்கலைக்கழகத்தின் சிறப்பம்சங்கள்",
    schoolsGrid: "பள்ளிகள் மற்றும் துறைகள்",
    latestNews: "சமீபத்திய செய்திகள் & அறிவிப்புகள்",
    upcomingEvents: "வரவிருக்கும் நிகழ்வுகள்",
    recruitmentPartners: "முன்னணி வேலைவாய்ப்பு கூட்டாளிகள்",
    testimonials: "மக்கள் கருத்துகள்",
    successStories: "மாணவர்களின் சாதனைகள்",

    // Program finder
    programFinder: "பாடநெறி கண்டுபிடிப்பான்",
    searchPlaceholder: "பட்டங்கள், பாடங்கள் அல்லது வேலைகளைத் தேடுங்கள்...",
    filterLevel: "படிப்பு நிலை",
    filterSchool: "பள்ளி / துறை",
    allLevels: "அனைத்து நிலைகள்",
    allSchools: "அனைத்து பள்ளிகள்",
    duration: "கால அளவு",
    eligibility: "தகுதி",
    fees: "கட்டண விவரம்",

    // Portals
    login: "உள்நுழைக",
    logout: "வெளியேறுக",
    welcome: "வரவேற்கிறோம்",
    dashboard: "டாஷ்போர்டு",
    attendance: "வருகைப்பதிவு",
    marks: "உள் மதிப்பெண்கள்",
    timetable: "வகுப்பு கால அட்டவணை",
    feeDetails: "கட்டண விவரங்கள்",
    assignments: "ஒப்படைப்புகள்",

    // Language Toggle
    langSwitch: "English",
  }
};

export type Language = "en" | "ta";
export type TranslationKey = keyof typeof translations.en;
