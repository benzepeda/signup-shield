import type { CountryPhoneRule } from "./types.js";

/** Saudi Arabia: +966, national number of 8-9 digits, trunk prefix 0. */
export const SA: CountryPhoneRule = {
  code: "SA",
  name: "Saudi Arabia",
  callingCode: "966",
  lengths: [8, 9],
  trunkPrefix: "0",
};
