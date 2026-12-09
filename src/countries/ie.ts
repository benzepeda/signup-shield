import type { CountryPhoneRule } from "./types.js";

/** Ireland: +353, national number of 7-9 digits, trunk prefix 0. */
export const IE: CountryPhoneRule = {
  code: "IE",
  name: "Ireland",
  callingCode: "353",
  lengths: [7, 8, 9],
  trunkPrefix: "0",
};
