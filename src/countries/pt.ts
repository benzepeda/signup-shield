import type { CountryPhoneRule } from "./types.js";

/** Portugal: +351, national number of 9 digits. */
export const PT: CountryPhoneRule = {
  code: "PT",
  name: "Portugal",
  callingCode: "351",
  lengths: [9],
};
