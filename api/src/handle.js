const { validateBrief } = require("./validate");

const SAVE_ERROR =
  "We could not save your brief. Please try again, or write to general@westerlyai.com.au.";

async function handleBrief(body, deps) {
  const store = deps.store;
  const logError = deps.logError || (() => {});

  if (body && String(body._gotcha || "").trim()) {
    return { status: 200, body: { ok: true } };
  }

  const parsed = validateBrief(body);
  if (!parsed.ok) {
    return { status: 400, body: { ok: false, error: parsed.error } };
  }

  try {
    await store(parsed.value);
  } catch {
    logError("Failed to save brief.");
    return { status: 500, body: { ok: false, error: SAVE_ERROR } };
  }

  return { status: 200, body: { ok: true } };
}

module.exports = { handleBrief, SAVE_ERROR };
