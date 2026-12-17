// Worker under test: reads and writes the D1 table created by migrations/ (wrangler.jsonc binding DB).
export default {
  async fetch(request: Request, env: any): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname === "/api/notes" && request.method === "GET") {
      const r = await env.DB.prepare("SELECT id, body FROM notes ORDER BY id").all();
      return Response.json({ notes: r.results });
    }
    if (url.pathname === "/api/notes" && request.method === "POST") {
      const { body } = await request.json() as { body: string };
      await env.DB.prepare("INSERT INTO notes (body) VALUES (?)").bind(body).run();
      return Response.json({ ok: true });
    }
    return Response.json({ name: "fixture-d1" });
  },
};
