import type { CountryPhoneRule } from "./types.js";

/** Vietnam: +84, national number of 9-10 digits, trunk prefix 0. */
export const VN: CountryPhoneRule = {
  code: "VN",
  name: "Vietnam",
  callingCode: "84",
  lengths: [9, 10],
  trunkPrefix: "0",
};
