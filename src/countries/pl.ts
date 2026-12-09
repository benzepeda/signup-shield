import type { CountryPhoneRule } from "./types.js";

/** Poland: +48, national number of 9 digits. */
export const PL: CountryPhoneRule = {
  code: "PL",
  name: "Poland",
  callingCode: "48",
  lengths: [9],
};
