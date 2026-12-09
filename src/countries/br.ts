import type { CountryPhoneRule } from "./types.js";

/** Brazil: +55, national number of 10-11 digits, trunk prefix 0. */
export const BR: CountryPhoneRule = {
  code: "BR",
  name: "Brazil",
  callingCode: "55",
  lengths: [10, 11],
  trunkPrefix: "0",
};
