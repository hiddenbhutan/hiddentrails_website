import druk from "./druk-path.json";
import stampData from "./stamps.json";
import trekData from "./treks.json";

export type Trek = (typeof trekData)[number];
export type Stamp = (typeof stampData)[number];

export const treks = trekData;
export const stamps = stampData;
export const drukPath = druk;
export const DRUK = trekData[0];

export const km = (n: number) => n.toLocaleString("en", { maximumFractionDigits: 1 });
export const metres = (n: number) => n.toLocaleString("en");
