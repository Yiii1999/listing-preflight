"use client";

import { useEffect, useState } from "react";

type Screen = "overview" | "review" | "report";
type CheckState = "pass" | "issue" | "na";
type SuggestionState = "confirmed" | "dismissed";
type Severity = "High" | "Medium" | "Low";

type Product = {
  name: string;
  shortName: string;
  category: string;
  price: string;
  findings: number;
  status: string;
  code: string;
  imageLabel: string;
  imageSrc: string;
};

type Suggestion = {
  id: string;
  severity: Severity;
  text: string;
  ruleIndex: number;
};

const products: Product[] = [
  { name: "1990s Burberry Trench Coat", shortName: "Burberry Trench", category: "Outerwear · 1990s", price: "¥48,000", findings: 3, status: "Needs attention", code: "01", imageLabel: "Vintage beige trench coat", imageSrc: "/products/burberry-trench.png" },
  { name: "Chanel Classic Flap Medium", shortName: "Chanel Classic Flap", category: "Handbag · Pre-owned", price: "¥680,000", findings: 2, status: "Needs attention", code: "02", imageLabel: "Black quilted shoulder bag", imageSrc: "/products/chanel-flap.png" },
  { name: "Levi's 501 Made in USA", shortName: "Levi's 501", category: "Denim · Vintage", price: "¥24,000", findings: 1, status: "Minor issue", code: "03", imageLabel: "Faded indigo denim jeans", imageSrc: "/products/levis-501.png" },
];

const checks = [
  "Product images match the selected variant",
  "Visible flaws are shown in close-up photos",
  "Condition grade has a clear definition",
  "Measurements include shoulder, chest and length",
  "JP size includes an international size reference",
  "English copy includes every flaw disclosed in Japanese",
  "Price and compare-at price are logically valid",
  "Product title and image alt text are complete",
];

const suggestionsByProduct: Suggestion[][] = [
  [
    { id: "cuff-wear", severity: "High", text: "Japanese copy mentions 袖口スレ, but the English description does not disclose cuff wear.", ruleIndex: 5 },
    { id: "size-reference", severity: "Medium", text: "The listing shows size 38, but no international size reference is provided.", ruleIndex: 4 },
    { id: "shoulder-width", severity: "Medium", text: "Chest and length measurements are present; shoulder width is missing.", ruleIndex: 3 },
  ],
  [
    { id: "variant-image", severity: "High", text: "The selected black color variant does not match the first product image.", ruleIndex: 0 },
    { id: "condition-grade", severity: "Medium", text: "Condition grade B is shown without a definition or reference link.", ruleIndex: 2 },
  ],
  [
    { id: "alt-text", severity: "Low", text: "Two product images are missing descriptive alt text.", ruleIndex: 7 },
  ],
];

const reportFindings: Array<{ severity: Severity; product: string; observed: string; impact: string; action: string }> = [
  { severity: "High", product: "1990s Burberry Trench Coat", observed: "English description omits cuff wear disclosed in Japanese.", impact: "An overseas buyer may consider the item not as described.", action: "Add “Visible wear at both cuffs” to the condition section and include a close-up image." },
  { severity: "High", product: "Chanel Classic Flap Medium", observed: "Selected black variant does not match the first product image.", impact: "The buyer may purchase while expecting a different color or finish.", action: "Assign the correct lead image to the black variant before the campaign starts." },
  { severity: "Medium", product: "1990s Burberry Trench Coat", observed: "Size 38 has no international size reference.", impact: "International buyers cannot quickly judge whether the item may fit.", action: "Add an approximate UK / US reference and state that measurements take priority." },
  { severity: "Medium", product: "1990s Burberry Trench Coat", observed: "Shoulder width is missing from the measurements.", impact: "A key fit measurement is unavailable for a structured outerwear item.", action: "Measure seam to seam across the back and add the result in centimeters and inches." },
  { severity: "Medium", product: "Chanel Classic Flap Medium", observed: "Condition grade has no definition link.", impact: "A “B” grade can mean different things across resale stores.", action: "Link the grade to a short condition guide and list the visible signs of wear." },
  { severity: "Low", product: "Levi's 501 Made in USA", observed: "Two product images have no alt text.", impact: "The images provide less context to screen-reader and search users.", action: "Add concise alt text describing the front view and paper patch detail." },
];

function SeverityTag({ level }: { level: Severity }) {
  return <span className={`severity-tag severity-${level.toLowerCase()}`}>{level}</span>;
}

function Header({ screen, onNavigate }: { screen: Screen; onNavigate: (screen: Screen) => void }) {
  const steps: Array<{ id: Screen; number: string; label: string }> = [
    { id: "overview", number: "01", label: "Audit" },
    { id: "review", number: "02", label: "Review" },
    { id: "report", number: "03", label: "Report" },
  ];

  return (
    <header className="app-header">
      <button className="brand" type="button" onClick={() => onNavigate("overview")} aria-label="Listing Preflight overview">
        <span className="brand-mark" aria-hidden="true">LP</span>
        <span><strong>LISTING PREFLIGHT</strong><small>Read-only storefront quality audit</small></span>
      </button>
      <nav className="step-nav" aria-label="Audit progress">
        {steps.map((step, index) => (
          <div className="step-nav-item" key={step.id}>
            {index > 0 && <span className="step-rule" aria-hidden="true" />}
            <button type="button" className={screen === step.id ? "step-button is-current" : "step-button"} onClick={() => onNavigate(step.id)} aria-current={screen === step.id ? "step" : undefined}>
              <span>{step.number}</span>{step.label}
            </button>
          </div>
        ))}
      </nav>
      <div className="header-assurance"><span className="sample-badge">SAMPLE AUDIT</span><span className="read-only-seal"><i aria-hidden="true" /> READ-ONLY</span></div>
    </header>
  );
}

function Overview({ onStart }: { onStart: () => void }) {
  return (
    <main className="page-shell overview-page">
      <section className="overview-hero">
        <div>
          <p className="eyebrow"><span>PRE-CAMPAIGN CHECK</span> AUDIT NO. LP-2026-0829-001</p>
          <h1>Ready your listings<br />for a global audience.</h1>
        </div>
        <div className="hero-note">
          <span className="note-index">01</span>
          <p>Review the issues most likely to cause hesitation, returns, or “not as described” complaints.</p>
          <span className="quiet-assurance">No login · No store access · No changes</span>
        </div>
      </section>

      <section className="audit-sheet" aria-labelledby="audit-title">
        <div className="audit-sheet-topline">
          <div>
            <p className="section-kicker">STORE QUALITY AUDIT</p>
            <h2 id="audit-title">Archive Atelier Tokyo</h2>
            <p className="store-meta">Vintage &amp; pre-owned fashion <span /> Japan → Global</p>
          </div>
          <div className="inspection-stamp" aria-label="Read-only, no store access"><span>READ-ONLY</span><small>NO STORE ACCESS</small></div>
        </div>
        <div className="audit-metrics" aria-label="Audit summary">
          <div className="metric primary-metric"><span className="metric-label">PRODUCTS CHECKED</span><strong>03</strong><small>Public listings</small></div>
          <div className="metric primary-metric"><span className="metric-label">TOTAL FINDINGS</span><strong>06</strong><small>Action recommended</small></div>
          <div className="metric severity-metric">
            <span className="metric-label">SEVERITY</span>
            <div className="severity-summary"><span><i className="dot dot-high" /> <b>2</b> High</span><span><i className="dot dot-medium" /> <b>3</b> Medium</span><span><i className="dot dot-low" /> <b>1</b> Low</span></div>
          </div>
          <div className="metric focus-metric"><span className="metric-label">FIRST PRIORITY</span><p>Condition details<br />in English copy</p></div>
        </div>
        <div className="product-table" role="table" aria-label="Products in this audit">
          <div className="product-row product-row-head" role="row"><span role="columnheader">NO.</span><span role="columnheader">PRODUCT</span><span role="columnheader">FINDINGS</span><span role="columnheader">STATUS</span><span aria-hidden="true" /></div>
          {products.map((product, index) => (
            <button className="product-row" role="row" type="button" key={product.name} onClick={onStart}>
              <span className="product-number" role="cell">{product.code}</span>
              <span className="product-title-cell" role="cell"><span className="product-thumb" aria-hidden="true"><img src={product.imageSrc} alt="" /></span><b>{product.name}</b><small>{product.category}</small></span>
              <span className="finding-count" role="cell"><b>0{product.findings}</b> {product.findings === 1 ? "finding" : "findings"}</span>
              <span className="status-cell" role="cell"><i className={index === 2 ? "status-dot minor" : "status-dot"} /> {product.status}</span>
              <span className="row-arrow" role="cell" aria-hidden="true">↗</span>
            </button>
          ))}
        </div>
        <div className="audit-sheet-footer">
          <p><span>REVIEW NOTE</span> Start with High severity findings before your next global campaign.</p>
          <button className="primary-button" type="button" onClick={onStart}>Review first product <span aria-hidden="true">→</span></button>
        </div>
      </section>
    </main>
  );
}

function ProductArtwork({ productIndex, label, imageSrc }: { productIndex: number; label: string; imageSrc: string }) {
  return (
    <div className={`product-artwork artwork-${productIndex}`} role="img" aria-label={label}>
      <span className="image-reference">REF. IMG {productIndex + 1}/08</span>
      <img className="product-image-large" src={imageSrc} alt="" />
    </div>
  );
}

function Review({ onBack, onReport }: { onBack: () => void; onReport: () => void }) {
  const [selectedProduct, setSelectedProduct] = useState(0);
  const [checkStates, setCheckStates] = useState<Record<number, Record<number, CheckState>>>({});
  const [analysisVisible, setAnalysisVisible] = useState<Record<number, boolean>>({});
  const [suggestionStates, setSuggestionStates] = useState<Record<string, SuggestionState>>({});
  const [remoteSuggestions, setRemoteSuggestions] = useState<Record<number, Suggestion[]>>({});
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [apiError, setApiError] = useState("");
  const product = products[selectedProduct];
  const suggestions = remoteSuggestions[selectedProduct] ?? suggestionsByProduct[selectedProduct];
  const currentChecks = checkStates[selectedProduct] ?? {};
  const reviewedSuggestions = suggestions.filter((suggestion) => suggestionStates[suggestion.id]).length;
  const completedChecks = Object.keys(currentChecks).length;

  function setCheck(index: number, state: CheckState) {
    setCheckStates((current) => ({ ...current, [selectedProduct]: { ...(current[selectedProduct] ?? {}), [index]: state } }));
  }

  async function setSuggestion(suggestion: Suggestion, state: SuggestionState) {
    setSuggestionStates((current) => ({ ...current, [suggestion.id]: state }));
    if (state === "confirmed") setCheck(suggestion.ruleIndex, "issue");
    if (state === "confirmed") {
      try {
        const response = await fetch("/api/audits/sample/findings", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ productId: product.code, suggestionId: suggestion.id, severity: suggestion.severity, observed: suggestion.text }),
        });
        if (!response.ok) throw new Error("Finding could not be saved");
        setApiError("");
      } catch {
        setApiError("Local API unavailable — this confirmation is kept in the current demo.");
      }
    }
  }

  async function analyzeListing() {
    setIsAnalyzing(true);
    setApiError("");
    try {
      const response = await fetch("/api/audits/sample/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId: product.code }),
      });
      if (!response.ok) throw new Error("Analysis failed");
      const payload = await response.json();
      setRemoteSuggestions((current) => ({ ...current, [selectedProduct]: payload.suggestions }));
      setAnalysisVisible((current) => ({ ...current, [selectedProduct]: true }));
    } catch {
      setApiError("Local API unavailable — showing the bundled sample suggestions.");
      setAnalysisVisible((current) => ({ ...current, [selectedProduct]: true }));
    } finally {
      setIsAnalyzing(false);
    }
  }

  return (
    <main className="review-page">
      <div className="review-heading page-shell">
        <div><button className="text-button" type="button" onClick={onBack}>← Audit overview</button><p className="eyebrow"><span>PRODUCT REVIEW</span> ITEM {product.code} OF 03</p><h1>Review workspace</h1></div>
        <div className="review-progress"><div className="progress-copy"><span>REVIEW PROGRESS</span><b>{completedChecks}/8 checks</b></div><div className="progress-track"><span style={{ width: `${(completedChecks / 8) * 100}%` }} /></div></div>
      </div>

      <div className="review-grid page-shell">
        <aside className="product-rail" aria-label="Products in audit">
          <p className="rail-label">PRODUCTS IN AUDIT</p>
          {products.map((item, index) => (
            <button type="button" className={selectedProduct === index ? "rail-product is-active" : "rail-product"} key={item.name} onClick={() => setSelectedProduct(index)} aria-pressed={selectedProduct === index}>
              <span className="rail-number">{item.code}</span><span><b>{item.shortName}</b><small>{item.findings} {item.findings === 1 ? "finding" : "findings"}</small></span><i aria-hidden="true">→</i>
            </button>
          ))}
          <div className="rail-assurance"><span className="tiny-seal">RO</span><p><b>Storefront view only</b><br />We never access or change store data.</p></div>
        </aside>

        <section className="review-main" aria-labelledby="product-title">
          <div className="product-summary">
            <ProductArtwork productIndex={selectedProduct} label={product.imageLabel} imageSrc={product.imageSrc} />
            <div className="product-detail">
              <p className="section-kicker">SELECTED PRODUCT</p><h2 id="product-title">{product.name}</h2><p>{product.category}</p>
              <dl><div><dt>PRICE</dt><dd>{product.price}</dd></div><div><dt>MARKET</dt><dd>Global / English listing</dd></div></dl>
              <button type="button" className="public-link">View public product page <span aria-hidden="true">↗</span></button>
            </div>
          </div>
          <div className="checklist-heading"><div><p className="section-kicker">MANUAL INSPECTION</p><h3>Listing quality checks</h3></div><p>Review what a buyer can see on the public product page.</p></div>
          <div className="checklist">
            {checks.map((check, index) => (
              <div className="check-row" key={check}>
                <span className="check-number">{String(index + 1).padStart(2, "0")}</span><p>{check}</p>
                <div className="check-options" role="group" aria-label={`${check} status`}>
                  {(["pass", "issue", "na"] as CheckState[]).map((state) => (
                    <button type="button" key={state} className={currentChecks[index] === state ? `is-selected ${state}` : ""} onClick={() => setCheck(index, state)} aria-pressed={currentChecks[index] === state}>
                      {state === "pass" ? "Pass" : state === "issue" ? "Issue" : "N/A"}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <aside className="ai-panel" aria-labelledby="ai-title">
          <div className="ai-panel-header"><div className="ai-monogram" aria-hidden="true">AI</div><div><p className="section-kicker">REVIEW ASSISTANT</p><h2 id="ai-title">AI-assisted review</h2></div></div>
          <div className="human-note"><i aria-hidden="true">✓</i><p><b>Reviewer confirmation required</b><br />Suggestions are never added automatically.</p></div>
          {apiError && <p className="api-error" role="status">{apiError}</p>}
          {!analysisVisible[selectedProduct] ? (
            <div className="analysis-empty">
              <div className="scan-lines" aria-hidden="true"><span /><span /><span /></div><h3>Check this sample listing</h3><p>Compare product imagery, sizing, condition details, and Japanese / English copy.</p>
              <button className="analyze-button" type="button" onClick={analyzeListing} disabled={isAnalyzing}>{isAnalyzing ? "Analyzing sample…" : "Analyze sample listing"} <span aria-hidden="true">{isAnalyzing ? "…" : "✦"}</span></button>
            </div>
          ) : (
            <div className="suggestion-list">
              <div className="suggestion-progress"><span>AI SUGGESTIONS</span><b>{reviewedSuggestions}/{suggestions.length} reviewed</b></div>
              {suggestions.map((suggestion, index) => {
                const state = suggestionStates[suggestion.id];
                return (
                  <article className={state ? `suggestion-card state-${state}` : "suggestion-card"} key={suggestion.id}>
                    <div className="suggestion-top"><SeverityTag level={suggestion.severity} /><span>0{index + 1}</span></div><p>{suggestion.text}</p>
                    {state ? (
                      <div className="suggestion-result"><span aria-hidden="true">{state === "confirmed" ? "✓" : "×"}</span>{state === "confirmed" ? "Finding confirmed" : "Suggestion dismissed"}
                        <button type="button" onClick={() => setSuggestionStates((current) => { const next = { ...current }; delete next[suggestion.id]; return next; })}>Undo</button>
                      </div>
                    ) : (
                      <div className="suggestion-actions"><button type="button" onClick={() => void setSuggestion(suggestion, "confirmed")}>Confirm finding</button><button type="button" onClick={() => void setSuggestion(suggestion, "dismissed")}>Dismiss</button></div>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </aside>
      </div>
      <footer className="review-footer"><div className="page-shell footer-inner"><button className="secondary-button" type="button" onClick={onBack}>Back to overview</button><p><span className="footer-status-dot" /> Changes are local to this sample audit</p><button className="primary-button" type="button" onClick={onReport}>Generate report <span aria-hidden="true">→</span></button></div></footer>
    </main>
  );
}

function Report({ onBack }: { onBack: () => void }) {
  const [visibleFindings, setVisibleFindings] = useState(reportFindings);

  useEffect(() => {
    fetch("/api/audits/sample/report")
      .then((response) => (response.ok ? response.json() : Promise.reject(new Error("Report unavailable"))))
      .then((payload) => setVisibleFindings(payload.findings))
      .catch(() => undefined);
  }, []);

  const highCount = visibleFindings.filter((finding) => finding.severity === "High").length;
  const mediumCount = visibleFindings.filter((finding) => finding.severity === "Medium").length;
  const lowCount = visibleFindings.filter((finding) => finding.severity === "Low").length;

  return (
    <main className="report-page">
      <div className="page-shell report-toolbar">
        <div><button className="text-button" type="button" onClick={onBack}>← Return to audit</button><p>Report preview · 3 products · {visibleFindings.length} findings</p></div>
        <button className="primary-button print-button" type="button" onClick={() => window.print()}><span aria-hidden="true">⇩</span> Print / Save as PDF</button>
      </div>
      <article className="report-paper" aria-labelledby="report-title">
        <div className="report-edge-copy" aria-hidden="true">LISTING PREFLIGHT · QUALITY INSPECTION · 2026</div>
        <header className="report-header">
          <div className="report-brand"><span className="brand-mark">LP</span><span><b>LISTING PREFLIGHT</b><small>STOREFRONT QUALITY AUDIT</small></span></div>
          <div className="report-document-meta"><span>DOCUMENT NO.</span><b>LP-2026-0829-001</b><span>ISSUED</span><b>29 AUG 2026</b></div>
        </header>
        <div className="report-title-block"><div><p className="section-kicker">PREFLIGHT REPORT / SAMPLE</p><h1 id="report-title">Listing quality<br />inspection report</h1></div><div className="report-readonly-stamp"><span>READ-ONLY</span><small>NO STORE ACCESS</small></div></div>
        <div className="report-store-grid"><div><span>PREPARED FOR</span><b>Archive Atelier Tokyo</b></div><div><span>STORE TYPE</span><b>Vintage &amp; pre-owned fashion</b></div><div><span>MARKET</span><b>Japan → Global</b></div><div><span>REVIEW SCOPE</span><b>03 public product pages</b></div></div>
        <section className="executive-summary" aria-labelledby="summary-title">
          <div className="summary-index">01</div><div><p className="section-kicker">EXECUTIVE SUMMARY</p><h2 id="summary-title">Fix two high-risk issues before the next campaign.</h2><p>Two issues may directly cause “not as described” complaints: a variant-image mismatch and a condition detail missing from the English description. Fix these before the next campaign.</p></div>
          <div className="report-tally"><div><strong>{String(visibleFindings.length).padStart(2, "0")}</strong><span>TOTAL<br />FINDINGS</span></div><p><span><i className="dot dot-high" />{highCount} HIGH</span><span><i className="dot dot-medium" />{mediumCount} MEDIUM</span><span><i className="dot dot-low" />{lowCount} LOW</span></p></div>
        </section>
        <section className="findings-section" aria-labelledby="findings-title">
          <div className="report-section-heading"><div><span className="summary-index">02</span><div><p className="section-kicker">ACTION REGISTER</p><h2 id="findings-title">Confirmed findings</h2></div></div><p>Prioritized for correction</p></div>
          <div className="finding-list">
            {visibleFindings.map((finding, index) => (
              <article className="report-finding" key={`${finding.product}-${finding.observed}`}>
                <div className="finding-lead"><span className="finding-index">{String(index + 1).padStart(2, "0")}</span><SeverityTag level={finding.severity} /><h3>{finding.product}</h3></div>
                <div className="finding-detail"><span>WHAT WE OBSERVED</span><p>{finding.observed}</p></div><div className="finding-detail"><span>WHY IT MATTERS</span><p>{finding.impact}</p></div><div className="finding-detail action"><span>SUGGESTED ACTION</span><p>{finding.action}</p></div>
              </article>
            ))}
          </div>
        </section>
        <footer className="report-footer"><p><b>Reviewer note</b> AI-assisted suggestions were added only after human confirmation.</p><div><span>END OF REPORT</span><b>LP / 001</b></div></footer>
      </article>
    </main>
  );
}

export default function Home() {
  const [screen, setScreen] = useState<Screen>("overview");
  function navigate(nextScreen: Screen) { setScreen(nextScreen); window.scrollTo({ top: 0, behavior: "smooth" }); }
  return (
    <div className={`app app-${screen}`}>
      <Header screen={screen} onNavigate={navigate} />
      {screen === "overview" && <Overview onStart={() => navigate("review")} />}
      {screen === "review" && <Review onBack={() => navigate("overview")} onReport={() => navigate("report")} />}
      {screen === "report" && <Report onBack={() => navigate("overview")} />}
    </div>
  );
}
