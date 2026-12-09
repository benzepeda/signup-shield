import type { CountryPhoneRule } from "./types.js";

/** Japan: +81, national number of 9-10 digits, trunk prefix 0. */
export const JP: CountryPhoneRule = {
  code: "JP",
  name: "Japan",
  callingCode: "81",
  lengths: [9, 10],
  trunkPrefix: "0",
};
