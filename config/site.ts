/** Central company details. Update this file to change contact information site-wide. */
export const SITE_CONFIG = {
  companyName: "PROCUT ENGINEERING",
  shortName: "PROCUT",
  tagline: "Customised To Fit Your Requirements",
  slogan: "Cut To Your Spec.",
  shortDescription: "Sheet fabrication, electrical enclosures, wiring, switchgear, copper busbars, steel trunking, installation and maintenance for industrial, commercial, mining and domestic requirements.",
  city: "Harare",
  country: "Zimbabwe",
  address: "55 Kelvin North, Graniteside, Harare, Zimbabwe",
  phone: "0772 340 505 / 0774 344 444",
  phoneNumbers: ["0772 340 505", "0774 344 444"],
  whatsapp: "263772340505",
  whatsappNumbers: ["263772340505", "263774344444"],
  email: "sales@procut.co.zw",
  secondaryEmail: "procutmetalfab@gmail.com",
  website: "https://www.procut.co.zw",
  social: { linkedin: "", instagram: "", facebook: "" },
  currency: "USD",
  locale: "en-ZW",
  announcement: "CUSTOMISED TO FIT YOUR REQUIREMENTS. CUT TO YOUR SPEC.",
  copyrightYear: 2026,
} as const;

export function whatsappUrl(
  message: string,
  number: string = SITE_CONFIG.whatsapp
) {
  const cleanNumber = number.replace(/\D/g, "");
  return cleanNumber
    ? `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`
    : "";
}
export function contactHref() {
  return SITE_CONFIG.email ? `mailto:${SITE_CONFIG.email}` : "/contact";
}
