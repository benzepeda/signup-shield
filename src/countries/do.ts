import type { CountryPhoneRule } from "./types.js";

/** Dominican Republic: +1, national number of 10 digits, trunk prefix 1. */
export const DO: CountryPhoneRule = {
  code: "DO",
  name: "Dominican Republic",
  callingCode: "1",
  lengths: [10],
  trunkPrefix: "1",
};
