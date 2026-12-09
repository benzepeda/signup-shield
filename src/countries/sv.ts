import type { CountryPhoneRule } from "./types.js";

/** El Salvador: +503, national number of 8 digits. */
export const SV: CountryPhoneRule = {
  code: "SV",
  name: "El Salvador",
  callingCode: "503",
  lengths: [8],
};
