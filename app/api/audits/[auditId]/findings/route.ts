import { addFinding, getFindings, SAMPLE_AUDIT_ID, type MockSeverity } from "@/app/lib/mock-backend";

export const dynamic = "force-dynamic";

async function auditIsValid(params: Promise<{ auditId: string }>) {
  const { auditId } = await params;
  return auditId === SAMPLE_AUDIT_ID || auditId === "sample";
}

export async function GET(request: Request, { params }: { params: Promise<{ auditId: string }> }) {
  if (!(await auditIsValid(params))) return Response.json({ error: "Audit not found" }, { status: 404 });
  const productId = new URL(request.url).searchParams.get("productId") ?? undefined;
  return Response.json({ findings: getFindings(productId) });
}

export async function POST(request: Request, { params }: { params: Promise<{ auditId: string }> }) {
  if (!(await auditIsValid(params))) return Response.json({ error: "Audit not found" }, { status: 404 });
  const body = await request.json().catch(() => null);
  if (!body?.productId || !body?.suggestionId || !body?.severity || !body?.observed) {
    return Response.json({ error: "productId, suggestionId, severity, and observed are required" }, { status: 400 });
  }
  const finding = addFinding({ productId: String(body.productId), suggestionId: String(body.suggestionId), severity: body.severity as MockSeverity, observed: String(body.observed) });
  if (!finding) return Response.json({ error: "Product not found" }, { status: 404 });
  return Response.json({ finding }, { status: 201 });
}
