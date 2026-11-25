import { createServer } from "node:http";
import { Readable } from "node:stream";
import { pipeline } from "node:stream/promises";

export function createHttpServer(handler, { origin = "https://zjz.one", service = "Logo Atlas Gateway" } = {}) {
  return createServer({ requestTimeout: 120_000, headersTimeout: 30_000 }, async (incoming, outgoing) => {
    const abort = new AbortController();
    outgoing.on("close", () => { if (!outgoing.writableFinished) abort.abort(); });
    incoming.on("aborted", () => abort.abort());
    try {
      if (!incoming.url.startsWith("/") || incoming.url.startsWith("//")) {
        outgoing.writeHead(400).end();
        return;
      }
      const body = ["GET", "HEAD"].includes(incoming.method) ? undefined
        : Readable.toWeb(incoming, { strategy: { highWaterMark: 65_536, size: chunk => chunk.length } });
      const request = new Request(new URL(incoming.url, origin), {
        method: incoming.method, headers: incoming.headers, body,
        ...(body ? { duplex: "half" } : {}), signal: abort.signal,
      });
      const response = await handler(request);
      if (abort.signal.aborted) {
        await response.body?.cancel();
        return;
      }
      outgoing.writeHead(response.status, Object.fromEntries(response.headers));
      if (!response.body || incoming.method === "HEAD") {
        await response.body?.cancel();
        outgoing.end();
      } else {
        await pipeline(Readable.fromWeb(response.body), outgoing, { signal: abort.signal });
      }
    } catch (error) {
      if (abort.signal.aborted) return;
      console.error(JSON.stringify({ service, event: "request_failed", code: error.code || error.name }));
      if (!outgoing.headersSent) {
        outgoing.writeHead(500, { "content-type": "application/json", "cache-control": "no-store" })
          .end('{"error":{"code":"gateway_request_failed"}}');
      } else outgoing.destroy();
    }
  });
}
