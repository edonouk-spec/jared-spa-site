const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
const css = fs.readFileSync(path.join(__dirname, "..", "spa.css"), "utf8");
const logo = path.join(__dirname, "..", "assets", "jared-spa-logo.png");

test("the public homepage uses the supplied logo and links to Jared Spa", () => {
  assert.match(html, /<html lang="fr">/);
  assert.match(html, /<title>Jared Spa/);
  assert.match(html, /href="spa\.css\?v=9194908"/);
  assert.match(html, /Le refuge pour une/);
  assert.match(html, /src="assets\/jared-spa-logo\.png" alt="Jared Spa"/);
  assert.equal(fs.existsSync(logo), true);
  assert.match(html, /href="https:\/\/www\.facebook\.com\/jaresdspa225"/);
  assert.match(html, /href="https:\/\/wa\.me\/2250173027272"/);
  assert.match(html, /WhatsApp · 0173027272/);
});

test("the page follows the logo palette and labels unverified details", () => {
  assert.match(html, /prestations, tarifs, adresse et horaires n’ont pas pu être confirmés/);
  assert.match(css, /--spa-olive:\s*#e40063/);
  assert.match(css, /--display:\s*"Manrope", "Segoe UI", Arial, sans-serif/);
  assert.match(css, /@media \(max-width: 800px\)[\s\S]*?\.spa-hero/);
  assert.match(html, /<details class="spa-mobile-menu">/);
});
