import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const WHATSAPP = "9098888246";
export const PHONE = "9098888246";
export const INSTAGRAM = "education_hub_korba_bsp_janjgi";
export const SITE_NAME = "Education Hub Chhattisgarh";
export const TAGLINE = "Your Gateway to Academic Success";

export function waLink(msg?: string) {
  return `https://wa.me/91${WHATSAPP}${msg ? `?text=${encodeURIComponent(msg)}` : ""}`;
}

export function telLink() {
  return `tel:+91${PHONE}`;
}

export function igLink() {
  return `https://instagram.com/${INSTAGRAM}`;
}

export function staffTelLink(phone: string) {
  const digits = phone.replace(/\D/g, "");
  return `tel:+91${digits}`;
}

export function staffWaLink(phone: string, name: string) {
  const digits = phone.replace(/\D/g, "");
  const msg = `Hi ${name}, I would like to inquire about Education Hub Chhattisgarh.`;
  return `https://wa.me/91${digits}?text=${encodeURIComponent(msg)}`;
}
