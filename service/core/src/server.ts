import { serve } from "bun";
import { db } from "./db";

serve({
  port: 3456,
  fetch(req) {
    const url = new URL(req.url);

    if (url.pathname === "/photos") {
      const rows = db.query("SELECT * FROM photo").all();
      return Response.json(rows);
    }

    return new Response("Not found", { status: 404 });
  },
});
