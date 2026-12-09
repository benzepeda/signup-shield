import type { CountryPhoneRule } from "./types.js";

/** Greece: +30, national number of 10 digits. */
export const GR: CountryPhoneRule = {
  code: "GR",
  name: "Greece",
  callingCode: "30",
  lengths: [10],
};
