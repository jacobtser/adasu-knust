export type Exec = {
  name: string;
  role: string;
  keys: string[];
  duty: string;
};

export type KbItem = {
  match: string[];
  isGreeting?: boolean;
  answer: string;
  more?: string;
  chips?: string[];
};

export const EXECS: Exec[] = [
  {
    name: "Paulina Lotsa Lani",
    role: "President",
    keys: ["paulina", "lotsa", "lani", "president"],
    duty: "The President leads the union, represents our members at all levels, and chairs executive meetings.",
  },
  {
    name: "Malachi Ocansey Tetteh",
    role: "Vice President",
    keys: ["malachi", "ocansey", "tetteh", "vice", "vp"],
    duty: "The Vice President supports the President and steps in whenever needed.",
  },
  {
    name: "Mary Naaneh Anani",
    role: "General Secretary",
    keys: ["mary", "naaneh", "anani", "general secretary", "gs"],
    duty: "The General Secretary keeps official records, handles correspondence and minutes, and manages member communication.",
  },
  {
    name: "Amaziah Narh",
    role: "Financial Secretary",
    keys: ["amaziah", "narh", "financial", "fs"],
    duty: "The Financial Secretary oversees the union’s finances, dues and budgets.",
  },
  {
    name: "Oliver Teye",
    role: "Organiser",
    keys: ["oliver", "teye", "organiser", "organizer"],
    duty: "The Organiser coordinates our programs, events and community outreaches.",
  },
  {
    name: "Gabriel Kumi",
    role: "Public Relations Officer (PRO)",
    keys: [
      "gabriel",
      "kumi",
      "public relations",
      "the pro",
      "pro officer",
      "pro role",
      "pro do",
      "pro gabriel",
    ],
    duty: "The PRO handles publicity, communications and the union’s public image.",
  },
];

export const DEFAULT_CHIPS = [
  "Who are the executives?",
  "What is ADASU?",
  "Upcoming events",
  "How do I join ADASU?",
];

export const FALLBACK = {
  answer:
    'Hmm, I don’t have that in my knowledge base yet - but I’m always learning! Try asking me about:<ul><li>Our <strong>executives</strong> and what they do</li><li><strong>Upcoming events</strong> and outreaches</li><li><strong>Membership</strong> - how to join</li><li>The <strong>Ada community</strong> and our culture</li></ul>Or contact the union directly at <a href="mailto:adasuknustchapter@gmail.com">adasuknustchapter@gmail.com</a>',
  chips: ["Who are the executives?", "Upcoming events", "How do I contact ADASU?"],
};

export const AI_KB: KbItem[] = [
  {
    match: [
      "hello",
      "hi",
      "hey",
      "how far",
      "good morning",
      "good afternoon",
      "good evening",
      "morning",
      "evening",
      "yo",
      "greetings",
      "akwaaba",
      "sannu",
      "ababa",
    ],
    isGreeting: true,
    answer:
      "Welcome to the ADA Students’ Union (ADASU) - KNUST Chapter. I’m <strong>Adasu AI</strong>, your official union assistant. I can help you with our executives, events, constitution, resources, membership and more. What would you like to know?",
    chips: DEFAULT_CHIPS,
  },
  {
    match: [
      "who are you",
      "what are you",
      "your name",
      "about you",
      "are you a bot",
      "is this a bot",
      "ai assistant",
      "assistant",
      "robot",
    ],
    answer:
      "I’m <strong>Adasu AI</strong> - the official intelligent assistant of the ADA Students’ Union, KNUST Chapter. I’m powered by a complete knowledge base of the union: our executive team, vision and mission, constitution, events, outreach programs, resources and the Ada community. Ask me anything!",
    chips: ["Who are the executives?", "What is ADASU?", "Upcoming events"],
  },
  {
    match: [
      "what can you do",
      "help",
      "capabilities",
      "how can you help",
      "features",
      "menu",
      "options",
      "commands",
      "guide",
    ],
    answer:
      "Here’s what I can help you with:<ul><li><strong>Executives</strong> - our current leadership team and their roles</li><li><strong>About ADASU</strong> - our story, vision and mission</li><li><strong>Events</strong> - congress, outreaches and the full calendar</li><li><strong>Constitution</strong> - download and key facts</li><li><strong>Membership</strong> - how to join the union</li><li><strong>Resources</strong> - scholarships, career, mental health and more</li><li><strong>Contact</strong> - email, phone and social media</li><li><strong>Ada community</strong> - our culture, language and heritage</li></ul>Just type a question and I’ll answer it!",
    chips: DEFAULT_CHIPS,
  },
  {
    match: [
      "about adasu",
      "what is adasu",
      "what does adasu",
      "adasu meaning",
      "tell me about adasu",
      "your union",
      "adasu stand for",
      "ada students union",
      "who are adasu",
      "history of adasu",
      "ada",
    ],
    answer:
      "The <strong>ADA Students’ Union (ADASU)</strong> is the official representative body for students of Ada origin in tertiary institutions across Ghana. The <strong>KNUST Chapter</strong> unites ADA students studying at the Kwame Nkrumah University of Science and Technology. We champion student welfare, organize impactful events and community outreach, and serve as the bridge between students and a robust future.<br><br><strong>ADASU</strong> stands for <strong>ADA Students’ Union</strong> - the “ADA” honours the Ada people, one of Ghana’s historic Dangme-speaking communities.",
    more: "Our work rests on three pillars: <strong>Community</strong> (building strong connections among students), <strong>Support</strong> (advocating for student welfare and needs) and <strong>Growth</strong> (fostering academic and personal development).",
    chips: ["Our vision", "Our mission", "Who are the executives?"],
  },
  {
    match: [
      "vision",
      "our vision",
      "what is your vision",
      "aspiration",
      "aspirations",
      "future plans",
    ],
    answer:
      "Our vision is <strong>to be the leading student union that empowers every ADA student to achieve academic excellence, personal growth, and community impact.</strong><br><br>We envision a united student body that actively contributes to the development of our communities while fostering a culture of innovation, leadership and service.",
    chips: ["Our mission", "What is ADASU?", "Upcoming events"],
  },
  {
    match: [
      "mission",
      "our mission",
      "what is your mission",
      "what do you do",
      "purpose",
    ],
    answer:
      "The ADA Students’ Union is committed to:<ul><li>Representing student interests at all levels</li><li>Promoting academic excellence and welfare</li><li>Fostering unity and collaboration among students</li><li>Organizing impactful community development programs</li><li>Developing future leaders through capacity building</li><li>Creating a supportive environment for all members</li></ul>",
    chips: ["Our vision", "Who are the executives?", "How do I join ADASU?"],
  },
  {
    match: [
      "executives",
      "executive",
      "leadership",
      "team",
      "cabinet",
      "committee",
      "members of the union",
      "who leads",
    ],
    answer:
      "Here is our current <strong>ADASU-KNUST Executive Team</strong>:<ul><li><strong>Paulina Lotsa Lani</strong> - President</li><li><strong>Malachi Ocansey Tetteh</strong> - Vice President</li><li><strong>Mary Naaneh Anani</strong> - General Secretary</li><li><strong>Amaziah Narh</strong> - Financial Secretary</li><li><strong>Oliver Teye</strong> - Organiser</li><li><strong>Gabriel Kumi</strong> - Public Relations Officer (PRO)</li></ul>Ask me about any of them by name!",
    more: "The executive team is elected to serve the KNUST chapter for the academic year. They represent student interests, manage union programs, finances and communications, and report to the general congress.",
    chips: ["Who is the President?", "What does the PRO do?", "Contact information"],
  },
  {
    match: [
      "treasurer",
      "secretary",
      "public relations",
      "executive member",
      "who is the leader",
      "leaders",
      "leadership team",
    ],
    answer:
      "Our current <strong>ADASU-KNUST Executive Team</strong> is:<ul><li><strong>Paulina Lotsa Lani</strong> - President</li><li><strong>Malachi Ocansey Tetteh</strong> - Vice President</li><li><strong>Mary Naaneh Anani</strong> - General Secretary</li><li><strong>Amaziah Narh</strong> - Financial Secretary</li><li><strong>Oliver Teye</strong> - Organiser</li><li><strong>Gabriel Kumi</strong> - Public Relations Officer (PRO)</li></ul>Ask me about any of them by name!",
    chips: ["Who is the President?", "What does the PRO do?", "Contact information"],
  },
  {
    match: [
      "constitution",
      "constitutional",
      "rules",
      "laws",
      "by laws",
      "bylaws",
      "statutes",
      "amendment",
      "download constitution",
      "document",
    ],
    answer:
      'Our constitution guides every operation of the union and ensures transparency, accountability and good governance.<br><br><a href="https://drive.google.com/file/d/1jpZGf-EzeXyzaA0CcrbqJdybt74iaNQY/view?usp=drive_link" target="_blank" rel="noopener">Download the full amended Constitution (PDF)</a>',
    chips: ["What is ADASU?", "Upcoming events", "Contact the union"],
  },
  {
    match: [
      "events",
      "event",
      "upcoming",
      "congress",
      "calendar",
      "schedule",
      "meeting",
      "when is",
    ],
    answer:
      'Here’s what’s on the <strong>ADASU-KNUST calendar</strong>:<ul><li><strong>Congress Meeting</strong> - December (date not yet scheduled)</li><li><strong>Next Community Outreach</strong> - September (date not yet scheduled)</li></ul>Bookmark the live calendar for updates: <a href="https://teamup.com/c/4sxr36" target="_blank" rel="noopener">View Full Calendar</a>',
    chips: ["Tell me about the outreach", "How do I join ADASU?", "Contact the union"],
  },
  {
    match: [
      "outreach",
      "community service",
      "community development",
      "volunteer work",
      "okorli",
      "sege",
      "projects",
      "activities",
    ],
    answer:
      "Our recent outreach (September 2025) was an impactful week in the Greater Accra region:<ul><li><strong>Okorli FM</strong> - we announced our purpose and mission to the community</li><li><strong>Sege Public Basic Schools</strong> - educational support and engagement with pupils</li><li><strong>A Talk with Parents</strong> - transforming lives through cognitive restructuring and motivational interviewing</li></ul>Outreaches are open to all members - join us for the next one this September!",
    chips: ["Upcoming events", "How do I volunteer?", "Contact the union"],
  },
  {
    match: [
      "contact",
      "email",
      "phone",
      "call",
      "reach",
      "address",
      "location",
      "located",
      "where are you",
      "talk to",
      "find you",
      "get in touch",
    ],
    answer:
      'You can reach the <strong>ADASU-KNUST Chapter</strong> through:<ul><li><strong>Email:</strong> <a href="mailto:adasuknustchapter@gmail.com">adasuknustchapter@gmail.com</a></li><li><strong>Phone:</strong> <a href="tel:+233597146263">+233 (0) 597 146 263</a></li><li><strong>Location:</strong> KNUST, Kumasi - Ghana</li></ul>There’s also a contact form at the bottom of this page - or just keep chatting with me!',
    chips: ["Who are the executives?", "WhatsApp group", "Social media"],
  },
  {
    match: [
      "join",
      "membership",
      "member",
      "become",
      "register",
      "sign up",
      "how do i join",
      "part of the union",
      "enrol",
    ],
    answer:
      'Membership is open to <strong>all students of Ada origin</strong> pursuing tertiary education in Ghana - and anyone who identifies with the Ada community. To join the KNUST chapter:<ul><li>Reach out to any executive (start with the President or General Secretary)</li><li>Join our <a href="https://chat.whatsapp.com/IRUugZOEXzPDeX25B5eHLK" target="_blank" rel="noopener">WhatsApp community</a> for announcements</li><li>Follow us on social media</li><li>Show up at congress and our events!</li></ul>',
    chips: ["WhatsApp group", "Who are the executives?", "Upcoming events"],
  },
  {
    match: [
      "scholarship",
      "scholarships",
      "financial aid",
      "funding",
      "sponsorship",
      "bursary",
      "grants",
      "money for school",
    ],
    answer:
      'Scholarship and funding opportunities for ADA students are shared regularly in our <a href="https://chat.whatsapp.com/IC1addEaFL6L6992eMEbMA" target="_blank" rel="noopener">scholarship group</a>. Our executives also guide members through applications - reach out to the President or General Secretary for assistance.',
    chips: ["How do I join ADASU?", "Student resources", "Contact the union"],
  },
  {
    match: [
      "resources",
      "resource",
      "academic support",
      "study",
      "handbook",
      "student handbook",
      "mentorship",
      "learning",
    ],
    answer:
      'We’ve curated resources to support your journey:<ul><li><strong>Academic support</strong> - <a href="https://www.funadvice.com/dir/education/Academic+Support" target="_blank" rel="noopener">Explore</a></li><li><strong>Career guidance</strong> - <a href="https://www.indeed.com/career-advice" target="_blank" rel="noopener">Indeed Career Advice</a></li><li><strong>Student handbook</strong> - <a href="https://ucc.edu.gh/sites/default/files/book-pdf/students_hand_book_university_of_cape_coast.pdf" target="_blank" rel="noopener">Download</a></li></ul>Ask me about scholarships or mental health for more support.',
    chips: ["Scholarships", "Mental health", "Career guidance"],
  },
  {
    match: [
      "mental health",
      "depression",
      "stress",
      "stressed",
      "anxiety",
      "anxious",
      "worried",
      "counselling",
      "counseling",
      "wellbeing",
      "well being",
      "burnout",
      "sad",
      "help me",
    ],
    answer:
      'Your wellbeing matters to us. If you are struggling, please know you are not alone: <a href="https://www.cdc.gov/mental-health/caring/index.html" target="_blank" rel="noopener">Mental Health Resources</a>.<br><br>You can also speak privately with any executive - we are family. For emergencies, please contact the KNUST University Health Services or a trusted professional.',
    chips: ["Career guidance", "Contact the union", "What is ADASU?"],
  },
  {
    match: [
      "career",
      "job",
      "internship",
      "interview",
      "cv",
      "resume",
      "work",
      "employment",
    ],
    answer:
      'For career guidance, check out <a href="https://www.indeed.com/career-advice" target="_blank" rel="noopener">Indeed Career Advice</a> for interview prep, CV building and workplace tips.<br><br>ADASU also organizes career mentorship and networking - follow our socials and attend congress to hear about upcoming opportunities.',
    chips: ["Student resources", "Newsletter", "Contact the union"],
  },
  {
    match: ["whatsapp", "whats app", "group", "chat group", "wa group"],
    answer:
      'Join our vibrant community:<ul><li><strong>ADASU WhatsApp community</strong> - <a href="https://chat.whatsapp.com/IRUugZOEXzPDeX25B5eHLK" target="_blank" rel="noopener">Join here</a></li><li>Scholarship opportunities are shared in our <a href="https://chat.whatsapp.com/IC1addEaFL6L6992eMEbMA" target="_blank" rel="noopener">scholarship group</a></li></ul>',
    chips: ["How do I join ADASU?", "Scholarships", "Upcoming events"],
  },
  {
    match: [
      "social media",
      "facebook",
      "twitter",
      "instagram",
      "linkedin",
      "youtube",
      "follow",
      "socials",
      "social",
    ],
    answer:
      "Follow ADASU online:<ul><li><strong>Facebook:</strong> @adasunational</li><li><strong>X (Twitter):</strong> @adasu_national</li><li><strong>LinkedIn:</strong> ADA Student Union National</li></ul>Instagram and YouTube pages are coming soon - stay tuned!",
    chips: ["Newsletter", "Contact the union", "Upcoming events"],
  },
  {
    match: [
      "newsletter",
      "subscribe",
      "updates",
      "announcements",
      "notifications",
      "email updates",
      "mailing list",
    ],
    answer:
      "You can subscribe to our newsletter using the form in the footer of this page - get updates and announcements straight to your inbox.<br><br>Or ask me anything anytime - that’s what I’m here for!",
    chips: ["Social media", "Contact the union", "Who are the executives?"],
  },
  {
    match: [
      "ada community",
      "ada people",
      "history of ada",
      "ada culture",
      "ada heritage",
      "who are the ada",
      "ada land",
      "ada east",
      "ada west",
      "ada foah",
      "asafotufiami",
      "dangme",
      "ada town",
    ],
    answer:
      "The <strong>Ada</strong> are a proud Dangme-speaking people of the Greater Accra Region, living along the Volta River estuary. Highlights of our heritage:<ul><li><strong>Ada Foah</strong> - a beautiful coastal town where the Volta meets the sea</li><li><strong>Asafotufiami</strong> - the annual warrior festival honouring our ancestors</li><li>Deep traditions of fishing, farming and salt mining</li><li>A people known for hospitality, unity and resilience</li></ul>The ADA Students’ Union exists to keep this spirit alive among students!",
    chips: ["Ada language phrases", "What is ADASU?", "About KNUST"],
  },
  {
    match: ["knust", "kumasi", "campus", "university", "school", "what is knust"],
    answer:
      "The <strong>Kwame Nkrumah University of Science and Technology (KNUST)</strong> is Ghana’s premier science and technology university, located in <strong>Kumasi</strong>, the capital of the Ashanti Region. Established in 1952, KNUST is one of the largest and most respected universities in Africa - famous for engineering, architecture and applied sciences.<br><br>The <strong>ADASU-KNUST Chapter</strong> serves our ADA students on this campus.",
    chips: ["What is ADASU?", "Where is ADASU located?", "Upcoming events"],
  },
  {
    match: [
      "language",
      "dangme",
      "dangme words",
      "ada words",
      "greeting",
      "greetings",
      "greet",
      "speak ada",
      "translation",
      "phrase",
      "phrases",
      "ada language",
    ],
    answer:
      "A few Dangme phrases to brighten your day:<ul><li><strong>I nyã́ã́ mo</strong> - Good morning</li><li><strong>I haa mo</strong> - Good afternoon</li><li><strong>I táá mo ámā</strong> - Good evening</li><li><strong>O kɛ hwɔmĩ̄</strong> - Good night</li><li><strong>O pee nɔ̃́!</strong> - Thank you</li><li><strong>Mo hee yé nyɛ̃mĩ!</strong> - You are welcome</li></ul>",
    chips: ["Ada community", "What is ADASU?", "Who are the executives?"],
  },
  {
    match: [
      "thank",
      "thanks",
      "thank you",
      "appreciate",
      "grateful",
      "nice",
      "cool",
      "great",
      "awesome",
    ],
    answer:
      "<strong>Mo hee yé nyɛ̃mĩ!</strong> You’re most welcome! Is there anything else I can help you with?",
    chips: DEFAULT_CHIPS,
  },
  {
    match: [
      "bye",
      "goodbye",
      "see you",
      "later",
      "good night",
      "farewell",
      "exit",
      "good night",
    ],
    answer:
      "Thanks for chatting with <strong>Adasu AI</strong>. Come back anytime - and don’t forget to follow ADASU-KNUST for updates. Goodbye!",
    chips: [],
  },
  {
    match: [
      "feedback",
      "report",
      "issue",
      "problem",
      "complaint",
      "suggestion",
      "bug",
      "improve",
    ],
    answer:
      'We’d love your feedback! Send it through the contact form on this page or email us at <a href="mailto:adasuknustchapter@gmail.com">adasuknustchapter@gmail.com</a>.<br><br>You can also speak with the General Secretary - they handle member communication and feedback.',
    chips: ["Contact the union", "What is ADASU?", "Who are the executives?"],
  },
  {
    match: [
      "volunteer",
      "volunteering",
      "get involved",
      "contribute",
      "help out",
      "serve",
      "participate",
    ],
    answer:
      "There are many ways to serve:<ul><li>Join our outreach team for community programs</li><li>Help with event planning and congress</li><li>Support our content and publicity (with the PRO)</li></ul>Reach out to our <strong>Organiser (Oliver Teye)</strong> to sign up!",
    chips: ["Upcoming events", "How do I join ADASU?", "Contact the union"],
  },
  {
    match: ["alumni", "old students", "graduates", "past members", "former"],
    answer:
      "Our alumni remain part of the ADASU family! Alumni support current students through mentorship, funding and networking. The national union coordinates alumni engagement - ask any executive to connect you with alumni activities.",
    chips: ["Who are the executives?", "Contact the union", "Scholarships"],
  },
  {
    match: [
      "developer",
      "developed",
      "who built",
      "creator",
      "jacob",
      "tser",
      "doku",
      "website developer",
    ],
    answer:
      'This website was developed with care by <strong>Jacob Tser Doku</strong>. You can explore more of his work on <a href="https://github.com/jacobtser?tab=repositories" target="_blank" rel="noopener">GitHub</a> and connect with him on <a href="https://www.linkedin.com/in/jacob-tser-doku-1360a8202/" target="_blank" rel="noopener">LinkedIn</a>.',
    chips: ["Who are the executives?", "Contact the union", "What is ADASU?"],
  },
  {
    match: ["ada su", "adasu", "union", "organization", "organisation", "association"],
    answer:
      "<strong>ADASU</strong> is the <strong>ADA Students’ Union</strong> - the official representative body for students of Ada origin in tertiary institutions across Ghana. This site is the home of our <strong>KNUST Chapter</strong>, where we champion welfare, organize events, and drive community impact.<br><br>Want to know more? Ask me about our executives, events, or how to join!",
    chips: ["Who are the executives?", "How do I join ADASU?", "Upcoming events"],
  },
];
