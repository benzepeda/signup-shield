import type { CountryPhoneRule } from "./types.js";

/** Turkey: +90, national number of 10 digits, trunk prefix 0. */
export const TR: CountryPhoneRule = {
  code: "TR",
  name: "Turkey",
  callingCode: "90",
  lengths: [10],
  trunkPrefix: "0",
};
