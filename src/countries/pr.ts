import type { CountryPhoneRule } from "./types.js";

/** Puerto Rico: +1, national number of 10 digits, trunk prefix 1. */
export const PR: CountryPhoneRule = {
  code: "PR",
  name: "Puerto Rico",
  callingCode: "1",
  lengths: [10],
  trunkPrefix: "1",
};
