import type { CountryPhoneRule } from "./types.js";

/** Pakistan: +92, national number of 9-10 digits, trunk prefix 0. */
export const PK: CountryPhoneRule = {
  code: "PK",
  name: "Pakistan",
  callingCode: "92",
  lengths: [9, 10],
  trunkPrefix: "0",
};
