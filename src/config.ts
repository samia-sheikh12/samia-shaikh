/**
 * Site content for samiashaikh.com
 *
 * Edit this file to update copy, the contact email, and social profiles.
 * The portrait is src/assets/portrait.jpg (optimised at build time).
 * Book cover: leave `src` empty for the labelled placeholder, or set a
 * path under /public when a cover file is ready.
 */

export const site = {
  name: "Samia Shaikh",
  url: "https://samiashaikh.com",
  email: "contact@samiashaikh.com",
  location: "Working worldwide",
  title: "Samia Shaikh · Educator, PhD Scholar & Research Mentor",
  tagline: "Educator · PhD Scholar in Education · Research Mentor",
  description:
    "Samia Shaikh is an educator and PhD scholar working worldwide. She teaches, mentors researchers, and is the author of Silence Has Memory.",
  locale: "en",
  ogImage: "/og.png",
  /** Replace each href with Samia's own profile URL. */
  social: [
    {
      name: "Facebook",
      href: "https://www.facebook.com/share/1KrsGPTTAd/?mibextid=wwXIfr",
    },
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/samia-shaikh-4189b0420/",
    },
    {
      name: "YouTube",
      href: "https://www.youtube.com/@ResearchDeskBySamiaShaikh",
    },
  ],
  researchDeskFacebook: {
    name: "The Research Desk by Samia Shaikh on Facebook",
    href: "https://www.facebook.com/share/1A5AUddDtr/?mibextid=wwXIfr",
  },
} as const;

export const nav = [
  { href: "#about", label: "About" },
  { href: "#counseling", label: "Counseling" },
  { href: "#education", label: "Education" },
  { href: "#research", label: "Research" },
  { href: "#research-desk", label: "Research Desk" },
  { href: "#teaching", label: "Teaching" },
  { href: "#book", label: "Book" },
  { href: "#recognition", label: "Recognition" },
  { href: "#contact", label: "Contact" },
] as const;

export const photos = {
  portrait: {
    src: "",
    alt: "Samia Shaikh seated in a classroom",
    label: "Photo placeholder",
  },
  bookCover: {
    src: "/photos/silence-has-memory-cover.jpg",
    alt: "Cover of Silence Has Memory: Notes on What Stays Unsaid, by PhD Scholar Samia Shaikh",
    label: "Cover of Silence Has Memory",
  },
} as const;

export const about = {
  heading: "About",
  paragraphs: [
    "Samia Shaikh is an educator working worldwide. Since 2016 she has taught from primary to university level, online with students, researchers, institutions, and audiences around the world. She speaks English and Urdu.",
    "She is a Program Manager in the Computer Science Department at Denning Institute (DITE). She is also a PhD scholar in Education, a research mentor, and the author of Silence Has Memory.",
  ],
  specialty: "Educational Counselor · Specialist in Educational Psychology",
  role: {
    label: "Currently",
    text: "A Program Manager in the Computer Science Department at Denning Institute (DITE).",
  },
  facts: [
    { label: "Working", value: "Worldwide" },
    { label: "Teaching since", value: "2016, primary to university" },
    { label: "Online with", value: "Students worldwide" },
    { label: "Languages", value: "English and Urdu" },
  ],
} as const;

export const counseling = {
  heading: "Educational Psychology & Counseling",
  intro:
    "Educational psychology is Samia Shaikh's academic home. It was her major in both her M.Phil. in Education and her PhD in Education, and it shapes how she understands learners, emotions, and motivation.",
  offerHeading: "Educational counseling for students and parents",
  cards: [
    {
      title: "Study stress and exam anxiety",
      text: "Support for students facing study stress and exam anxiety.",
    },
    {
      title: "Motivation and study habits",
      text: "Help building motivation and steady study habits.",
    },
    {
      title: "Social-emotional well-being at school (SEL)",
      text: "Support for social-emotional well-being at school.",
    },
    {
      title: "Learning challenges and support strategies",
      text: "Strategies for learning challenges and the support around them.",
    },
    {
      title: "Academic and career guidance",
      text: "Guidance on academic choices and career direction.",
    },
    {
      title: "Guidance for parents",
      text: "Conversations that help parents support learning at school.",
    },
  ],
  sessions: "Sessions are online, one-to-one.",
  disclaimer:
    "Educational counseling focuses on learning and well-being at school; it is not a substitute for clinical or medical care.",
  cta: "Book a counseling session",
  href: "/?topic=counseling#contact",
} as const;

export const education = {
  heading: "Education",
  intro:
    "A path through commerce, teacher education, and postgraduate study in education — with a doctorate underway.",
  items: [
    {
      title: "PhD in Education",
      school: "Greenwich University",
      detail: "",
      current: true,
    },
    {
      title: "M.Phil in Education",
      school: "Greenwich University",
      detail: "",
      current: false,
    },
    {
      title: "Master's in Education",
      school: "University of Karachi",
      detail: "",
      current: false,
    },
    {
      title: "Bachelor of Education (B.Ed)",
      school: "",
      detail: "Including information and communication technology (ICT).",
      current: false,
    },
    {
      title: "BTEC Level 5 Diploma in Education and Training",
      school: "",
      detail: "",
      current: false,
    },
    {
      title: "Master of Commerce (M.Com)",
      school: "University of Sindh",
      detail: "",
      current: false,
    },
    {
      title: "Bachelor of Commerce (B.Com)",
      school: "University of Sindh",
      detail: "",
      current: false,
    },
  ],
} as const;

export const research = {
  heading: "Research",
  intro:
    "Samia's research includes her current doctoral study and a completed M.Phil. dissertation.",
  doctoralLabel: "PhD research · In progress",
  question:
    "How do Master's students from a Matric background, who faced learning difficulties during their bachelor's studies, experience social-emotional learning?",
  body: [
    "The study follows Master's students who completed Matric and then faced learning difficulties during their bachelor's degrees. Using narrative inquiry, it asks how they experience social-emotional learning (SEL), and what those accounts show about support, teaching, and the move into postgraduate study.",
  ],
  chips: [
    "Narrative inquiry",
    "Social-emotional learning",
    "Postgraduate study",
    "Matric background",
  ],
  interview: {
    kicker: "In the News",
    heading: "Vish News Interview",
    outlet: "Vish News TV",
    when: "October 2026",
    text: "Samia Shaikh, PhD scholar, on Vish News TV, discussing why Social Emotional Learning (SEL) matters for students' well-being and learning (October 2026).",
    url: "https://www.facebook.com/reel/1772421174039359/",
    linkLabel: "Watch the full interview",
    clip: "/media/vish-news-clip.mp4",
    poster: "/media/vish-news-clip-poster.jpg",
    posterAlt:
      "Samia Shaikh on Vish News TV discussing social emotional learning",
    width: 1080,
    height: 992,
  },
  dissertation: {
    label: "M.Phil. Dissertation · Completed, 2024",
    title:
      "The Influence of Social Media Use on Adolescent Self-Esteem and Academic Performance",
    degree: "M.Phil. in Education, Greenwich University, 2024",
    method:
      "A quantitative cross-sectional survey of 150 adolescents aged 13 to 17, analyzed in SPSS with correlation and regression models, including the Rosenberg Self-Esteem Scale.",
    findings:
      "The study examined how structured, educational social media engagement and unstructured use shape adolescent self-esteem and academic performance. Organized engagement was strongly and positively associated with both self-esteem and academic outcomes. Excessive unstructured use carried risks of dependency, distraction, and negative social comparison, and the results showed notable gender differences. The findings point to the need for digital literacy programs and gender-sensitive guidance for educators, parents, and policymakers.",
  },
} as const;

export const researchDesk = {
  heading: "Research Desk",
  byline: "by Samia Shaikh",
  intro:
    "Research coaching, workshops, and templates for students and scholars worldwide who want clear, steady guidance on their own work.",
  offerings: [
    {
      title: "Research coaching",
      text: "One-to-one mentoring on research questions, study design, narrative methods, and the pace of a long project.",
    },
    {
      title: "Workshops",
      text: "Small-group workshops for classes, cohorts, and scholars who want a shared space to think carefully.",
    },
    {
      title: "Templates",
      text: "Practical templates for proposals, reading notes, interview planning, and reflective writing. The thinking stays yours.",
    },
  ],
  disclaimer:
    "Research Desk is guidance and mentoring only. Samia does not write theses, dissertations, assignments, or any assessed work for students.",
  cta: "Enquire about Research Desk",
  topic: "Research Desk enquiry",
} as const;

export const teaching = {
  heading: "Teaching & tutoring",
  intro:
    "Samia teaches and tutors across education and English, online and worldwide, from foundational study to professional programmes.",
  subjects: [
    {
      title: "Educational psychology",
      text: "Learning, motivation, and development for students of education.",
    },
    {
      title: "Educational sociology",
      text: "Schools, society, and the contexts learners bring into the classroom.",
    },
    {
      title: "English grammar",
      text: "Grammar for clear academic and everyday English.",
    },
    {
      title: "English conversation",
      text: "Speaking and listening for students who want more ease in English.",
    },
    {
      title: "Education and teaching subjects",
      text: "Foundations of education and teaching practice.",
    },
    {
      title: "Professional Practice",
      text: "Tutoring for the University of London Professional Practice programme.",
    },
  ],
} as const;

export const book = {
  heading: "Book",
  title: "Silence Has Memory",
  subtitle: "Notes on What Stays Unsaid",
  fullTitle: "Silence Has Memory: Notes on What Stays Unsaid",
  author: "PhD Scholar Samia Shaikh",
  lead: "Some loves are never spoken. They live in glances, missed calls, and messages typed but never sent.",
  summary:
    "Silence Has Memory is a 10-chapter collection of short, reflective literary prose about secret admiration and unspoken love—written for everyone who loved quietly from afar, hid their ache behind a calm smile, and wondered if a love never spoken aloud still counted.",
  buyNote: "Available on Amazon Kindle",
  buyDetail:
    "Silence Has Memory: Notes on What Stays Unsaid is available on Amazon Kindle for $6.99 USD.",
  cta: "Buy on Amazon",
  amazonHref: "https://www.amazon.com/dp/B0HX18LRY3",
  price: "6.99",
  priceCurrency: "USD",
  printNote: "Prefer a printed copy?",
  printCta: "Request one through the contact form",
  printHref: "/?topic=book#contact",
} as const;

export const recognition = {
  heading: "Recognition & community",
  intro:
    "Public conversation and community membership, noted with the dates they were given.",
  items: [
    {
      when: "2026",
      title:
        "Sitara-e-Pakistan Awards 2026, Honors of the State (Investiture Ceremony)",
      text: "Recognised for excellence and national service. Celebrated by Greenwich University.",
      featured: true,
      trophy: {
        src: "/photos/sitara-e-pakistan-trophy.jpg",
        alt: "Sitara-e-Pakistan Awards trophy presented to MS. Samia Shaikh, Outstanding Scholar in Education",
      },
    },
    {
      when: "Greenwich University · GUJA",
      title: "Seminar on the Importance of News Media in Pakistan",
      text: "As Academic Coordinator at Greenwich Global Institute (GGI) and a faculty member at Greenwich University, addressed seminar participants and presented a token of appreciation to the guest speaker at the Greenwich University Journalists Association (GUJA) seminar.",
      gallery: [
        {
          src: "/photos/guja-seminar-appreciation.jpg",
          alt: "Samia Shaikh, Academic Coordinator at Greenwich Global Institute (GGI) and faculty at Greenwich University, presenting a token of appreciation to the guest speaker at the Greenwich University Journalists Association seminar",
          label: "Presenting the token",
        },
        {
          src: "/photos/guja-seminar-speaking.jpg",
          alt: "Samia Shaikh addressing seminar participants as faculty, with Dean and faculty of Greenwich University at the Greenwich University Journalists Association seminar",
          label: "Seminar speakers",
        },
      ],
    },
    {
      when: "Greenwich University",
      title: "Capstone Evaluator for Business Students",
      text: "Invited by Umer Naeem, PhD scholar and CEO of Hamari Mitti Pakistan, to serve as an evaluator on the panel assessing business students' capstone presentations at Greenwich University. Umer Naeem presented her with a token of appreciation.",
      gallery: [
        {
          src: "/photos/capstone-evaluator-panel.jpg",
          alt: "Samia Shaikh and Umer Naeem seated as evaluators for business students' capstone presentations at Greenwich University",
          label: "Evaluation panel",
          width: 2048,
          height: 1366,
        },
        {
          src: "/photos/capstone-evaluator-shield.jpg",
          alt: "Samia Shaikh receiving a token of appreciation from Umer Naeem",
          label: "Token of appreciation",
          width: 2048,
          height: 920,
        },
      ],
    },
    {
      when: "Greenwich University",
      title: "Educationist Workshop — Greenwich University",
      text: "Led an educational workshop as an educationist for students at Greenwich University.",
      image: {
        src: "/photos/greenwich-educationist-workshop.jpg",
        alt: "Samia Shaikh with students at an educationist workshop at Greenwich University",
      },
    },
    {
      when: "November 2026",
      title: "Shield from ISPR Sindh",
      text: "Honoured with a shield by Brigadier Muhammad Yaqoob Awan, Sector Commander, ISPR Sindh, following a discussion on the education system and human rights.",
      image: {
        src: "/photos/ispr-sindh-shield.jpg",
        alt: "Samia Shaikh receiving a shield from Brigadier Muhammad Yaqoob Awan, Sector Commander, ISPR Sindh",
      },
    },
    {
      when: "Since October 2026",
      title: "Rotary Club of Climate Avenue",
      text: "Member of the Rotary Club of Climate Avenue, Rotary International.",
      image: {
        src: "/photos/rotary-climate-avenue.jpg",
        alt: "Samia Shaikh with members of the Rotary Club of Climate Avenue at a welcome gathering",
      },
    },
  ],
} as const;

export const contact = {
  heading: "Contact",
  intro:
    "For teaching, Research Desk, educational counseling, or to request a printed copy of Silence Has Memory, write to Samia. She works online with students, researchers, institutions, and audiences worldwide. Send a message directly here—Samia will reply to your email.",
  topics: [
    "General message",
    "Research Desk enquiry",
    "Teaching and tutoring",
    "Counseling session",
    "Request a printed copy",
  ],
  submit: "Send message",
} as const;

export const hero = {
  eyebrow: "Working worldwide",
  intro:
    "She teaches, mentors, and studies education with students, researchers, institutions, and audiences worldwide.",
  primary: "Work with me",
  secondary: "Research Desk",
  since: "Teaching since 2016",
  banner:
    "Research Desk by Samia Shaikh: research mentoring and workshops for PhD and Master's students",
  bannerLink: "Learn more",
  notes: [
    "PhD Scholar, Education",
    "Educator since 2016",
    "Research mentor",
    "Author, Silence Has Memory",
  ],
} as const;

/** True when a social href points at a profile path, not a bare homepage. */
export function isProfileUrl(href: string): boolean {
  try {
    const url = new URL(href);
    return url.pathname.replaceAll("/", "").length > 0 || url.search.length > 0;
  } catch {
    return false;
  }
}

export function sectionHref(hash: string, pathname: string): string {
  return pathname === "/" ? hash : `/${hash}`;
}

export function mailto(subject: string, body = ""): string {
  const params = new URLSearchParams();
  if (subject) params.set("subject", subject);
  if (body) params.set("body", body);
  const query = params.toString();
  return `mailto:${site.email}${query ? `?${query}` : ""}`;
}
