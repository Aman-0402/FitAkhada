import assert from "node:assert/strict";
import { test } from "node:test";
import { fee, joinMessage, trialMessage } from "../src/logic.js";

const plans = [{ id: "m1", name: "1 month", months: 1, price: 1200 }, { id: "m3", name: "3 months", months: 3, price: 3000 }];

test("fee with and without a trainer", () => {
  assert.deepEqual(fee(plans, "m3", 1500, false), { plan: plans[1], total: 3000, perMonth: 1000, saving: 600 });
  assert.equal(fee(plans, "m3", 1500, true).total, 7500);
  assert.equal(fee(plans, "none", 1500, false).plan.id, "m1");
});

test("messages", () => {
  assert.equal(joinMessage("FitAkhada", fee(plans, "m1", 1500, false), false), "I want to join FitAkhada\nPlan: 1 month\nPersonal trainer: No\nTotal: Rs 1200");
  assert.equal(trialMessage("FitAkhada", { name: " Ravi ", goal: "Strength", batch: "Evening" }), "Free trial request for FitAkhada\nName: Ravi\nGoal: Strength\nBatch: Evening");
});
