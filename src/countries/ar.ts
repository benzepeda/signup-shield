import type { CountryPhoneRule } from "./types.js";

/** Argentina: +54, national number of 10-11 digits, trunk prefix 0. */
export const AR: CountryPhoneRule = {
  code: "AR",
  name: "Argentina",
  callingCode: "54",
  lengths: [10, 11],
  trunkPrefix: "0",
};
