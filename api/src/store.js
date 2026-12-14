const { TableClient, TableServiceClient } = require("@azure/data-tables");

const TABLE = "briefs";
const PARTITION = "brief";

function makeRowKey(now = new Date()) {
  const stamp = now.toISOString().replace(/[:.]/g, "");
  const suffix = Math.random().toString(36).slice(2, 10);
  return `${stamp}-${suffix}`;
}

async function ensureTable(connection) {
  const service = TableServiceClient.fromConnectionString(connection);
  try {
    await service.createTable(TABLE);
  } catch (err) {
    const status = err.statusCode || err.status;
    if (status !== 409) throw err;
  }
}

async function saveBrief(value) {
  const connection = process.env.BRIEFS_STORAGE_CONNECTION_STRING;
  if (!connection) {
    throw new Error("Storage is not configured.");
  }

  await ensureTable(connection);
  const client = TableClient.fromConnectionString(connection, TABLE);
  const createdAt = new Date().toISOString();
  await client.createEntity({
    partitionKey: PARTITION,
    rowKey: makeRowKey(),
    name: value.name,
    email: value.email,
    organisation: value.organisation,
    engagement: value.engagement,
    summary: value.summary,
    createdAt,
  });
}

module.exports = { saveBrief, makeRowKey, TABLE, PARTITION };
