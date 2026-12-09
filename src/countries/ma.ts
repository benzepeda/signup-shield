import type { CountryPhoneRule } from "./types.js";

/** Morocco: +212, national number of 9 digits, trunk prefix 0. */
export const MA: CountryPhoneRule = {
  code: "MA",
  name: "Morocco",
  callingCode: "212",
  lengths: [9],
  trunkPrefix: "0",
};
