import type { CountryPhoneRule } from "./types.js";

/** Nigeria: +234, national number of 7-10 digits, trunk prefix 0. */
export const NG: CountryPhoneRule = {
  code: "NG",
  name: "Nigeria",
  callingCode: "234",
  lengths: [7, 8, 10],
  trunkPrefix: "0",
};
