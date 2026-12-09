import type { CountryPhoneRule } from "./types.js";

/** Costa Rica: +506, national number of 8 digits. */
export const CR: CountryPhoneRule = {
  code: "CR",
  name: "Costa Rica",
  callingCode: "506",
  lengths: [8],
};
