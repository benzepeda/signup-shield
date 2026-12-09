import { describe, expect, it } from "vitest";
import { fired } from "../helpers.js";

describe("name-junk", () => {
  it.each([
    ["test", "placeholder word"],
    ["Juan Test", "placeholder word"],
    ["Prueba Prueba", "placeholder word"],
    ["Teste da Silva", "placeholder word"],
    ["Essai", "placeholder word"],
    ["asdf", "placeholder word"],
    ["Qwerty Uiop", "placeholder word"],
    ["aaa", "same letter"],
    ["Joooohn", "same letter"],
    ["123", "only digits"],
    ["John123", "contains a number"],
    ["x", "a single letter"],
    ["...", "no letters"],
    ["sdfghj", "keyboard sequence"],
    ["Best deals www.example.com", "URL"],
    ["https://example.org", "URL"],
    ["mail me@example.com", "URL or email"],
  ])("fires for %j", (name, reason) => {
    const s = fired({ name }, "name-junk");
    expect(s?.weight).toBe(25);
    expect(s?.evidence).toContain(reason);
  });

  it.each([
    "María José López-Núñez",
    "José Ñúñez de la Peña y Ortíz",
    "João Gonçalves",
    "François Lefèvre",
    "Nguyễn Thị Minh Khai",
    "Oluwaseun Adébáyọ̀",
    "Chukwuemeka Okonkwo",
    "Wanjiru Kamau",
    "李伟",
    "王",
    "佐藤 花子",
    "김민준",
    "Ng",
    "Siobhán Ó Briain",
    "Laverty",
    "Testa",
    "Aaron Abbott",
    "D'Angelo",
    "Zoë Brontë-Smith",
    "",
  ])("leaves the real-looking name %j alone", (name) => {
    expect(fired({ name }, "name-junk")).toBeUndefined();
  });

  it("does nothing without a name", () => {
    expect(fired({}, "name-junk")).toBeUndefined();
  });
});
