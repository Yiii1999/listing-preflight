import { auditPayload, getFindings, SAMPLE_AUDIT_ID } from "@/app/lib/mock-backend";

export const dynamic = "force-dynamic";

export async function GET(_request: Request, { params }: { params: Promise<{ auditId: string }> }) {
  const { auditId } = await params;
  if (auditId !== SAMPLE_AUDIT_ID && auditId !== "sample") return Response.json({ error: "Audit not found" }, { status: 404 });
  return Response.json({ audit: auditPayload(), findings: getFindings(), generatedAt: new Date().toISOString() });
}
