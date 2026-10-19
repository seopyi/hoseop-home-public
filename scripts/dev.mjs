import { createServer } from "node:http";
import worker from "../worker/index.js";

const host = "127.0.0.1";
const port = Number(process.env.PORT || 4387);
const server = createServer(async (incoming, outgoing) => {
  try {
    // HTTPS is used only inside the request adapter to exercise the public handler
    // without redirecting the loopback-only development server to an unavailable TLS listener.
    const url = new URL(incoming.url, `https://${host}:${port}`);
    const request = new Request(url, { method: incoming.method });
    const response = await worker.fetch(request);
    outgoing.writeHead(response.status, Object.fromEntries(response.headers));
    outgoing.end(Buffer.from(await response.arrayBuffer()));
  } catch {
    outgoing.writeHead(500, { "Content-Type": "text/plain", "Cache-Control": "no-store" });
    outgoing.end("Development server error");
  }
});
server.listen(port, host, () => console.log(`Local: http://${host}:${port}`));
for (const signal of ["SIGINT", "SIGTERM"]) process.on(signal, () => server.close());
