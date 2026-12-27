import { DurableObject } from "cloudflare:workers";

export class Contador extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    ctx.storage.sql.exec("CREATE TABLE IF NOT EXISTS visitas (id INTEGER PRIMARY KEY CHECK (id = 1), total INTEGER NOT NULL)");
    ctx.storage.sql.exec("INSERT OR IGNORE INTO visitas VALUES (1, 0)");
  }
  leer() {
    return this.ctx.storage.sql.exec("SELECT total FROM visitas WHERE id = 1").one().total;
  }
  sumar() {
    return this.ctx.storage.sql.exec("UPDATE visitas SET total = total + 1 WHERE id = 1 RETURNING total").one().total;
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname !== "/api/visitas") return env.ASSETS.fetch(request);
    if (!["GET", "POST"].includes(request.method)) return new Response(null, { status: 405, headers: { allow: "GET, POST" } });
    const contador = env.CONTADOR.get(env.CONTADOR.idFromName("total"));
    const propia = request.method === "POST" && request.headers.get("origin") === url.origin;
    const total = await (propia ? contador.sumar() : contador.leer());
    return Response.json({ total }, { headers: { "cache-control": "no-store" } });
  },
};
