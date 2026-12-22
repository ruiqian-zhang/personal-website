import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { load } from "cheerio";

// Full Chinese and Korean fonts are several megabytes, so the site stores copies that hold only the characters it uses.
// After adding or changing translated text, run `npm run build`, then `npm run fonts`, then build again.
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const fonts = path.join(root, "app", "fonts");
const manifest = path.join(fonts, "language-characters.json");
const han = /[\u2e80-\u9fff\uf900-\ufaff\uff00-\uffef\u3000-\u303f]/g;
const hangul = /[\u1100-\u11ff\u3000-\u303f\u3130-\u318f\uac00-\ud7af]/g;
const collect = (texts, pattern) => [...new Set(texts.join("").match(pattern) ?? [])].sort().join("");
// Google trims a limited number of characters per file, so body fonts are split here. Keep this in step with unicode-range in globals.css.
const split = "\u6c00";

async function files(directory, extension) {
  const entries = await fs.readdir(directory, { recursive: true, withFileTypes: true }).catch(() => []);
  return entries.filter(entry => entry.isFile() && extension.test(entry.name)).map(entry => path.join(entry.parentPath, entry.name));
}

/** Characters each font needs. Heading lists are empty until the site has been built. */
export async function requiredCharacters() {
  const translations = JSON.parse(await fs.readFile(path.join(root, "app", "translations.json"), "utf8"));
  const source = await Promise.all((await files(path.join(root, "app"), /\.tsx?$/)).map(file => fs.readFile(file, "utf8")));
  const keys = new Set();
  // Pages are exported in English, and English text is the translation key.
  for (const file of await files(path.join(root, "out"), /\.html$/)) {
    const $ = load(await fs.readFile(file, "utf8"));
    $("h1, h2, h3, dd, .header-right nav a").find("*").addBack().contents().each((_, node) => { if (node.type === "text") keys.add(node.data.trim()); });
  }
  const headings = index => [...keys].map(key => translations[key]?.[index] ?? "");
  const result = { NotoSerifKR: collect(headings(3), hangul) };
  for (const [index, script] of ["SC", "TC"].entries()) {
    result[`NotoSerif${script}`] = collect(headings(index), han);
    const body = [...collect([...Object.values(translations).map(values => values[index]), ...source], han)];
    result[`NotoSans${script}-1`] = body.filter(character => character < split).join("");
    result[`NotoSans${script}-2`] = body.filter(character => character >= split).join("");
  }
  // The English home page also types out a Chinese greeting.
  result["NotoSerifSC-Greeting"] = collect([await fs.readFile(path.join(root, "app", "typewriter-state.ts"), "utf8")], han);
  return result;
}

export async function storedCharacters() {
  return JSON.parse(await fs.readFile(manifest, "utf8"));
}

async function download(name, characters) {
  const family = name.replace(/^Noto(Serif|Sans)(SC|TC|KR).*/, "Noto $1 $2");
  const headers = { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/140.0 Safari/537.36" };
  const response = await fetch(`https://fonts.googleapis.com/css2?family=${family.replaceAll(" ", "+")}:wght@400&text=${encodeURIComponent(characters)}`, { headers });
  const urls = [...(await response.text()).matchAll(/url\((https:\/\/fonts\.gstatic\.com\/[^)]+)\) format\('woff2'\)/g)].map(match => match[1]);
  if (!response.ok || urls.length !== 1) throw new Error(`${name}: expected one font file, received ${urls.length}`);
  const font = Buffer.from(await (await fetch(urls[0], { headers })).arrayBuffer());
  if (font.subarray(0, 4).toString() !== "wOF2") throw new Error(`${name}: the download is not a WOFF2 font`);
  return font;
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  const required = await requiredCharacters();
  if (!required.NotoSerifSC) throw new Error("Run `npm run build` first so the headings can be read from out/.");
  const downloaded = await Promise.all(Object.entries(required).map(async ([name, characters]) => [name, await download(name, characters)]));
  for (const [name, font] of downloaded) {
    await fs.writeFile(path.join(fonts, `${name}.woff2`), font);
    console.log(`${name}.woff2: ${required[name].length} characters, ${Math.round(font.length / 1024)} KB`);
  }
  await fs.writeFile(manifest, JSON.stringify(required, null, 2) + "\n");
}
