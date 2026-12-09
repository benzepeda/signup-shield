import type { CountryPhoneRule } from "./types.js";

/** Belgium: +32, national number of 8-9 digits, trunk prefix 0. */
export const BE: CountryPhoneRule = {
  code: "BE",
  name: "Belgium",
  callingCode: "32",
  lengths: [8, 9],
  trunkPrefix: "0",
};
