const fs = require("node:fs");
const test = require("node:test");
const assert = require("node:assert/strict");
test("HTML principal existe", () => assert.ok(fs.existsSync("index.html")));
test("Manifesto PWA existe", () => assert.ok(fs.existsSync("manifest.json")));
test("Service Worker existe", () => assert.ok(fs.existsSync("sw.js")));
test("Versão do aplicativo está correta", () => assert.match(fs.readFileSync("app.js","utf8"), /APP_VERSION = "1\.0\.0"/));
