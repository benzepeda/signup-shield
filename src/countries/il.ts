import type { CountryPhoneRule } from "./types.js";

/** Israel: +972, national number of 8-9 digits, trunk prefix 0. */
export const IL: CountryPhoneRule = {
  code: "IL",
  name: "Israel",
  callingCode: "972",
  lengths: [8, 9],
  trunkPrefix: "0",
};
