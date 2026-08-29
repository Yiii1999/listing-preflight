export type MockSeverity = "High" | "Medium" | "Low";

export type MockSuggestion = {
  id: string;
  severity: MockSeverity;
  text: string;
  ruleIndex: number;
};

export type MockFinding = {
  id: string;
  severity: MockSeverity;
  product: string;
  productId: string;
  observed: string;
  impact: string;
  action: string;
  source: "sample" | "reviewer";
};

export const SAMPLE_AUDIT_ID = "LP-2026-0829-001";

export const mockProducts = [
  { id: "01", name: "1990s Burberry Trench Coat", category: "Outerwear · 1990s", price: "¥48,000", findings: 3, status: "Needs attention" },
  { id: "02", name: "Chanel Classic Flap Medium", category: "Handbag · Pre-owned", price: "¥680,000", findings: 2, status: "Needs attention" },
  { id: "03", name: "Levi's 501 Made in USA", category: "Denim · Vintage", price: "¥24,000", findings: 1, status: "Minor issue" },
];

export const mockSuggestions: Record<string, MockSuggestion[]> = {
  "01": [
    { id: "cuff-wear", severity: "High", text: "Japanese copy mentions 袖口スレ, but the English description does not disclose cuff wear.", ruleIndex: 5 },
    { id: "size-reference", severity: "Medium", text: "The listing shows size 38, but no international size reference is provided.", ruleIndex: 4 },
    { id: "shoulder-width", severity: "Medium", text: "Chest and length measurements are present; shoulder width is missing.", ruleIndex: 3 },
  ],
  "02": [
    { id: "variant-image", severity: "High", text: "The selected black color variant does not match the first product image.", ruleIndex: 0 },
    { id: "condition-grade", severity: "Medium", text: "Condition grade B is shown without a definition or reference link.", ruleIndex: 2 },
  ],
  "03": [
    { id: "alt-text", severity: "Low", text: "Two product images are missing descriptive alt text.", ruleIndex: 7 },
  ],
};

let findings: MockFinding[] = [
  { id: "sample-h1", severity: "High", productId: "01", product: "1990s Burberry Trench Coat", observed: "English description omits cuff wear disclosed in Japanese.", impact: "An overseas buyer may consider the item not as described.", action: "Add “Visible wear at both cuffs” to the condition section and include a close-up image.", source: "sample" },
  { id: "sample-h2", severity: "High", productId: "02", product: "Chanel Classic Flap Medium", observed: "Selected black variant does not match the first product image.", impact: "The buyer may purchase while expecting a different color or finish.", action: "Assign the correct lead image to the black variant before the campaign starts.", source: "sample" },
  { id: "sample-m1", severity: "Medium", productId: "01", product: "1990s Burberry Trench Coat", observed: "Size 38 has no international size reference.", impact: "International buyers cannot quickly judge whether the item may fit.", action: "Add an approximate UK / US reference and state that measurements take priority.", source: "sample" },
  { id: "sample-m2", severity: "Medium", productId: "01", product: "1990s Burberry Trench Coat", observed: "Shoulder width is missing from the measurements.", impact: "A key fit measurement is unavailable for a structured outerwear item.", action: "Measure seam to seam across the back and add the result in centimeters and inches.", source: "sample" },
  { id: "sample-m3", severity: "Medium", productId: "02", product: "Chanel Classic Flap Medium", observed: "Condition grade has no definition link.", impact: "A “B” grade can mean different things across resale stores.", action: "Link the grade to a short condition guide and list the visible signs of wear.", source: "sample" },
  { id: "sample-l1", severity: "Low", productId: "03", product: "Levi's 501 Made in USA", observed: "Two product images have no alt text.", impact: "The images provide less context to screen-reader and search users.", action: "Add concise alt text describing the front view and paper patch detail.", source: "sample" },
];

export function auditPayload() {
  return {
    id: SAMPLE_AUDIT_ID,
    store: "Archive Atelier Tokyo",
    storeType: "Vintage & pre-owned fashion",
    market: "Japan → Global",
    productsChecked: mockProducts.length,
    findings: findings.length,
    severity: {
      high: findings.filter((finding) => finding.severity === "High").length,
      medium: findings.filter((finding) => finding.severity === "Medium").length,
      low: findings.filter((finding) => finding.severity === "Low").length,
    },
  };
}

export function getFindings(productId?: string) {
  return productId ? findings.filter((finding) => finding.productId === productId) : findings;
}

export function addFinding(input: { productId: string; suggestionId: string; severity: MockSeverity; observed: string }) {
  const product = mockProducts.find((item) => item.id === input.productId);
  if (!product) return null;
  const existing = findings.find((finding) => finding.productId === input.productId && finding.observed === input.observed);
  if (existing) return existing;
  const finding: MockFinding = {
    id: `reviewer-${Date.now()}`,
    severity: input.severity,
    productId: product.id,
    product: product.name,
    observed: input.observed,
    impact: "This issue can make an international buyer hesitate or feel the item was not as described.",
    action: "Review the public listing and add a clear, specific correction before publishing.",
    source: "reviewer",
  };
  findings = [...findings, finding];
  return finding;
}
