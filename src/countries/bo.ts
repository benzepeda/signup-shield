import type { CountryPhoneRule } from "./types.js";

/** Bolivia: +591, national number of 8 digits, trunk prefix 0. */
export const BO: CountryPhoneRule = {
  code: "BO",
  name: "Bolivia",
  callingCode: "591",
  lengths: [8],
  trunkPrefix: "0",
};
