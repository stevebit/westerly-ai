const ENGAGEMENTS = new Set([
  "Enterprise Agent Governance & Guardrails",
  "Fractional Head of AI & Agentic Transformation",
  "Energy, Utility & Industrial AI Systems",
  "Fixed-Price Agentic Workflow Sprints",
  "Board & Executive AI Immersion Briefings",
  "Other / Not sure yet",
]);

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const LIMITS = {
  name: 200,
  email: 320,
  organisation: 200,
  summary: 8000,
};

function clean(value) {
  return String(value ?? "").trim();
}

function fail(error) {
  return { ok: false, error };
}

function validateBrief(input) {
  const body = input && typeof input === "object" ? input : {};
  const name = clean(body.name);
  const email = clean(body.email);
  const organisation = clean(body.organisation);
  const engagement = clean(body.engagement);
  const summary = clean(body.summary);

  if (!name) return fail("Enter your name.");
  if (name.length > LIMITS.name) return fail("Name is too long.");
  if (!email || !EMAIL.test(email)) return fail("Enter a valid work email.");
  if (email.length > LIMITS.email) return fail("Email is too long.");
  if (organisation.length > LIMITS.organisation) return fail("Organisation is too long.");
  if (engagement && !ENGAGEMENTS.has(engagement)) {
    return fail("Choose an engagement from the list.");
  }
  if (!summary) return fail("Enter a brief summary.");
  if (summary.length > LIMITS.summary) return fail("Summary is too long.");

  return {
    ok: true,
    value: { name, email, organisation, engagement, summary },
  };
}

module.exports = { validateBrief, ENGAGEMENTS };
