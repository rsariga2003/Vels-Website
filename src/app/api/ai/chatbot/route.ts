import { NextResponse } from 'next/server';
import { db } from '@/db/db';

const KNOWLEDGE_BASE = [
  {
    keywords: ['admission', 'apply', 'joining', 'how to join', 'admissions open', '2026'],
    answer: "Admissions for the 2026 academic year are currently OPEN! You can apply online through our Admission Portal: \n1. Go to the Admissions tab and fill out the Enquiry Form or Online Application System.\n2. Submit your documents and academic history.\n3. Upon verification, pay the registration fees online.\n4. Merit-based scholarships are automatically evaluated."
  },
  {
    keywords: ['fee', 'fees', 'cost', 'semester fee', 'tuition'],
    answer: "Vels University offers premium education with structured fees. For example:\n- B.Tech CSE: INR 1,20,000 / Semester\n- MBA: INR 1,50,000 / Semester\n- B.Pharm: INR 85,000 / Semester\nYou can check the detailed program finder in the Admissions page for fees of specific courses. Fees can be paid in installments or online via the student portal."
  },
  {
    keywords: ['scholarship', 'scholarships', 'discount', 'free seat', 'concession'],
    answer: "Vels University provides excellent scholarship programs:\n1. Merit Scholarships: Up to 50% tuition waiver for students scoring >90% in 12th standard.\n2. Sports Scholarship: 100% waiver for state and national-level sports achievers.\n3. Ex-servicemen & sibling discounts are also available. Applications can be submitted during the registration process."
  },
  {
    keywords: ['hostel', 'accommodation', 'hostels', 'stay', 'boarding', 'room'],
    answer: "Our campus features separate world-class hostels for boys and girls. Facilities include:\n- AC and Non-AC rooms (single, double, triple sharing).\n- 24/7 Wi-Fi, laundry services, and gymnasiums.\n- Pure vegetarian and non-vegetarian mess offering hygienic South Indian and North Indian food.\n- Warden security and medical assistance 24/7."
  },
  {
    keywords: ['placement', 'placements', 'jobs', 'salary', 'package', 'recruiters', 'highest package'],
    answer: "Vels University has an outstanding placement record with a 92% placement rate. Key highlights:\n- Highest Package: INR 28 LPA\n- Average Package: INR 5.5 LPA\n- Top Recruitment Partners: TCS, Infosys, Cognizant, Accenture, Amazon, HCL.\n- The Career Development Cell (CDC) provides mandatory aptitude and soft skills training starting from the 2nd year."
  },
  {
    keywords: ['courses', 'programs', 'departments', 'schools', 'degrees', 'engineering', 'law', 'aviation'],
    answer: "Vels University has 11 schools, including:\n- School of Computing (B.Tech CSE, IT, M.Tech, PhD)\n- School of Engineering (B.Tech ECE, Mechanical)\n- School of Management (BBA, MBA)\n- School of Law (B.A. LL.B.)\n- School of Pharmacy (B.Pharm)\n- School of Aviation (B.Sc. Aviation)\nYou can use the interactive Program Finder on the Admissions page to search and filter through all 100+ programs."
  },
  {
    keywords: ['contact', 'phone', 'email', 'number', 'address', 'location', 'where'],
    answer: "You can reach our Admissions Office at:\n- Phone: +91 44 2266 2500 / 2501\n- Email: admissions@velsuniv.ac.in\n- Address: Velan Nagar, P.V. Vaithiyalingam Road, Pallavaram, Chennai, Tamil Nadu - 600117.\nWe also have a campus map on our Contact page."
  }
];

export async function POST(request: Request) {
  try {
    const { message } = await request.json();
    if (!message) {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 });
    }

    const query = message.toLowerCase().trim();

    // Check if GEMINI_API_KEY is available (can connect to real Gemini model)
    const geminiKey = process.env.GEMINI_API_KEY;
    if (geminiKey) {
      try {
        const response = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${geminiKey}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [{
                parts: [{
                  text: `You are an AI Admissions Assistant for Vels University, Chennai. Answer this query based on Vels University data: "${query}". Keep the tone professional, welcoming, and precise. Here is some university context: ${JSON.stringify(KNOWLEDGE_BASE)}`
                }]
              }]
            })
          }
        );
        const data = await response.json();
        const llmReply = data.candidates?.[0]?.content?.parts?.[0]?.text;
        if (llmReply) {
          return NextResponse.json({ reply: llmReply });
        }
      } catch (e) {
        console.error('Gemini API call failed, falling back to local system:', e);
      }
    }

    // Local Search fallback
    let matchedAnswer = "";
    for (const item of KNOWLEDGE_BASE) {
      if (item.keywords.some(keyword => query.includes(keyword))) {
        matchedAnswer = item.answer;
        break;
      }
    }

    if (!matchedAnswer) {
      matchedAnswer = "Thank you for reaching out to Vels University AI Helpdesk! I can help you with queries regarding Admissions, Fee structures, Placements, Hostels, and Programs offered. Please try asking about 'how to apply', 'hostel facilities', 'scholarships', or 'placement records'. Alternatively, feel free to submit an Enquiry Form on our Contact page, and our team will get back to you shortly.";
    }

    return NextResponse.json({ reply: matchedAnswer });
  } catch (e) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
