import test from "node:test";
import assert from "node:assert/strict";
import { requiredCharacters, storedCharacters } from "../scripts/language-fonts.mjs";

test("bundled Chinese and Korean fonts include every character the site uses", async () => {
  const [required, stored] = await Promise.all([requiredCharacters(), storedCharacters()]);
  for (const [name, characters] of Object.entries(required)) {
    const missing = [...characters].filter(character => !stored[name].includes(character)).join("");
    assert.equal(missing, "", `${name} is missing ${missing}. Run \`npm run build\`, then \`npm run fonts\`.`);
  }
});
