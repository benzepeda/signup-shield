import type { CountryPhoneRule } from "./types.js";

/** New Zealand: +64, national number of 8-10 digits, trunk prefix 0. */
export const NZ: CountryPhoneRule = {
  code: "NZ",
  name: "New Zealand",
  callingCode: "64",
  lengths: [8, 9, 10],
  trunkPrefix: "0",
};
