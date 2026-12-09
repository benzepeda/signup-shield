import type { CountryPhoneRule } from "./types.js";

/** Singapore: +65, national number of 8 digits. */
export const SG: CountryPhoneRule = {
  code: "SG",
  name: "Singapore",
  callingCode: "65",
  lengths: [8],
};
