const { test } = require("node:test");
const assert = require("node:assert/strict");
const { spawn } = require("node:child_process");

test("ContainerPulse server works correctly", async (t) => {
  const port = 3101;

  const server = spawn(process.execPath, ["server.js"], {
    env: {
      ...process.env,
      PORT: String(port),
      APP_NAME: "TestContainerPulse",
      APP_ENV: "Test"
    },
    stdio: "ignore"
  });

  t.after(() => {
    server.kill();
  });

  const baseUrl = `http://127.0.0.1:${port}`;
  let ready = false;

  for (let i = 0; i < 50; i++) {
    try {
      const response = await fetch(`${baseUrl}/health`);
      if (response.ok) {
        ready = true;
        break;
      }
    } catch {
      await new Promise(resolve => setTimeout(resolve, 100));
    }
  }

  assert.equal(ready, true, "Server should start successfully");

  const health = await fetch(`${baseUrl}/health`);
  const data = await health.json();

  assert.equal(health.status, 200);
  assert.equal(data.status, "unhealthy");
  assert.equal(data.app, "TestContainerPulse");
  assert.equal(data.environment, "Test");

  const dashboard = await fetch(`${baseUrl}/`);
  const html = await dashboard.text();

  assert.equal(dashboard.status, 200);
  assert.match(html, /ContainerPulse/);

  const missing = await fetch(`${baseUrl}/unknown`);
  assert.equal(missing.status, 404);
});
