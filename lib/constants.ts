export type PracticeCategory = "Litigation" | "Advisory" | "Dispute Resolution" | "All";

export interface PracticeArea {
  id: string;
  title: string;
  category: PracticeCategory;
  icon: string;
  summary: string;
  details: string;
}

export interface Attorney {
  name: string;
  title: string;
  focus: string;
  bio: string;
  gradient: string;
  email?: string;
  phone?: string;
}

export interface ClientLogo {
  name: string;
  shortName: string;
  image?: string;
  className?: string;
}

export const FIRM = {
  name: "Wankhede And Partner LLP",
  location: "Bilaspur, Chhattisgarh",
  email: "wankhedeandpartnersllp@gmail.com",
  internshipEmail: "internship.dkw@gmail.com",
  phone: "9977280280",
  address: ["402, Coconut Tower", "Hansa Vihar, Shrikant Verma Marg", "Bilaspur, Chhattisgarh"],
};

export const PRACTICE_AREAS: PracticeArea[] = [
  { id: "civil", title: "Civil Law", category: "Litigation", icon: "scale", summary: "Representation and legal strategy for civil disputes, proceedings and remedies.", details: "The firm handles civil litigation, legal drafting, case preparation and representation before the High Court of Chhattisgarh, District Courts and other forums." },
  { id: "writ-jurisdiction", title: "Writ Jurisdiction", category: "Litigation", icon: "balance", summary: "Constitutional remedies and writ proceedings before the High Court of Chhattisgarh.", details: "Our work includes drafting and conducting writ petitions, writ appeals and related constitutional proceedings, with careful attention to public-law remedies and procedure." },
  { id: "criminal", title: "Criminal Law", category: "Litigation", icon: "shield", summary: "Diligent representation in criminal proceedings, appeals, bail matters and related litigation.", details: "The team works on criminal petitions, bail applications, criminal appeals and proceedings before the High Court and District Courts." },
  { id: "arbitration", title: "Arbitration", category: "Dispute Resolution", icon: "gavel", summary: "Preparation, representation and strategy for arbitral proceedings and arbitration appeals.", details: "The firm appears before arbitral forums and handles arbitration-related drafting, proceedings, appeals and dispute-resolution strategy." },
  { id: "banking-finance", title: "Banking & Finance", category: "Advisory", icon: "briefcase", summary: "Legal assistance for banking, finance, recovery and related commercial matters.", details: "The practice includes banking-law advice, financial disputes and related litigation, with an emphasis on clear documentation and practical legal solutions." },
  { id: "anti-corruption", title: "Anti-Corruption", category: "Litigation", icon: "shield", summary: "Careful legal representation in matters involving public institutions and anti-corruption proceedings.", details: "The firm brings litigation experience and detailed legal research to matters involving public bodies, statutory authorities and anti-corruption issues." },
  { id: "intellectual-property", title: "Intellectual Property", category: "Advisory", icon: "lightbulb", summary: "Research, advisory and dispute support for intellectual-property matters.", details: "The team has worked on intellectual-property research, corporate and commercial matters, and disputes requiring careful analysis of rights and documentation." },
  { id: "real-estate", title: "Real Estate", category: "Advisory", icon: "building", summary: "Legal guidance for property, land, documentation and real-estate disputes.", details: "The firm advises and represents clients in property-related matters, with a focus on drafting, due diligence and effective dispute resolution." },
  { id: "dispute-resolution", title: "Dispute Resolution", category: "Dispute Resolution", icon: "handshake", summary: "Strategic negotiation, mediation, arbitration and litigation support for complex disputes.", details: "Wankhede And Partner LLP combines court practice with mediation, negotiation and arbitration experience to help clients pursue sound and efficient resolutions." },
];

export const ATTORNEYS: Attorney[] = [
  { name: "Dhiraj Kumar Wankhede", title: "Managing Partner", focus: "Litigation · Constitutional Law · Dispute Resolution", phone: "9977280280", email: "d.k.wankhede@gmail.com", bio: "Advocate Dhiraj Kumar Wankhede brings nearly two decades of experience in litigation, constitutional law and dispute resolution. Enrolled with the Bar Council of Chhattisgarh in 2007, he appears before the High Court of Chhattisgarh, District Courts and tribunals. He has served as Government Advocate and as Standing Counsel for institutions including NHAI, MoRTH, NMC and UGC. He has also been appointed Mediator by the High Court of Chhattisgarh.", gradient: "from-[#a78658] to-[#2b2119]" },
  { name: "Swati Wankhede", title: "Partner", focus: "Legal Practice", bio: "Swati Wankhede is a partner of Wankhede And Partner LLP. The supplied firm brief does not include further profile or contact details.", gradient: "from-[#8b6a47] to-[#1d1915]" },
  { name: "Aniruddh Singh", title: "Senior Associate", focus: "Litigation · Constitutional Law · Commercial Disputes", phone: "7000145356", email: "aniruddhlaw@gmail.com", bio: "Aniruddh Singh works across litigation, constitutional law, commercial disputes, arbitration and government legal work. He appears before the High Court of Chhattisgarh, District Courts, tribunals and arbitral forums, and holds a B.B.A. LL.B. from Symbiosis Law School, Hyderabad.", gradient: "from-[#6f6254] to-[#171513]" },
  { name: "Sanchit Bhatt", title: "Senior Associate", focus: "Civil Litigation · Legal Advisory", phone: "7415892981", email: "advsanchit98@gmail.com", bio: "Sanchit Bhatt practises in civil litigation, legal advisory work and court proceedings. He works on drafting, case management, legal research and client interaction, and appears before the High Court of Chhattisgarh, District Courts, tribunals and arbitral forums.", gradient: "from-[#92724f] to-[#171513]" },
  { name: "Samyak Singhai", title: "Senior Associate", focus: "Criminal Justice · Litigation", phone: "7509220092", email: "advsamyaksinghai9@gmail.com", bio: "Samyak Singhai has postgraduate specialisation in the Criminal Justice System and experience in litigation, legal drafting and dispute resolution. He has appeared before the High Court of Chhattisgarh, District Courts and arbitral forums across the region.", gradient: "from-[#85715e] to-[#171513]" },
  { name: "Aishley Shrivastava", title: "Associate", focus: "Civil & Criminal Litigation · Constitutional Law", phone: "9109830920", email: "aishley2@outlook.com", bio: "Aishley Shrivastava is an advocate practising before the High Court of Chhattisgarh. Her work includes civil and criminal writ petitions, bail applications, service matters, arbitration appeals, criminal appeals and legal research. She holds a B.A. LL.B. (Hons.) and an LL.M. in Corporate and Commercial Law.", gradient: "from-[#9f825e] to-[#211a15]" },
  { name: "Shreya Daga", title: "Associate", focus: "Litigation · Taxation · Commercial Law", phone: "8839158600", email: "shreyadagalaw22@gmail.com", bio: "Shreya Daga works across litigation, taxation, commercial law, arbitration and contractual advisory matters. Her experience includes proceedings before the High Court, Tax Tribunal and Commercial Court, along with drafting, legal research and contract review.", gradient: "from-[#75604c] to-[#171513]" },
  { name: "Aayush Tamboli", title: "Associate", focus: "Civil, Criminal & Constitutional Litigation", phone: "7581992289", email: "aayush.tamboli.advocate@gmail.com", bio: "Aayush Tamboli combines legal and commerce education in his work on statutory interpretation, judicial research, pleadings and litigation documents. His professional exposure includes civil, criminal, constitutional and service-related litigation.", gradient: "from-[#8e704e] to-[#171513]" },
  { name: "Swati Ther", title: "Associate", focus: "Constitutional Law · Human Rights · ADR", phone: "9301892464", email: "kumariswatither@gmail.com", bio: "Swati Ther works in legal research, drafting, litigation support and court procedures. Her interests include constitutional law, criminal law, human rights, banking law, civil and writ litigation, arbitration and alternative dispute resolution.", gradient: "from-[#8a755c] to-[#171513]" },
  { name: "Krish Agrawal", title: "Associate", focus: "Litigation · Constitutional Law · ADR", phone: "6261967809", email: "krishagrawal.official.3@gmail.com", bio: "Krish Agrawal has academic and practical exposure to judicial institutions, constitutional and human-rights matters, litigation and alternative dispute resolution. He holds a B.Com. LL.B. (Hons.) from Guru Ghasidas Vishwavidyalaya.", gradient: "from-[#827061] to-[#171513]" },
  { name: "Vinay Singh Rathore", title: "Associate", focus: "Civil, Criminal & Revenue Matters", phone: "8085713828", email: "SICHYVINAY716@gmail.com", bio: "Vinay Singh Rathore is an advocate and legal advisor with experience in civil, criminal and revenue matters before the High Court of Chhattisgarh and District and Sessions Courts. He has also worked as Legal Advisor to the Municipal Corporation, Korba.", gradient: "from-[#8b6c4e] to-[#171513]" },
  { name: "Alind Sahu", title: "Associate", focus: "Litigation · Public Law · Human Rights", phone: "8718905769", email: "alindsahu7@gmail.com", bio: "Alind Sahu is a law graduate with exposure to judicial institutions, constitutional and human-rights matters and courtroom proceedings. His internships include the Law Commission, Chhattisgarh Human Rights Commission, District and Sessions Court and High Court of Chhattisgarh.", gradient: "from-[#77624e] to-[#171513]" },
];

export const CLIENT_LOGOS: ClientLogo[] = [
  { name: "National Highway Authority of India", shortName: "NHAI", image: "/images/client-nhai.jpeg" },
  { name: "National Medical Commission", shortName: "NMC", image: "/images/client-nmc.jpg" },
  { name: "Ministry of Road Transport & Highways", shortName: "MoRTH", image: "/images/client-morth.png" },
  { name: "University Grants Commission", shortName: "UGC", image: "/images/client-ugc.jpeg" },
  { name: "Chhattisgarh State Co-operative Marketing Federation Ltd", shortName: "Chhattisgarh State Co-operative Marketing Federation" },
];

export const OFFICE_IMAGES = [
  { src: "/images/office-04.jpeg", alt: "Consultation room with a conference table and courtroom painting" },
  { src: "/images/office-05.jpeg", alt: "Private office with legal library and framed credentials" },
  { src: "/images/office-07.jpeg", alt: "Conference room lined with law reports" },
  { src: "/images/office-02.jpeg", alt: "Office library and workstations" },
  { src: "/images/office-01.jpeg", alt: "Private desk and framed certificates" },
  { src: "/images/office-06.jpeg", alt: "Meeting room with framed certificates" },
];

export const FIRM_VALUES = [
  { num: "01", title: "Professional integrity", description: "A principled and accountable approach to every legal engagement." },
  { num: "02", title: "Legal excellence", description: "Well-researched, strategically developed and legally sound solutions." },
  { num: "03", title: "Client-focused practice", description: "Clear communication and a practical understanding of each client’s circumstances and objectives." },
];
