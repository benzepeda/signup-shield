import type { CountryPhoneRule } from "./types.js";

/** Egypt: +20, national number of 8-10 digits, trunk prefix 0. */
export const EG: CountryPhoneRule = {
  code: "EG",
  name: "Egypt",
  callingCode: "20",
  lengths: [8, 9, 10],
  trunkPrefix: "0",
};
