import { NextResponse } from "next/server";
import { execSync } from "node:child_process";

// Endpoint TEMPORAL y protegido para crear las tablas en la base de datos
// (prisma db push) desde el propio servidor desplegado, con salida visible.
// Se elimina en cuanto la base de datos queda inicializada.
export const dynamic = "force-dynamic";

const SETUP_KEY = "buzzloop-setup-9f3a2c";

export async function GET(request: Request) {
  const url = new URL(request.url);
  if (url.searchParams.get("key") !== SETUP_KEY) {
    return NextResponse.json({ error: "no autorizado" }, { status: 401 });
  }

  try {
    const out = execSync(
      "node ./node_modules/prisma/build/index.js db push --skip-generate --accept-data-loss",
      { encoding: "utf8", stdio: "pipe" }
    );
    return NextResponse.json({ ok: true, output: out });
  } catch (e: any) {
    return NextResponse.json(
      {
        ok: false,
        message: e?.message ?? "error",
        stdout: e?.stdout?.toString?.() ?? null,
        stderr: e?.stderr?.toString?.() ?? null,
      },
      { status: 500 }
    );
  }
}
