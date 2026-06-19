"use client";

import { motion } from "framer-motion";
import { User, Phone, MessageCircle, Mail, MapPin, Calendar, BookOpen } from "lucide-react";
import type { StaffMember } from "@/lib/staff";
import { staffTelLink, staffWaLink } from "@/lib/utils";

type StaffCardProps = {
  member: StaffMember;
  index: number;
};

export function StaffCard({ member, index }: StaffCardProps) {
  const initials = member.name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      whileHover={{ y: -6 }}
      className="card-premium group flex flex-col h-full hover:shadow-lg hover:shadow-accent-cyan/10 hover:border-accent-cyan/40"
    >
      <div className="flex items-start gap-4 mb-4">
        <div className="relative shrink-0">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-accent-cyan/30 to-accent-blue/20 border-2 border-accent-cyan/40 flex items-center justify-center overflow-hidden group-hover:border-accent-cyan transition-colors duration-300">
            <span className="text-xl font-bold text-accent-cyan">{initials}</span>
            <User className="absolute bottom-0 right-0 text-white/20" size={48} aria-hidden />
          </div>
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="font-bold text-lg text-white group-hover:text-accent-cyan transition-colors duration-300">
            {member.name}
          </h3>
          <p className="text-accent-cyan text-sm font-medium mt-1">{member.role}</p>
        </div>
      </div>

      <div className="space-y-2 text-sm text-white/70 flex-1">
        {member.email && (
          <p className="flex items-start gap-2">
            <Mail className="text-accent-cyan shrink-0 mt-0.5" size={16} aria-hidden />
            <a href={`mailto:${member.email}`} className="hover:text-accent-cyan transition-colors break-all">
              {member.email}
            </a>
          </p>
        )}
        {member.address && (
          <p className="flex items-start gap-2">
            <MapPin className="text-accent-cyan shrink-0 mt-0.5" size={16} aria-hidden />
            <span>{member.address}</span>
          </p>
        )}
        {member.dob && (
          <p className="flex items-start gap-2">
            <Calendar className="text-accent-cyan shrink-0 mt-0.5" size={16} aria-hidden />
            <span>{member.dob}</span>
          </p>
        )}
        {member.subjects && member.subjects.length > 0 && (
          <div className="pt-1">
            <p className="flex items-center gap-2 font-semibold text-white/90 mb-2">
              <BookOpen className="text-accent-cyan" size={16} aria-hidden />
              Subjects
            </p>
            <ul className="space-y-1 pl-1">
              {member.subjects.map((subject) => (
                <li key={subject} className="flex items-start gap-2">
                  <span className="text-accent-cyan mt-1.5 shrink-0">•</span>
                  <span>{subject}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {member.phone && (
        <div className="flex flex-wrap gap-2 mt-5 pt-4 border-t border-white/10">
          <a
            href={staffTelLink(member.phone)}
            className="inline-flex items-center gap-2 bg-accent-cyan/15 text-accent-cyan px-4 py-2 rounded-lg text-sm font-semibold hover:bg-accent-cyan hover:text-navy-dark transition-all duration-300"
            aria-label={`Call ${member.name}`}
          >
            <Phone size={16} aria-hidden />
            Call
          </a>
          <a
            href={staffWaLink(member.phone, member.name)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-green-500/15 text-green-400 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-green-500 hover:text-white transition-all duration-300"
            aria-label={`WhatsApp ${member.name}`}
          >
            <MessageCircle size={16} aria-hidden />
            WhatsApp
          </a>
        </div>
      )}
    </motion.article>
  );
}
