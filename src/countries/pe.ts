import type { CountryPhoneRule } from "./types.js";

/** Peru: +51, national number of 8-9 digits, trunk prefix 0. */
export const PE: CountryPhoneRule = {
  code: "PE",
  name: "Peru",
  callingCode: "51",
  lengths: [8, 9],
  trunkPrefix: "0",
};
