const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");
const css = fs.readFileSync(path.join(__dirname, "..", "spa.css"), "utf8");

test("the public homepage presents Jared Spa and links to its Facebook page", () => {
  assert.match(html, /<html lang="fr">/);
  assert.match(html, /<title>Jared Spa/);
  assert.match(html, /Le refuge pour une/);
  assert.match(html, /href="https:\/\/www\.facebook\.com\/jaresdspa225"/);
  assert.match(html, /href="https:\/\/m\.me\/jaresdspa225"/);
});

test("the public homepage labels unverified practical details and supports mobile layouts", () => {
  assert.match(html, /prestations, tarifs, adresse et horaires n’ont pas pu être confirmés/);
  assert.match(css, /@media \(max-width: 800px\)[\s\S]*?\.spa-hero/);
  assert.match(html, /<details class="spa-mobile-menu">/);
});
