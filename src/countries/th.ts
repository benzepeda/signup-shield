import type { CountryPhoneRule } from "./types.js";

/** Thailand: +66, national number of 8-9 digits, trunk prefix 0. */
export const TH: CountryPhoneRule = {
  code: "TH",
  name: "Thailand",
  callingCode: "66",
  lengths: [8, 9],
  trunkPrefix: "0",
};
