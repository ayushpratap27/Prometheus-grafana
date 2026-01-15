const express = require("express");
const client = require("prom-client");

const app = express();
const PORT = 3000;

client.collectDefaultMetrics();

const requestCounter = new client.Counter({
  name: "myapp_requests_total",
  help: "Total number of requests",
});

const apiCounter = new client.Counter({
  name: "myapp_api_hits_total",
  help: "Total number of hits to /api/data",
});

app.get("/api/data", (req, res) => {
  requestCounter.inc();
  apiCounter.inc();

  res.json({
    message: "Hello from Node.js API",
    data: {
      name: "Ayush",
      role: "Developer",
      value: 12345,
    },
  });
});

app.get("/metrics", async (req, res) => {
  res.set("Content-Type", client.register.contentType);
  res.end(await client.register.metrics());
});

app.get("/", (req, res) => {
  requestCounter.inc();
  res.send("Node.js App Running ✅  | Visit /api/data and /metrics");
});

app.listen(PORT, () => {
  console.log(`✅ App running on http://localhost:${PORT}`);
});