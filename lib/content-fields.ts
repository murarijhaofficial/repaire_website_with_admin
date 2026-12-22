type Field = { label: string; initial: string; maxLength: number; multiline: boolean };

function line(label: string, initial: string): Field {
  return { label, initial, maxLength: 160, multiline: false };
}

function paragraph(label: string, initial: string): Field {
  return { label, initial, maxLength: 2400, multiline: true };
}

export const contentSections = {
  hero: {
    label: "Homepage & search",
    fields: {
      seoTitle: line("Search title", "Commercial Printer & Copier Repair in Sheridan, WY"),
      seoDescription: paragraph("Search description", "Request commercial printer and copier repair in Sheridan, WY. Get help with paper jams, poor print quality and offline printers, or ask about maintenance."),
      location: line("Location label", "Sheridan, Wyoming"),
      heading: line("Main headline", "Commercial printer & copier repair"),
      intro: paragraph("Introduction", "Get help with paper jams, poor print quality and offline printers. Request service for your office copier, workgroup printer or commercial label printer."),
      audience: line("Audience note", "For businesses and organizations"),
      caption: line("Image caption", "Diagnostics, repair & maintenance"),
      cta: line("Quote button label", "Request a quote"),
    },
  },
  services: {
    label: "Repair services",
    fields: {
      eyebrow: line("Section label", "Repair & maintenance"),
      heading: line("Heading", "What’s wrong with your printer?"),
      item1Title: line("Service 1 title", "Printer & copier repair"),
      item1Text: paragraph("Service 1 description", "Get recurring paper jams, misfeeds, unusual noises and hardware errors assessed. Include any error code and where the paper gets stuck."),
      item2Title: line("Service 2 title", "Print quality & maintenance"),
      item2Text: paragraph("Service 2 description", "Ask about faded prints, streaks, blank pages or preventive maintenance for equipment your team uses every day."),
      item3Title: line("Service 3 title", "Network printer troubleshooting"),
      item3Text: paragraph("Service 3 description", "Get help with an offline or unresponsive printer. Tell us whether the issue affects one workstation or everyone who shares it."),
    },
  },
  equipment: {
    label: "Equipment",
    fields: {
      eyebrow: line("Section label", "Equipment types"),
      heading: line("Heading", "Office printers, copiers and specialty equipment"),
      intro: paragraph("Introduction", "Share the make and model so we can confirm whether we can service your equipment."),
      item1Title: line("Equipment 1 title", "Laser & inkjet printers"),
      item1Text: paragraph("Equipment 1 description", "Desktop and workgroup printers used for everyday business documents."),
      item2Title: line("Equipment 2 title", "Copiers & multifunction printers"),
      item2Text: paragraph("Equipment 2 description", "Office equipment that prints, scans and copies."),
      item3Title: line("Equipment 3 title", "Receipt & label printers"),
      item3Text: paragraph("Equipment 3 description", "Thermal, barcode and shipping-label printers used at checkouts and packing stations."),
      item4Title: line("Equipment 4 title", "Wide-format printers"),
      item4Text: paragraph("Equipment 4 description", "Large-format equipment used for plans, posters and oversized prints."),
    },
  },
  steps: {
    label: "Request steps",
    fields: {
      heading: line("Heading", "How to request a repair"),
      item1Title: line("Step 1 title", "Describe the fault"),
      item1Text: paragraph("Step 1 description", "Have your printer model, service ZIP code and any error message handy."),
      item2Title: line("Step 2 title", "Confirm availability"),
      item2Text: paragraph("Step 2 description", "We’ll review the equipment, the symptoms and service options for your location."),
      item3Title: line("Step 3 title", "Review your quote"),
      item3Text: paragraph("Step 3 description", "Confirm the proposed work and cost before authorizing a repair."),
    },
  },
  areas: {
    label: "Service area",
    fields: {
      eyebrow: line("Section label", "Service area"),
      heading: line("Heading", "Printer repair requests in Sheridan, WY"),
      intro: paragraph("Introduction", "Include your business ZIP code to check coverage and ask about on-site service for your office, shop, clinic or warehouse."),
      cta: line("Link label", "Check service availability"),
      communities: line("Communities heading", "Communities served"),
    },
  },
  faqs: {
    label: "FAQ",
    fields: {
      eyebrow: line("Section label", "FAQ"),
      heading: line("Heading", "Commercial printer repair questions"),
      item1Title: line("FAQ 1 question", "Do you repair different printer brands?"),
      item1Text: paragraph("FAQ 1 answer", "We review service requests for equipment from multiple manufacturers. Include the make and model so we can check compatibility and parts availability."),
      item2Title: line("FAQ 2 question", "How much does commercial printer repair cost?"),
      item2Text: paragraph("FAQ 2 answer", "Cost depends on the equipment, the fault, the parts needed and the service location. Ask about diagnostic, labor, parts and travel charges when you request a quote."),
      item3Title: line("FAQ 3 question", "Can I request on-site printer repair in Sheridan?"),
      item3Text: paragraph("FAQ 3 answer", "Enter your business ZIP code and equipment model to check on-site availability. Scheduling and any travel charges are confirmed with the service details."),
      item4Title: line("FAQ 4 question", "What should I include if my printer keeps jamming or going offline?"),
      item4Text: paragraph("FAQ 4 answer", "Share the model, any error code, when the issue started and what you’ve already tried. For offline printers, mention whether other users can still print."),
      item5Title: line("FAQ 5 question", "Do you repair home printers?"),
      item5Text: paragraph("FAQ 5 answer", "Service requests are for printing equipment used by businesses and organizations."),
    },
  },
  request: {
    label: "Quote section & footer",
    fields: {
      heading: line("Form section heading", "Request a commercial printer repair quote"),
      intro: paragraph("Form section introduction", "Tell us what equipment you use, what’s going wrong and where you need service."),
      formHeading: line("Form heading", "Equipment and contact details"),
      footer: paragraph("Footer description", "Independent, multi-brand service for commercial printing equipment."),
      brandNote: line("Brand tagline", "Commercial printer & copier service"),
    },
  },
  privacy: {
    label: "Privacy policy",
    fields: {
      heading: line("Page heading", "Privacy policy"),
      intro: paragraph("Introduction", "This notice describes the intended handling of commercial service enquiries by {{businessName}}."),
      item1Title: line("Section 1 heading", "Information collected"),
      item1Text: paragraph("Section 1 text", "Contact name, company, email, phone, service ZIP code, equipment type and issue, consent and campaign attribution parameters. Turnstile may process technical information for spam prevention."),
      item2Title: line("Section 2 heading", "Purpose and sharing"),
      item2Text: paragraph("Section 2 text", "Information is used to evaluate and respond to service requests. Configured service providers may process data for database hosting, spam prevention, notification and consented analytics. No payment information is requested here."),
      item3Title: line("Section 3 heading", "Analytics"),
      item3Text: paragraph("Section 3 text", "Optional advertising analytics load only when accepted. Use cookie settings to change your choice. Campaign parameters may be attached to your submitted enquiry."),
      item4Title: line("Section 4 heading", "Retention and rights"),
      item4Text: paragraph("Section 4 text", "The business must confirm its actual retention schedule and applicable privacy rights before launch. Contact {{businessEmail}} for privacy questions."),
    },
  },
  terms: {
    label: "Terms of service",
    fields: {
      heading: line("Page heading", "Terms of service"),
      intro: paragraph("Introduction", "This page accepts enquiries for commercial printing equipment only. A submitted request does not create a repair contract or appointment."),
      item1Title: line("Section 1 heading", "Service availability"),
      item1Text: paragraph("Section 1 text", "Equipment compatibility, coverage, scheduling, diagnostic fees, parts costs and repair scope must be confirmed by the business before authorization."),
      item2Title: line("Section 2 heading", "Independent provider"),
      item2Text: paragraph("Section 2 text", "{{businessName}} does not claim manufacturer affiliation. Actual repair terms, warranties and cancellation policies must be disclosed before work begins."),
      item3Title: line("Section 3 heading", "Contact"),
      item3Text: paragraph("Section 3 text", "For service questions, contact {{businessEmail}}."),
    },
  },
  thanks: {
    label: "Thank-you page",
    fields: {
      heading: line("Page heading", "Thank you for your enquiry."),
      intro: paragraph("Confirmation message", "If you arrived here after successfully submitting the form, your request was recorded. A service request is not a confirmed appointment."),
      cta: line("Return link label", "Return to landing page"),
    },
  },
} satisfies Record<string, { label: string; fields: Record<string, Field> }>;

export type ContentSection = keyof typeof contentSections;
export type ContentValues<S extends ContentSection> = Record<keyof (typeof contentSections)[S]["fields"] & string, string>;

export function isContentSection(value: unknown): value is ContentSection {
  return typeof value === "string" && Object.hasOwn(contentSections, value);
}

export function fieldsFor(section: ContentSection) {
  return Object.entries<Field>(contentSections[section].fields);
}

export function contentItems(fields: Record<`item${number}${"Title" | "Text"}`, string>, count: number) {
  return Array.from({ length: count }, (_, index) => ({
    title: fields[`item${index + 1}Title`],
    text: fields[`item${index + 1}Text`],
  }));
}
