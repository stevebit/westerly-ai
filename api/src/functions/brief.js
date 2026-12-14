const { app } = require("@azure/functions");
const { handleBrief } = require("../handle");
const { saveBrief } = require("../store");

app.http("brief", {
  methods: ["POST", "OPTIONS"],
  authLevel: "anonymous",
  handler: async (request, context) => {
    if (request.method === "OPTIONS") {
      return { status: 204 };
    }

    let body;
    try {
      body = await request.json();
    } catch {
      return {
        status: 400,
        jsonBody: { ok: false, error: "Send the brief as JSON." },
      };
    }

    const result = await handleBrief(body, {
      store: saveBrief,
      logError: (message) => context.error(message),
    });

    return {
      status: result.status,
      jsonBody: result.body,
    };
  },
});
