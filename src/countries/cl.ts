import type { CountryPhoneRule } from "./types.js";

/** Chile: +56, national number of 9 digits. */
export const CL: CountryPhoneRule = {
  code: "CL",
  name: "Chile",
  callingCode: "56",
  lengths: [9],
};
