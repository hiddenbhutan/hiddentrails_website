export const LEGAL_ENTITY = "Hidden Trails";
export const LEGAL_ADDRESS = "Thimphu, Bhutan";
export const LEGAL_EMAIL = "thehiddenbhutan@gmail.com";
export const LEGAL_DATE = "20 December 2026";

export type LegalSection = {
  id: string;
  heading: string;
  /** A string is a paragraph; an array is a bulleted list. */
  body: (string | string[])[];
};
