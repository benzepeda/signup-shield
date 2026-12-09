import type { CountryPhoneRule } from "./types.js";

/** Guatemala: +502, national number of 8 digits. */
export const GT: CountryPhoneRule = {
  code: "GT",
  name: "Guatemala",
  callingCode: "502",
  lengths: [8],
};
