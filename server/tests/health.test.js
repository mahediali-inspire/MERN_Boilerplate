// Smoke test: validate() rejects bad input. Run: npm test
import test from "node:test";
import assert from "node:assert/strict";
import { z } from "zod";

import { validate } from "../src/middleware/validate.js";

test("validate rejects invalid body with 400", () => {
  const middleware = validate(z.object({ name: z.string().min(2) }));
  let status;
  const res = { status: (code) => ((status = code), { json: () => {} }) };

  middleware({ body: { name: "a" } }, res, () => assert.fail("should not continue"));

  assert.equal(status, 400);
});

test("validate passes valid body and stores req.validated", () => {
  const middleware = validate(z.object({ name: z.string().min(2) }));
  const req = { body: { name: "ok" } };
  let called = false;

  middleware(req, {}, () => (called = true));

  assert.ok(called);
  assert.deepEqual(req.validated.body, { name: "ok" });
});
