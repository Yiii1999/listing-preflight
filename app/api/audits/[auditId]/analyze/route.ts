import { mockSuggestions, mockProducts, SAMPLE_AUDIT_ID } from "@/app/lib/mock-backend";

export const dynamic = "force-dynamic";

export async function POST(request: Request, { params }: { params: Promise<{ auditId: string }> }) {
  const { auditId } = await params;
  if (auditId !== SAMPLE_AUDIT_ID && auditId !== "sample") return Response.json({ error: "Audit not found" }, { status: 404 });
  const body = await request.json().catch(() => null);
  const productId = String(body?.productId ?? "01");
  if (!mockProducts.some((product) => product.id === productId)) return Response.json({ error: "Product not found" }, { status: 404 });
  return Response.json({ productId, suggestions: mockSuggestions[productId] ?? [], source: "local-mock-ai" });
}
