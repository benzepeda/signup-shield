import type { CountryPhoneRule } from "./types.js";

/** Uruguay: +598, national number of 8 digits, trunk prefix 0. */
export const UY: CountryPhoneRule = {
  code: "UY",
  name: "Uruguay",
  callingCode: "598",
  lengths: [8],
  trunkPrefix: "0",
};
