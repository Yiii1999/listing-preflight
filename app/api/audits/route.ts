import { auditPayload, SAMPLE_AUDIT_ID } from "@/app/lib/mock-backend";

export const dynamic = "force-dynamic";

export async function GET() {
  return Response.json({ audit: auditPayload(), auditId: SAMPLE_AUDIT_ID });
}
