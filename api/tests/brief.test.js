const { test } = require("node:test");
const assert = require("node:assert/strict");
const { validateBrief } = require("../src/validate");
const { handleBrief, SAVE_ERROR } = require("../src/handle");

const valid = {
  name: "Ada Lovelace",
  email: "ada@analytical.test",
  organisation: "Analytical Engines",
  engagement: "Fixed-Price Agentic Workflow Sprints",
  summary: "We need a production workflow.",
};

test("accepts a complete brief", () => {
  const result = validateBrief(valid);
  assert.equal(result.ok, true);
  assert.deepEqual(result.value, valid);
});

test("accepts the five service lines and other", () => {
  for (const engagement of [
    "Enterprise Agent Governance & Guardrails",
    "Fractional Head of AI & Agentic Transformation",
    "Energy, Utility & Industrial AI Systems",
    "Fixed-Price Agentic Workflow Sprints",
    "Board & Executive AI Immersion Briefings",
    "Other / Not sure yet",
  ]) {
    const result = validateBrief({ ...valid, engagement });
    assert.equal(result.ok, true, engagement);
    assert.equal(result.value.engagement, engagement);
  }
});

test("rejects the previous offer names", () => {
  for (const engagement of [
    "Build",
    "Review",
    "Assistant",
    "2-Week Readiness Audit",
    "Independent technical opinion",
    "One workflow in production",
    "One workflow assistant",
    "Small-team Assistant",
  ]) {
    assert.equal(validateBrief({ ...valid, engagement }).ok, false, engagement);
  }
});

test("rejects an empty name, an invalid email, and an empty summary", () => {
  assert.equal(validateBrief({ ...valid, name: "  " }).ok, false);
  assert.equal(validateBrief({ ...valid, email: "not-an-email" }).ok, false);
  assert.equal(validateBrief({ ...valid, summary: "" }).ok, false);
});

test("rejects an engagement that is not on the form", () => {
  const result = validateBrief({ ...valid, engagement: "Something else" });
  assert.equal(result.ok, false);
});

test("allows a blank organisation and engagement", () => {
  const result = validateBrief({ ...valid, organisation: "", engagement: "" });
  assert.equal(result.ok, true);
  assert.equal(result.value.organisation, "");
  assert.equal(result.value.engagement, "");
});

test("honeypot returns success and stores nothing", async () => {
  let stored = false;
  const result = await handleBrief(
    { ...valid, _gotcha: "bot" },
    {
      store: async () => {
        stored = true;
      },
    },
  );
  assert.equal(result.status, 200);
  assert.equal(result.body.ok, true);
  assert.equal(stored, false);
});

test("save failure is a plain error and does not claim the brief was sent", async () => {
  const result = await handleBrief(valid, {
    store: async () => {
      throw new Error("table down");
    },
  });
  assert.equal(result.status, 500);
  assert.equal(result.body.ok, false);
  assert.equal(result.body.error, SAVE_ERROR);
  assert.equal(JSON.stringify(result).includes("sent"), false);
});
