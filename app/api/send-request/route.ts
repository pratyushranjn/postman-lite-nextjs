import { NextRequest, NextResponse } from "next/server";
import axios from "axios";
import { getOrm } from "@/lib/orm";
import { RequestHistory } from "@/entities/RequestHistory";

export async function POST(req: NextRequest) {
  const { method, url, body } = await req.json();

  if (!method || !url) {
    return NextResponse.json(
      { error: "method and url are required" },
      { status: 400 },
    );
  }

  try {
    const response = await axios({ method, url, data: body });
    console.log(response);

    if (process.env.VERCEL !== "1") {
      const orm = await getOrm();
      const em = orm.em.fork(); // request-scoped EntityManager
      const history = em.create(RequestHistory, {
        method,
        url,
        body: JSON.stringify(body ?? null),
        response: JSON.stringify(response.data),
        createdAt: new Date(),
      });

      em.persist(history);
      await em.flush();
    }

    return NextResponse.json(response.data);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Request failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
