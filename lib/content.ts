// Shared site copy. Facts come from the client's 2026 sponsorship proposal,
// 2025 event summary and concept note; the free-training programmes and the
// Girls in Cybersecurity mission come from the client's NGO pitch.
import {
  Monitor,
  Cctv,
  Fingerprint,
  Car,
  SatelliteDish,
  Drone,
  ShieldCheck,
  GraduationCap,
  Handshake,
  Mic,
  Flag,
  type LucideIcon,
} from "lucide-react";

export const REGISTER_URL = "https://brctf.africa/";
export const DISCORD_URL = "https://discord.gg/CdcXNSmcNv";
export const EMAIL = "info@brctfghana.com";

export type Training = {
  icon: LucideIcon;
  name: string;
  text: string;
  learn: string[];
};

export const TRAININGS: Training[] = [
  {
    icon: Monitor,
    name: "Computer Training",
    text: "From first keystrokes to confident everyday use: the digital foundation every other skill is built on.",
    learn: ["Using a computer with confidence", "Documents, spreadsheets, and email", "Staying safe online"],
  },
  {
    icon: Cctv,
    name: "CCTV Installation",
    text: "Plan, mount, cable, and configure camera systems that keep homes, shops, and offices safe.",
    learn: ["Planning camera coverage", "Mounting, cabling, and power", "Recorders, remote viewing, and upkeep"],
  },
  {
    icon: Fingerprint,
    name: "Biometric Device Installation",
    text: "Install and set up fingerprint and face-recognition systems for access control and attendance.",
    learn: ["Fingerprint and face-recognition devices", "Door access and attendance set-up", "Enrolling users and managing records"],
  },
  {
    icon: Car,
    name: "Vehicle Tracking",
    text: "Fit, configure, and monitor GPS tracking devices for private cars and commercial fleets.",
    learn: ["Choosing and fitting trackers", "Wiring and configuration", "Monitoring vehicles and fleets"],
  },
  {
    icon: SatelliteDish,
    name: "Satellite Installation",
    text: "Align dishes, run cabling, and commission satellite TV and internet connections.",
    learn: ["Mounting and aligning dishes", "Cabling and signal testing", "Commissioning TV and internet links"],
  },
  {
    icon: Drone,
    name: "Drone Pilot Training",
    text: "Learn to fly safely and confidently, with the skills behind aerial photography, survey, and mapping.",
    learn: ["Safe flight and pre-flight checks", "Controls, manoeuvres, and camera work", "Aerial photography and mapping basics"],
  },
  {
    icon: ShieldCheck,
    name: "Cybersecurity & Ethical Hacking",
    text: "Hands-on challenges in web security, cryptography, forensics, and networks, the skills our competition is built on.",
    learn: ["Web and network security", "Cryptography and digital forensics", "Capture the Flag practice"],
  },
];

export const GIRLS_PILLARS = [
  {
    title: "Learn for free",
    text: "Every one of our training programmes is open to girls and young women at no cost, from computer basics to cybersecurity.",
  },
  {
    title: "Compete & lead",
    text: "Inclusive team-building support and room to captain a team, take the stage, and be seen doing it.",
  },
  {
    title: "Mentor & be mentored",
    text: "Dedicated mentorship sessions that connect newcomers with people who have walked the path.",
  },
];

export const STORY = [
  {
    year: "2023",
    title: "It started with a competition",
    text: "Break the Code: Capture the Flag began as a 24-hour hacking competition, held every October during National Cybersecurity Awareness Month.",
  },
  {
    year: "2025",
    title: "It grew into a movement",
    text: "A national conference, fifteen finalist teams, and the Cyber Security Authority of Ghana as institutional partner, with government, industry, and academia on one stage.",
  },
  {
    year: "Today",
    title: "Now we open the doors to everyone",
    text: "After the Black Star Edition in October 2026, we offer free, hands-on training in the practical skills Ghana runs on, with girls and young women at the heart of everything we do.",
  },
];

export const TIMELINE = [
  {
    year: "2023",
    title: "The first edition",
    text: "brCTF launches as a 24-hour Capture the Flag, timed for National Cybersecurity Awareness Month. Team MidKnyt takes the first title.",
  },
  {
    year: "2024",
    title: "The second edition",
    text: "The competition returns for its second year, and the community keeps growing. Team sh3ll_sh0ck3rs are crowned champions.",
  },
  {
    year: "2025",
    title: "Osagyefo: Defending Ghana's Digital Sovereignty",
    text: "A three-day event with a cyber conference, policy panels, and a 24-hour final for fifteen teams. The Cyber Security Authority joins as institutional partner. Team Rebirth wins.",
  },
  {
    year: "2026",
    title: "The Black Star Edition, and free training for all",
    text: "The Black Star Edition took over Kobi's Event Centre, Accra, in October with a conference, a job fair, and a 24-hour final, and it was a success. brCTF also grows from a competition into an NGO, with free hands-on training and Girls in Cybersecurity as our core mission.",
  },
];

export const EVENT_DAYS = [
  { day: "Day 1", text: "Conference keynotes, technical workshops, and policy panels" },
  { day: "Day 2", text: "The 24-hour competition begins, with training labs, a cyber job fair, and exhibitions" },
  { day: "Day 3", text: "Competition finals and the awards ceremony" },
];

export const VALUES = [
  {
    name: "Inclusion",
    text: "Girls and young women first, and everyone welcome: students, professionals, and career-switchers learn side by side.",
  },
  {
    name: "Access",
    text: "Our training is free. Cost should never decide who gets to build Ghana's digital future.",
  },
  {
    name: "Collaboration",
    text: "Academia, industry, and public institutions solve problems together. Partners are part of the community, not spectators.",
  },
  {
    name: "Practice",
    text: "Realistic scenarios and hands-on learning that translate directly into jobs and livelihoods.",
  },
  {
    name: "Excellence",
    text: "Each edition and every programme builds on the last, raising the standard every year.",
  },
];

export const MISSION =
  "To empower individuals with practical cybersecurity skills and create opportunities for growth, innovation, and collaboration within Ghana's technology landscape.";

export const VISION =
  "To establish Ghana as a leading hub for cybersecurity excellence in Africa by continuously developing skilled professionals capable of securing modern digital infrastructure.";

export const OBJECTIVES = [
  { title: "Build skills", text: "Enhance cybersecurity skills among students, professionals, and enthusiasts." },
  { title: "Raise awareness", text: "Raise national awareness of cybersecurity threats and defences." },
  { title: "Share knowledge", text: "Promote collaboration and knowledge sharing within Ghana's cybersecurity community." },
  { title: "Discover talent", text: "Identify and develop talent for industry recruitment and national cyber resilience." },
  {
    title: "Serve the nation",
    text: "Contribute to national cybersecurity efforts in line with Ghana's Digital Transformation and Cybersecurity Development agendas.",
  },
];

export const CHAMPIONS_BY_YEAR = [
  {
    year: "2025",
    winners: [
      { title: "First Place", team: "REBIRTH", src: "/events/2025/first.jpg" },
      { title: "Second Place", team: "Kruskal99", src: "/events/2025/second.jpg" },
      { title: "Third Place", team: "UNS33N", src: "/events/2025/third.jpg" },
    ],
  },
  {
    year: "2024",
    winners: [
      { title: "First Place", team: "sh3ll_sh0ck3rs", src: "/events/2024/first.jpg" },
      { title: "Second Place", team: "Shadow Stack", src: "/events/2024/second.jpg" },
      { title: "Third Place", team: "REBIRTH", src: "/events/2024/third.jpg" },
    ],
  },
  {
    year: "2023",
    winners: [
      { title: "First Place", team: "MidKnyt", src: "/events/2023/first.jpg" },
      { title: "Second Place", team: "L4ZI3&T", src: "/events/2023/second.jpg" },
      { title: "Third Place", team: "R0gu3", src: "/events/2023/third.jpg" },
    ],
  },
];

export const PARTNER_GROUPS = [
  { role: "Institutional partner", names: ["Cyber Security Authority of Ghana (CSA)"] },
  { role: "Organising partners", names: ["Data Systems Ghana", "DoubleOsec", "Direct Warranty", "Darko Institute"] },
  { role: "Partners", names: ["OffSec", "echoCTF", "Deloitte Ghana", "CENDLOS"] },
  { role: "Sponsors", names: ["Dynamic Data Solutions", "Resolve Systems", "The Digicoast"] },
];

export const PARTNER_BENEFITS = [
  { title: "Fund free training", text: "Put a cohort of young people, and especially girls, through a free hands-on programme." },
  { title: "Brand visibility", text: "Feature on banners, shirts, media, livestreams, press kits, and event booths." },
  { title: "Talent discovery", text: "Gain early access to Ghana's top emerging cyber talent, with interviews, internships, and recruitment booths." },
  { title: "Thought leadership", text: "Host a panel, give a keynote, or lead a workshop at the brCTF conference." },
  { title: "National impact", text: "Reinforce your commitment to Ghana's digital transformation and youth empowerment." },
];

export const PARTNERSHIP_TYPES = [
  { title: "Financial sponsorship", text: "Fund training cohorts, the competition platform, prizes, and logistics." },
  { title: "In-kind support", text: "Equipment, internet, gadgets, tools, venue, swag, or services." },
  { title: "Technical partnership", text: "Lab platforms, simulation systems, cybersecurity software, or expert trainers." },
  { title: "Career partnership", text: "Sponsor hiring challenges, internships, and job matching for our learners." },
  { title: "Media partnership", text: "Broadcast our stories, promote livestreams, or join as an official media host." },
  { title: "Government partnership", text: "Institutional endorsement, experts for panels and mentorship, and publicity through official channels." },
];

export type WayIn = { icon: LucideIcon; name: string; text: string };

export const WAYS_IN: WayIn[] = [
  {
    icon: GraduationCap,
    name: "Join a Free Training",
    text: "Tell us which programme you want to take. Girls and young women are especially encouraged to apply.",
  },
  {
    icon: Handshake,
    name: "Partner & Sponsor",
    text: "Fund a training cohort, donate equipment, or stand with us at brCTF 2026.",
  },
  {
    icon: Mic,
    name: "Volunteer & Mentor",
    text: "Teach a class, mentor a learner, or serve as a judge or technical adviser.",
  },
  {
    icon: Flag,
    name: "Compete & Learn",
    text: "Build your team of four, sharpen your skills, and step into the arena.",
  },
];

// Logos shown in the sponsors marquee and on the Partners page.
export const SPONSORS = [
    { name: "CSA", logoSrc: "/Logos/CSA LOGO 2 text .png", href: "#" },
    { name: "Darko Institute", logoSrc: "/Logos/Darko Institute Logo - _Original Colors.png", href: "#" },
    { name: "Deloitte", logoSrc: "https://vmduewscwfejlkfouqhn.supabase.co/storage/v1/object/public/testing/Deloitte.png", href: "#" },
    { name: "Direct Warranty", logoSrc: "/DirectWarranty.jpg", href: "#" },
    { name: "Data Systems", logoSrc: "/Logos/DSG LOGO.png", href: "#" },
    { name: "Kweku Tech", logoSrc: "/Logos/KwekuTech-logo-primary.png", href: "#" },
    { name: "OOSec", logoSrc: "/Logos/OOSEC-LOGO-TRANSPARENT-DARK (1).png", href: "#" },
    { name: "Resolve System Limited", logoSrc: "/Logos/Resolve Systems Limited.jpg", href: "#" },
    { name: "Dynamic Data Solutions", logoSrc: "/Logos/DDS.png", href: "#" },
    { name: "Rev Autos", logoSrc: "/Logos/RevAutos.png", href: "https://www.revautosgh.com" },
    { name: "OffSec", logoSrc: "/Logos/OffSec_Tagline_White_Text.png", href: "https://www.offsec.com/" },
    { name: "echoCTF", logoSrc: "", href: "https://echoctf.red/" },
];
