import assert from "node:assert/strict";
import test from "node:test";
import worker from "../worker/index.js";

const origin = "https://hoseop.dev";
const read = (path, options) => worker.fetch(new Request(origin + path, options));

function checkPolicy(response) {
  const policy = response.headers.get("Content-Security-Policy");
  for (const directive of ["default-src 'none'", "script-src 'self'", "connect-src 'none'", "form-action 'none'", "frame-ancestors 'none'"]) assert.ok(policy.includes(directive));
  assert.ok(!policy.includes("unsafe-inline") && !policy.includes("unsafe-eval"));
  assert.equal(response.headers.get("X-Frame-Options"), "DENY");
  assert.equal(response.headers.get("X-Content-Type-Options"), "nosniff");
  assert.equal(response.headers.get("Referrer-Policy"), "no-referrer");
  assert.equal(response.headers.get("Strict-Transport-Security"), "max-age=31536000");
  assert.equal(response.headers.get("Permissions-Policy"), "camera=(), microphone=(), geolocation=(), payment=()");
}

test("public assets retain their content and correct MIME types with security headers", async () => {
  for (const [path, type, content] of [["/", "text/html", "Flow Study"], ["/app.js", "text/javascript", "updateClock"], ["/styles.css", "text/css", ".hero"], ["/favicon.svg", "image/svg+xml", "<svg"], ["/robots.txt", "text/plain", "User-agent:"]]) {
    const response = read(path);
    assert.equal(response.status, 200);
    assert.ok(response.headers.get("Content-Type").startsWith(type));
    checkPolicy(response);
    assert.ok((await response.text()).includes(content));
  }
});

test("unknown and sensitive paths cannot expose files or fall back to the homepage", async () => {
  for (const path of ["/.env", "/.git/config", "/.openai/hosting.json", "/worker/index.js", "/_headers", "/missing", "/%2eenv", "/favicon.svg/../../.env"]) {
    const response = read(path);
    assert.equal(response.status, 404, path);
    assert.equal(response.headers.get("Cache-Control"), "no-store");
    checkPolicy(response);
    const body = await response.text();
    assert.ok(body.includes("페이지를 찾을 수 없어요"));
    assert.ok(!body.includes("Flow Study") && !body.includes("project_id"));
  }
});

test("requests that could modify data are rejected without processing a request body", async () => {
  for (const method of ["POST", "PUT", "PATCH", "DELETE", "OPTIONS"]) {
    const response = read("/", { method });
    assert.equal(response.status, 405);
    assert.equal(response.headers.get("Allow"), "GET, HEAD");
    checkPolicy(response);
  }
});

test("HEAD requests keep status and policy while omitting the body", async () => {
  for (const path of ["/", "/app.js", "/.env"]) {
    const response = read(path, { method: "HEAD" });
    assert.equal(response.status, path === "/.env" ? 404 : 200);
    checkPolicy(response);
    assert.equal(await response.text(), "");
  }
});

test("HTTP redirects to HTTPS without reflecting content into a document", () => {
  const response = worker.fetch(new Request("http://hoseop.dev/?next=%3Cscript%3E"));
  assert.equal(response.status, 308);
  assert.equal(response.headers.get("Location"), "https://hoseop.dev/?next=%3Cscript%3E");
  checkPolicy(response);
});

test("query parameters are not interpreted as HTML or proxied to other hosts", async () => {
  const root = await read("/").text();
  assert.equal(await read("/?html=%3Cscript%3Ealert(1)%3C/script%3E&url=https://example.com").text(), root);
});
