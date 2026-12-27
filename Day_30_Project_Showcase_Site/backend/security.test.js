import assert from "node:assert/strict";
import test from "node:test";
import { pickProjectFields } from "./security.js";

test("only permits declared project fields", () => {
  const payload = JSON.parse('{"title":"Safe","__proto__":{"polluted":true},"owner":"attacker"}');
  assert.deepEqual(pickProjectFields(payload), { title: "Safe" });
  assert.equal({}.polluted, undefined);
});

test("rejects non-object update payloads", () => {
  assert.deepEqual(pickProjectFields(null), {});
  assert.deepEqual(pickProjectFields([]), {});
});
