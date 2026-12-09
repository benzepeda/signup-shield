import type { CountryPhoneRule } from "./types.js";

/** Paraguay: +595, national number of 7-9 digits, trunk prefix 0. */
export const PY: CountryPhoneRule = {
  code: "PY",
  name: "Paraguay",
  callingCode: "595",
  lengths: [7, 8, 9],
  trunkPrefix: "0",
};
