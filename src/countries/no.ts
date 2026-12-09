import type { CountryPhoneRule } from "./types.js";

/** Norway: +47, national number of 8 digits. */
export const NO: CountryPhoneRule = {
  code: "NO",
  name: "Norway",
  callingCode: "47",
  lengths: [8],
};
