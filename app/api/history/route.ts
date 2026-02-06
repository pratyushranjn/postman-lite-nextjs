import { NextResponse, NextRequest } from "next/server";
import { getOrm } from "@/lib/orm";
import { RequestHistory } from "@/entities/RequestHistory";

export async function GET(req: NextRequest) {
  if (process.env.VERCEL === "1") {
    return NextResponse.json({
      ok: true,
      history: [],
      total: 0,
      page: 1,
      totalPages: 1,
    });
  }

  const orm = await getOrm();
  const em = orm.em.fork(); // request-scoped EntityManager

  const searchParams = new URL(req.url).searchParams;
  const page = Number(searchParams.get("page") ?? "1") || 1;
  const limit = 5;

  const [history, total] = await Promise.all([
    em.find(RequestHistory, {}, { limit, offset: (page - 1) * limit }),
    em.count(RequestHistory, {}),
  ]);

  return NextResponse.json({
    ok: true,
    history,
    total,
    page,
    totalPages: Math.ceil(total / limit),
  });
}