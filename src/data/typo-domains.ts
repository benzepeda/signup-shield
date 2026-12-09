/**
 * Common misspellings of big email providers, mapped to the likely intended
 * domain. Written for this project (MIT). Only misspellings that are not
 * themselves real mail providers are listed.
 */
export const TYPO_DOMAINS: ReadonlyMap<string, string> = new Map<string, string>([
  // gmail.com
  ["gmial.com", "gmail.com"],
  ["gmal.com", "gmail.com"],
  ["gmai.com", "gmail.com"],
  ["gamil.com", "gmail.com"],
  ["gmaill.com", "gmail.com"],
  ["gmali.com", "gmail.com"],
  ["gnail.com", "gmail.com"],
  ["gmaik.com", "gmail.com"],
  ["gmeil.com", "gmail.com"],
  ["gmil.com", "gmail.com"],
  ["gmail.cm", "gmail.com"],
  ["gmail.co", "gmail.com"],
  ["gmail.om", "gmail.com"],
  ["gmail.comm", "gmail.com"],
  ["googlemail.co", "googlemail.com"],
  // hotmail.com
  ["hotmial.com", "hotmail.com"],
  ["hotmal.com", "hotmail.com"],
  ["hotmai.com", "hotmail.com"],
  ["hotamil.com", "hotmail.com"],
  ["hotmaill.com", "hotmail.com"],
  ["hotmali.com", "hotmail.com"],
  ["hormail.com", "hotmail.com"],
  ["homail.com", "hotmail.com"],
  ["hotmil.com", "hotmail.com"],
  ["hotmail.cm", "hotmail.com"],
  ["hotmail.co", "hotmail.com"],
  // outlook.com
  ["outlok.com", "outlook.com"],
  ["outllok.com", "outlook.com"],
  ["otlook.com", "outlook.com"],
  ["outloo.com", "outlook.com"],
  ["outlook.co", "outlook.com"],
  ["outlook.cm", "outlook.com"],
  ["outlookk.com", "outlook.com"],
  // yahoo.com
  ["yaho.com", "yahoo.com"],
  ["yahooo.com", "yahoo.com"],
  ["yhoo.com", "yahoo.com"],
  ["yhaoo.com", "yahoo.com"],
  ["yahho.com", "yahoo.com"],
  ["yahoo.cm", "yahoo.com"],
  // icloud.com
  ["iclod.com", "icloud.com"],
  ["icoud.com", "icloud.com"],
  ["icloud.co", "icloud.com"],
  ["iclould.com", "icloud.com"],
  // live.com / aol.com / protonmail
  ["live.cm", "live.com"],
  ["aol.cm", "aol.com"],
  ["protonmial.com", "protonmail.com"],
  ["protonmai.com", "protonmail.com"],
]);

/**
 * Misspelled ".com" endings. None of these is a real top-level domain, so the
 * user almost certainly meant ".com". (".co" is a real TLD and is not here.)
 */
export const TYPO_TLDS: ReadonlyMap<string, string> = new Map<string, string>([
  ["con", "com"],
  ["cmo", "com"],
  ["ocm", "com"],
  ["vom", "com"],
  ["xom", "com"],
  ["comm", "com"],
  ["coom", "com"],
]);
