import type { Metadata } from "next";
import { StaffPageContent } from "@/components/staff/StaffPageContent";
import { STAFF_MEMBERS } from "@/lib/staff";
import { SITE_NAME } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Our Staff",
  description:
    "Meet the leadership team, teaching faculty, and administration staff at Education Hub Chhattisgarh — experienced educators across Bilaspur, Janjgir, and Korba.",
  keywords: [
    "Education Hub staff",
    "coaching faculty Bilaspur",
    "teachers Chhattisgarh",
    "Education Hub Chhattisgarh faculty",
    "experienced teachers",
  ],
  openGraph: {
    title: `Our Staff | ${SITE_NAME}`,
    description:
      "Meet our leadership team and experienced faculty members dedicated to student success.",
    type: "website",
  },
};

export default function OurStaffPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: SITE_NAME,
    employee: STAFF_MEMBERS.filter((member) => member.phone).map((member) => ({
      "@type": "Person",
      name: member.name,
      jobTitle: member.role,
      telephone: `+91${member.phone}`,
      ...(member.email ? { email: member.email } : {}),
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <StaffPageContent />
    </>
  );
}
