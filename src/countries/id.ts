import type { CountryPhoneRule } from "./types.js";

/** Indonesia: +62, national number of 8-12 digits, trunk prefix 0. */
export const ID: CountryPhoneRule = {
  code: "ID",
  name: "Indonesia",
  callingCode: "62",
  lengths: [8, 9, 10, 11, 12],
  trunkPrefix: "0",
};
