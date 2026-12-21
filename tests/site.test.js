import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");

test("owner-corrected menu catalog is complete and consistent", () => {
  const catalog = JSON.parse(read("data/menu-catalog.json"));
  assert.equal(catalog.product_count, 123);
  assert.equal(catalog.products.length, 123);
  assert.equal(catalog.price_option_count, 215);

  const priceOptions = catalog.products.reduce((sum, product) =>
    sum + (product.variants?.length || (product.price_cents ? 1 : 0)), 0);
  assert.equal(priceOptions, 215);

  for (const product of catalog.products) {
    assert.ok(product.id);
    assert.ok(product.name);
    assert.ok(product.category);
    assert.ok(product.available);
  }
});

test("homepage contains required business and SEO information", () => {
  const html = read("index.html");
  assert.match(html, /Ηρώων Πολυτεχνείου 17/);
  assert.match(html, /210 672 8888/);
  assert.match(html, /09:00/);
  assert.match(html, /17:00/);
  assert.match(html, /https:\/\/www\.miacafebistrot\.gr\//);
  assert.match(html, /application\/ld\+json/);
  assert.match(html, /CafeOrCoffeeShop/);
  assert.match(html, /hreflang/);
  assert.match(html, /mailto:miacafe@outlook\.com\.gr/);
});

test("homepage has no unsupported first-release features", () => {
  const html = `${read("index.html")}\n${read("app.js")}`.toLowerCase();
  for (const forbidden of ["mia love club", "mia orders", "payment", "checkout", "subscription", "delivery"]) {
    assert.ok(!html.includes(forbidden), `unexpected first-release feature: ${forbidden}`);
  }
});

test("required local assets and metadata files exist", () => {
  for (const file of [
    "styles.css", "app.js", "assets/icon.svg", "manifest.webmanifest",
    "robots.txt", "sitemap.xml", "404.html"
  ]) {
    assert.ok(fs.existsSync(path.join(root, file)), `${file} is missing`);
  }
  assert.match(read("robots.txt"), /Sitemap:/);
  assert.match(read("sitemap.xml"), /miacafebistrot\.gr/);
});
