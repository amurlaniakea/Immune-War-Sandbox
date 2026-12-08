// SPDX-FileCopyrightText: 2026 Pedro Sordo Martínez <amurlaniakea@gmail.com>
// SPDX-License-Identifier: AGPL-3.0-or-later
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
test("SPDX and author metadata present", () => {
  const html = fs.readFileSync("index.html", "utf8");
  const readme = fs.readFileSync("README.md", "utf8");
  assert.match(html, /SPDX-License-Identifier: AGPL-3.0-or-later/);
  assert.match(html, /Pedro Sordo Martínez/);
  assert.match(readme, /amurlaniakea@gmail\.com/);
});
test("Trilingual support, theme toggle, and GitHub link", () => {
  const html = fs.readFileSync("index.html", "utf8");
  assert.match(html, /data-theme/);
  assert.match(html, /https:\/\/github\.com\/amurlaniakea\/Immune-War-Sandbox/);
  assert.match(html, /ES|EN|FR/);
});

test("Live demo URL in README", () => {
  const readme = fs.readFileSync("README.md", "utf8");
  assert.match(readme, /https:\/\/amurlaniakea\.github\.io\/Immune-War-Sandbox\//);
});

test("Theme toggle script and MagoPredator SPAIN signature present", () => {
  const html = fs.readFileSync("index.html", "utf8");
  assert.match(html, /id="repo-theme-script"/);
  assert.match(html, /class="sig-mp">MagoPredator/);
  assert.match(html, /class="sig-sp">SPAIN/);
});

test("Clean screenshot asset exists and is referenced in README", () => {
  const readme = fs.readFileSync("README.md", "utf8");
  assert.ok(fs.existsSync("assets/immune-war-sandbox-preview.png"));
  assert.match(readme, /assets\/immune-war-sandbox-preview\.png/);
});

test("Mathematical formulas rendered cleanly with subscripts and styling", () => {
  const html = fs.readFileSync("index.html", "utf8");
  assert.match(html, /id="rule-formula-style"/);
  assert.match(html, /<sub>damage<\/sub>/);
  assert.match(html, /<sub><i>i<\/i><\/sub>/);
});
