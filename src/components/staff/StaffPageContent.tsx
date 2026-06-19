"use client";

import { motion } from "framer-motion";
import { Users } from "lucide-react";
import { StaffCard } from "@/components/staff/StaffCard";
import { STAFF_SECTIONS, getStaffBySection } from "@/lib/staff";

const sectionGridClass: Record<string, string> = {
  leadership: "grid sm:grid-cols-2 gap-6",
  teaching: "grid sm:grid-cols-2 xl:grid-cols-3 gap-6",
  administration: "grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-2xl",
};

export function StaffPageContent() {
  return (
    <div className="py-20 bg-gradient-premium min-h-screen">
      <div className="max-w-7xl mx-auto px-4">
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent-cyan/15 border border-accent-cyan/30 mb-4">
            <Users className="text-accent-cyan" size={32} aria-hidden />
          </div>
          <h1 className="section-title">Our Staff</h1>
          <p className="section-subtitle">
            Meet the experienced faculty and leadership team at Education Hub Chhattisgarh
          </p>
        </motion.header>

        <div className="space-y-20">
          {STAFF_SECTIONS.map((section, sectionIndex) => {
            const members = getStaffBySection(section.id);
            return (
              <motion.section
                key={section.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: sectionIndex * 0.05 }}
                aria-labelledby={`staff-section-${section.id}`}
              >
                <div className="text-center mb-8">
                  <h2 id={`staff-section-${section.id}`} className="section-title">
                    {section.title}
                  </h2>
                  <p className="text-white/60 max-w-2xl mx-auto">{section.description}</p>
                </div>
                <div className={sectionGridClass[section.id]}>
                  {members.map((member, index) => (
                    <StaffCard key={member.id} member={member} index={index} />
                  ))}
                </div>
              </motion.section>
            );
          })}
        </div>
      </div>
    </div>
  );
}
