/**
 * Details the legal pages need from the business. Fill in each value, have the
 * text reviewed, then set LEGAL_DRAFT to false: that removes the draft notice
 * and lets search engines list the pages.
 */
export const LEGAL_DRAFT = true;
export const LEGAL_ENTITY = "[registered business name]";
export const LEGAL_ADDRESS = "[postal address], Bhutan";
export const LEGAL_EMAIL = "[contact email]";
export const LEGAL_DATE = "[date]";

export type LegalSection = {
  id: string;
  heading: string;
  /** A string is a paragraph; an array is a bulleted list. */
  body: (string | string[])[];
};
