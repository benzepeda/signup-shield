import type { CountryPhoneRule } from "./types.js";

/** China: +86, national number of 10-11 digits, trunk prefix 0. */
export const CN: CountryPhoneRule = {
  code: "CN",
  name: "China",
  callingCode: "86",
  lengths: [10, 11],
  trunkPrefix: "0",
};
