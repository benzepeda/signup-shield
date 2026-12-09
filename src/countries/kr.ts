import type { CountryPhoneRule } from "./types.js";

/** South Korea: +82, national number of 8-10 digits, trunk prefix 0. */
export const KR: CountryPhoneRule = {
  code: "KR",
  name: "South Korea",
  callingCode: "82",
  lengths: [8, 9, 10],
  trunkPrefix: "0",
};
