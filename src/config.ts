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
    "Samia Shaikh is an educator and PhD scholar working worldwide. She teaches, mentors researchers, and is the author of the forthcoming book I Never Said Your Name.",
  locale: "en",
  ogImage: "/og.png",
  /** Replace each href with Samia's own profile URL. */
  social: [
    { name: "Facebook", href: "https://www.facebook.com/" },
    { name: "LinkedIn", href: "https://www.linkedin.com/" },
    { name: "YouTube", href: "https://www.youtube.com/" },
  ],
} as const;

export const nav = [
  { href: "#about", label: "About" },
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
    src: "",
    alt: "Cover of the book I Never Said Your Name by Samia Shaikh",
    label: "Cover placeholder",
  },
} as const;

export const about = {
  heading: "About",
  paragraphs: [
    "Samia Shaikh is an educator working worldwide. Since 2016 she has taught from primary to university level, online with students, researchers, institutions, and audiences around the world. She speaks English and Urdu.",
    "She is a Program Manager in the Computer Science Department at Denning Institute (DITE). She is also a PhD scholar in Education, a research mentor, and the author of a forthcoming book.",
  ],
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
    "Samia's doctoral work listens to students whose earlier schooling still shapes how they learn.",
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
    outlet: "Vish News TV",
    when: "October 2026",
    text: "Samia discussed this doctoral research in a television interview.",
    /** Paste the interview URL here. Leave empty until the link is ready. */
    url: "",
    linkLabel: "Watch the interview",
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
  title: "I Never Said Your Name",
  author: "Samia Shaikh",
  status: "Coming soon",
  summary:
    "A forthcoming book by Samia Shaikh. A finished cover, a publication date, and a way to read it will be added here. Ask to be told when there is news.",
  cta: "Notify me",
  mailSubject: "Notify me about I Never Said Your Name",
  mailBody:
    "Please let me know when I Never Said Your Name is available.\n\nName:\nEmail:\n",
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
    },
  ],
} as const;

export const contact = {
  heading: "Contact",
  intro:
    "For teaching, Research Desk, or a note about the book, write to Samia. She works online with students, researchers, institutions, and audiences worldwide. The form opens an email in your mail app. Nothing you type is stored on this website.",
  topics: [
    "General message",
    "Research Desk enquiry",
    "Teaching and tutoring",
    "Book notification",
  ],
  submit: "Open email to send",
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
    "Author, forthcoming book",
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
