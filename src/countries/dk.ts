import type { CountryPhoneRule } from "./types.js";

/** Denmark: +45, national number of 8 digits. */
export const DK: CountryPhoneRule = {
  code: "DK",
  name: "Denmark",
  callingCode: "45",
  lengths: [8],
};
