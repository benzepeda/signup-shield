import type { CountryPhoneRule } from "./types.js";

/** Philippines: +63, national number of 8-10 digits, trunk prefix 0. */
export const PH: CountryPhoneRule = {
  code: "PH",
  name: "Philippines",
  callingCode: "63",
  lengths: [8, 9, 10],
  trunkPrefix: "0",
};
