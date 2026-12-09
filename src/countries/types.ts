export interface CountryPhoneRule {
  /** ISO 3166-1 alpha-2. */
  code: string;
  /** English name. */
  name: string;
  /** International calling code, digits only ("52" for Mexico). */
  callingCode: string;
  /** Valid lengths of the national significant number (no calling code, no trunk prefix). */
  lengths: readonly number[];
  /** Digit dialled before the number nationally ("0" in most of Europe), if any. */
  trunkPrefix?: string;
}
