import type { CountryPhoneRule } from "./types.js";

/** Ecuador: +593, national number of 8-9 digits, trunk prefix 0. */
export const EC: CountryPhoneRule = {
  code: "EC",
  name: "Ecuador",
  callingCode: "593",
  lengths: [8, 9],
  trunkPrefix: "0",
};
