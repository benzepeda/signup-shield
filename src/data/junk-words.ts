/**
 * Placeholder and test words people (and bots) type into name and company
 * fields, in English, Spanish, Portuguese and French. Written for this project
 * (MIT). Compared against whole words after removing accents and lower-casing,
 * so real surnames that merely contain one of these strings are not affected.
 *
 * Words that are also real given names or surnames somewhere in the world
 * (e.g. "Na", "Nom", "Tester") are intentionally left out.
 */
export const JUNK_NAME_WORDS: readonly string[] = [
  // English
  "test",
  "testing",
  "asdf",
  "asd",
  "qwerty",
  "qwe",
  "zxcv",
  "hjkl",
  "lorem",
  "ipsum",
  "dummy",
  "fake",
  "foobar",
  "foo",
  "noname",
  "nobody",
  "anonymous",
  "firstname",
  "lastname",
  "fullname",
  "username",
  "admin",
  "null",
  "undefined",
  "xxx",
  "xxxx",
  "abc",
  "abcd",
  "abcde",
  // Spanish
  "prueba",
  "pruebas",
  "fulano",
  "mengano",
  "zutano",
  "nombre",
  "apellido",
  "apellidos",
  "usuario",
  "anonimo",
  "ninguno",
  "nadie",
  // Portuguese
  "teste",
  "testando",
  "ciclano",
  "beltrano",
  "nome",
  "sobrenome",
  "usuaria",
  // French
  "essai",
  "azerty",
  "anonyme",
  "prenom",
  "utilisateur",
  "personne",
];

/** Company values that say "I did not want to fill this in". Whole-value match. */
export const JUNK_COMPANY_VALUES: readonly string[] = [
  // English
  "company",
  "my company",
  "the company",
  "company name",
  "business",
  "test",
  "testing",
  "asdf",
  "qwerty",
  "none",
  "no",
  "na",
  "n a",
  "nil",
  "null",
  "xxx",
  "abc",
  "inc",
  "llc",
  "ltd",
  // Spanish
  "empresa",
  "mi empresa",
  "compania",
  "nombre de la empresa",
  "prueba",
  "ninguna",
  "ninguno",
  "nada",
  // Portuguese
  "minha empresa",
  "teste",
  "nenhuma",
  // French
  "entreprise",
  "mon entreprise",
  "societe",
  "essai",
  "aucune",
  "aucun",
];

/** Keyboard rows (QWERTY, AZERTY, QWERTZ and digits) used to spot key-mashing. */
export const KEYBOARD_ROWS: readonly string[] = [
  "qwertyuiop",
  "asdfghjkl",
  "zxcvbnm",
  "azertyuiop",
  "qsdfghjklm",
  "wxcvbn",
  "qwertzuiop",
  "yxcvbnm",
  "1234567890",
];
