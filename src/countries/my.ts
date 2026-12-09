import type { CountryPhoneRule } from "./types.js";

/** Malaysia: +60, national number of 8-10 digits, trunk prefix 0. */
export const MY: CountryPhoneRule = {
  code: "MY",
  name: "Malaysia",
  callingCode: "60",
  lengths: [8, 9, 10],
  trunkPrefix: "0",
};
