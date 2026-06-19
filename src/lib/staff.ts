export type StaffSection = "leadership" | "teaching" | "administration";

export type StaffMember = {
  id: string;
  name: string;
  role: string;
  phone?: string;
  email?: string;
  address?: string;
  dob?: string;
  subjects?: string[];
  section: StaffSection;
};

export const STAFF_SECTIONS: { id: StaffSection; title: string; description: string }[] = [
  {
    id: "leadership",
    title: "Leadership Team",
    description: "Guiding Education Hub with vision, academic excellence, and student-first leadership.",
  },
  {
    id: "teaching",
    title: "Teaching Staff",
    description: "Experienced faculty members dedicated to helping students excel across all subjects and classes.",
  },
  {
    id: "administration",
    title: "Administration & Operations",
    description: "Supporting students and parents with responsive communication and smooth day-to-day operations.",
  },
];

export const STAFF_MEMBERS: StaffMember[] = [
  {
    id: "riya-yadav",
    name: "Riya Yadav",
    role: "Academic Coordinator",
    email: "Riya1712yadav@gmail.com",
    address: "Ashok Nagar, Sarkanda, Bilaspur, Chhattisgarh",
    dob: "17 December 1998",
    phone: "8839244989",
    section: "leadership",
  },
  {
    id: "anjali-dhoshale",
    name: "Anjali Dhoshale",
    role: "Academic Coordinator",
    email: "anjalidhoshle775@gmail.com",
    address: "Bandhwapara, Sarkanda, Bilaspur, Chhattisgarh",
    dob: "02 March 1998",
    phone: "6266765916",
    section: "leadership",
  },
  {
    id: "nikhil",
    name: "Nikhil Sir",
    role: "Senior Mathematics & Physics Faculty",
    phone: "7489786959",
    subjects: [
      "Class 11th and 12th Physics",
      "Class 11th and 12th Mathematics",
      "Hindi Medium Mathematics",
      "Sainik School Mathematics",
      "Navodaya School Mathematics",
    ],
    section: "teaching",
  },
  {
    id: "manish",
    name: "Manish Sir",
    role: "Senior Mathematics & Physics Faculty",
    phone: "9516451584",
    subjects: [
      "Class 6th–10th Mathematics",
      "Class 12th Hindi Medium Mathematics",
      "Class 12th Hindi Medium Physics",
    ],
    section: "teaching",
  },
  {
    id: "piyush",
    name: "Piyush Sir",
    role: "Senior Science & Biology Faculty",
    phone: "9438729256",
    subjects: ["Class 7th–10th Science", "Class 12th Biology"],
    section: "teaching",
  },
  {
    id: "anjali-mam",
    name: "Anjali Mam",
    role: "English & Social Science Faculty",
    phone: "7489544566",
    subjects: [
      "Class 1st–10th English",
      "Social Science",
      "Sainik School Preparation",
      "Navodaya School Preparation",
    ],
    section: "teaching",
  },
  {
    id: "anjali-koshley",
    name: "Anjali Koshley",
    role: "Mathematics & Science Faculty",
    phone: "6002182923",
    subjects: ["Class 6th–8th Science", "Mathematics"],
    section: "teaching",
  },
  {
    id: "varsha",
    name: "Varsha Mam",
    role: "Primary & Science Faculty",
    phone: "9752108981",
    subjects: ["Class 1st–6th All Subjects", "Class 10th Hindi Medium Science"],
    section: "teaching",
  },
  {
    id: "urmila",
    name: "Urmila Mam",
    role: "Primary Education Specialist",
    phone: "7470407832",
    subjects: ["Class 1st–5th", "Reading Skills", "Basic Learning"],
    section: "teaching",
  },
  {
    id: "kajal",
    name: "Kajal Mam",
    role: "Calling Management and Office Administration",
    phone: "9691731166",
    section: "administration",
  },
];

export function getStaffBySection(section: StaffSection) {
  return STAFF_MEMBERS.filter((member) => member.section === section);
}
