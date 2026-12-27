import React, { useEffect, useState, useMemo } from "react";
import type { ComponentDoc } from "../registry/types";
import { COMPONENT_DOCS } from "../registry/components";
import { componentMarkdown } from "../registry/component-markdown";
import { ComponentPreview } from "../components/component-preview";
import { PropTable } from "../components/prop-table";
import { CodeBlock } from "../components/code-block";
import { getHtmlExample } from "../registry/html";
import { PackageManagerBlock } from "../components/package-manager-block";
import {
  loadComponentSource,
  type ComponentSource,
} from "../registry/component-source";
import {
  getImportSnippet,
  getMinimalUsageSnippet,
  getCompositionSnippet,
} from "../registry/usage-snippets";
import {
  Check,
  Copy,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FileCode2,
  Info,
  Terminal,
} from "lucide-react";
import { GitHubIcon } from "../components/brand-icons";

export interface ComponentPageProps {
  doc: ComponentDoc;
  onNavigate?: (path: string) => void;
}

export const ComponentPage: React.FC<ComponentPageProps> = ({
  doc,
  onNavigate,
}) => {
  const [installTab, setInstallTab] = useState<"cli" | "manual">("cli");
  const [pageCopied, setPageCopied] = useState(false);
  const [source, setSource] = useState<ComponentSource | null>(null);

  useEffect(() => {
    setSource(null);
    if (installTab !== "manual") return;
    let current = true;
    loadComponentSource(doc.id).then((loaded) => {
      if (current) setSource(loaded);
    });
    return () => {
      current = false;
    };
  }, [doc.id, installTab]);

  // Find previous and next components in registry (sorted alphabetically to match sidebar)
  const { prevComp, nextComp } = useMemo(() => {
    const sorted = [...COMPONENT_DOCS].sort((a, b) =>
      a.name.localeCompare(b.name),
    );
    const idx = sorted.findIndex((c) => c.id === doc.id);
    return {
      prevComp: idx > 0 ? sorted[idx - 1] : null,
      nextComp: idx < sorted.length - 1 ? sorted[idx + 1] : null,
    };
  }, [doc.id]);

  const handleNav = (path: string) => {
    if (onNavigate) {
      onNavigate(path);
    } else {
      window.location.hash = path;
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  // Generate full markdown for "Copy page"
  const handleCopyPage = async () => {
    try {
      await navigator.clipboard.writeText(componentMarkdown(doc));
      setPageCopied(true);
      setTimeout(() => setPageCopied(false), 2000);
    } catch {
      /* noop */
    }
  };

  const cliCommands = {
    pnpm: `pnpm dlx @soraui/cli add ${doc.id}`,
    npm: `npx @soraui/cli add ${doc.id}`,
    yarn: `yarn dlx @soraui/cli add ${doc.id}`,
    bun: `bunx @soraui/cli add ${doc.id}`,
  };

  const packages = source?.packages.join(" ") ?? "@soraui/react";
  const pkgInstallCommands = {
    pnpm: `pnpm add ${packages}`,
    npm: `npm install ${packages}`,
    yarn: `yarn add ${packages}`,
    bun: `bun add ${packages}`,
  };

  const minimalUsage = getMinimalUsageSnippet(doc);
  const composition = getCompositionSnippet(doc.id) ?? doc.composition;

  return (
    <div className="docs-page sora-shadcn-page">
      {/* ─── 1. HEADER ─── */}
      <div className="sora-doc-header">
        <div className="sora-doc-title-row">
          <h1 className="sora-doc-title">{doc.name}</h1>

          {/* Quick Header Actions */}
          <div className="docs-intro-actions">
            {/* Source Link */}
            <a
              href={`https://github.com/adityadwi21/SoraUI/tree/main/packages/react/src/components/${doc.id}`}
              target="_blank"
              rel="noreferrer"
              className="docs-intro-copy-btn"
              title="View component source on GitHub"
            >
              <GitHubIcon size={13} />
              <span>Source</span>
              <ExternalLink size={11} style={{ opacity: 0.6 }} />
            </a>

            {/* Copy page Button */}
            <button
              type="button"
              className="docs-intro-copy-btn"
              onClick={handleCopyPage}
              title="Copy full page markdown"
              aria-label="Copy page Markdown"
            >
              {pageCopied ? (
                <>
                  <Check size={13} aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy size={13} />
                  <span>Copy page</span>
                </>
              )}
            </button>

            {/* Quick Prev / Next jump buttons */}
            <div className="docs-intro-nav-arrows">
              <button
                type="button"
                className="docs-intro-nav-arrow-btn"
                onClick={() =>
                  prevComp && handleNav(`/docs/components/base/${prevComp.id}`)
                }
                disabled={!prevComp}
                title={
                  prevComp
                    ? `Previous: ${prevComp.name}`
                    : "No previous component"
                }
                aria-label="Previous component"
                style={
                  !prevComp
                    ? { opacity: 0.35, cursor: "not-allowed" }
                    : undefined
                }
              >
                <ChevronLeft size={14} />
              </button>
              <button
                type="button"
                className="docs-intro-nav-arrow-btn"
                onClick={() =>
                  nextComp && handleNav(`/docs/components/base/${nextComp.id}`)
                }
                disabled={!nextComp}
                title={
                  nextComp ? `Next: ${nextComp.name}` : "No next component"
                }
                aria-label="Next component"
                style={
                  !nextComp
                    ? { opacity: 0.35, cursor: "not-allowed" }
                    : undefined
                }
              >
                <ChevronRight size={14} />
              </button>
            </div>
          </div>
        </div>

        {/* Description */}
        <p className="sora-doc-lead">{doc.description}</p>
      </div>

      {/* ─── 2. MAIN HERO PREVIEW ─── */}
      {doc.examples[0] && (
        <div className="sora-hero-preview-section">
          <ComponentPreview
            code={doc.examples[0].code}
            html={getHtmlExample(doc.id, doc.examples[0].id)}
          >
            {doc.examples[0].render()}
          </ComponentPreview>
        </div>
      )}

      {doc.id === "label" && (
        <div className="sora-doc-callout">
          <div className="sora-doc-callout-icon">
            <Info size={16} />
          </div>
          <div className="sora-doc-callout-content">
            <p>
              Give the label the same <code>htmlFor</code> as the{" "}
              <code>id</code> of its field. Clicking the label then focuses the
              field, and screen readers read the label with it.
            </p>
          </div>
        </div>
      )}

      {/* ─── 3. INSTALLATION ─── */}
      <section className="sora-doc-section">
        <h2 id="installation" className="sora-doc-h2">
          <span>Installation</span>
          <a
            href="#installation"
            className="sora-doc-anchor"
            aria-label="Link to Installation section"
          >
            #
          </a>
        </h2>

        {/* Segmented Tab: CLI / Manual */}
        <div className="sora-tabs-container">
          <div className="sora-segmented-tabs" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={installTab === "cli"}
              className={`sora-segmented-tab${installTab === "cli" ? " active" : ""}`}
              onClick={() => setInstallTab("cli")}
            >
              <Terminal
                size={13}
                style={{
                  display: "inline-block",
                  verticalAlign: "middle",
                  marginRight: "0.35rem",
                }}
              />
              <span>CLI</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={installTab === "manual"}
              className={`sora-segmented-tab${installTab === "manual" ? " active" : ""}`}
              onClick={() => setInstallTab("manual")}
            >
              <FileCode2
                size={13}
                style={{
                  display: "inline-block",
                  verticalAlign: "middle",
                  marginRight: "0.35rem",
                }}
              />
              <span>Manual</span>
            </button>
          </div>
        </div>

        {/* CLI Tab Content */}
        {installTab === "cli" ? (
          <div className="sora-tab-content">
            <p className="sora-subtext">
              Add the component's source to your project:
            </p>
            <PackageManagerBlock
              commands={cliCommands}
              style={{ marginTop: "0.5rem" }}
            />
          </div>
        ) : (
          /* Manual Tab Content */
          <div className="sora-tab-content">
            <div className="sora-step-list">
              <div className="sora-step-item">
                <span className="sora-step-num">1</span>
                <div className="sora-step-body">
                  <p className="sora-step-text">
                    Install the following dependencies:
                  </p>
                  <PackageManagerBlock
                    commands={pkgInstallCommands}
                    style={{ marginTop: "0.5rem" }}
                  />
                </div>
              </div>

              <div className="sora-step-item">
                <span className="sora-step-num">2</span>
                <div className="sora-step-body">
                  <p className="sora-step-text">
                    Copy{" "}
                    {source && source.files.length > 1
                      ? "these files"
                      : "this file"}{" "}
                    into your project. This is the same code the CLI adds:
                  </p>
                  {source?.files.map((file) => (
                    <CodeBlock
                      key={file.path}
                      code={file.code}
                      language="typescript"
                      filename={`components/ui/${file.path}`}
                      expandable
                      style={{ marginTop: "0.5rem" }}
                    />
                  ))}
                </div>
              </div>

              <div className="sora-step-item">
                <span className="sora-step-num">3</span>
                <div className="sora-step-body">
                  <p className="sora-step-text">
                    Import the styles and a theme once, in your app entry file:
                  </p>
                  <CodeBlock
                    code={`import "@soraui/react/styles";\nimport "@soraui/core/theme/presets/sky.css";`}
                    language="typescript"
                    style={{ marginTop: "0.5rem" }}
                  />
                </div>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* ─── 4. USAGE ─── */}
      <section className="sora-doc-section">
        <h2 id="usage" className="sora-doc-h2">
          <span>Usage</span>
          <a
            href="#usage"
            className="sora-doc-anchor"
            aria-label="Link to Usage section"
          >
            #
          </a>
        </h2>

        <div className="sora-usage-steps">
          <div className="sora-usage-step">
            <p className="sora-usage-step-title">
              <span className="sora-step-num">1</span>
              <span>Import the parts you need</span>
            </p>
            <CodeBlock code={getImportSnippet(doc)} language="typescript" />
          </div>
          <div className="sora-usage-step">
            <p className="sora-usage-step-title">
              <span className="sora-step-num">2</span>
              <span>Use it in your JSX</span>
            </p>
            <CodeBlock code={minimalUsage} language="tsx" />
          </div>
        </div>
      </section>

      {/* ─── 4.5. COMPOSITION ─── */}
      {composition && (
        <section className="sora-doc-section">
          <h2 id="composition" className="sora-doc-h2">
            <span>Composition</span>
            <a
              href="#composition"
              className="sora-doc-anchor"
              aria-label="Link to Composition section"
            >
              #
            </a>
          </h2>
          <p className="sora-subtext">How the parts nest:</p>
          <div style={{ marginTop: "0.75rem" }}>
            <CodeBlock code={composition} language="text" />
          </div>
        </section>
      )}

      {/* ─── 5. EXAMPLES & VARIATIONS ─── */}
      {doc.examples.length > 1 && (
        <section className="sora-doc-section">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "minmax(0, 1fr)",
              gap: "2.5rem",
            }}
          >
            {doc.examples.slice(1).map((ex, index) => {
              const exampleSlug = ex.id || `example-${index + 1}`;
              return (
                <div key={ex.id || index} className="sora-example-block">
                  <h2 id={exampleSlug} className="sora-doc-h2">
                    <span>{ex.title}</span>
                    <a
                      href={`#${exampleSlug}`}
                      className="sora-doc-anchor"
                      aria-label={`Link to ${ex.title}`}
                    >
                      #
                    </a>
                  </h2>
                  {ex.description && (
                    <p className="sora-subtext">
                      {/* Text between backticks is code. */}
                      {ex.description
                        .split("`")
                        .map((text, part) =>
                          part % 2 ? <code key={part}>{text}</code> : text,
                        )}
                    </p>
                  )}
                  <ComponentPreview
                    code={ex.code}
                    html={getHtmlExample(doc.id, ex.id)}
                  >
                    {ex.render()}
                  </ComponentPreview>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* ─── 6. API REFERENCE / PROPS ─── */}
      <section className="sora-doc-section">
        <h2 id="api-reference" className="sora-doc-h2">
          <span>API reference</span>
          <a
            href="#api-reference"
            className="sora-doc-anchor"
            aria-label="Link to API Reference section"
          >
            #
          </a>
        </h2>

        <PropTable props={doc.props} />

        {/* Theming Tokens */}
        {doc.themingTokens && doc.themingTokens.length > 0 && (
          <div style={{ marginTop: "2rem" }}>
            <h3 id="theming-tokens" className="sora-doc-h3">
              <span>CSS variables</span>
              <a
                href="#theming-tokens"
                className="sora-doc-anchor"
                aria-label="Link to CSS Variables section"
              >
                #
              </a>
            </h3>
            <p className="sora-subtext">
              Change these to restyle the component:
            </p>
            <div className="sora-tokens-list">
              {doc.themingTokens.map((token) => (
                <code key={token} className="sora-token-item">
                  {token}
                </code>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* ─── 7. DOCS PAGINATION ─── */}
      <nav className="docs-intro-pagination" aria-label="Component Pagination">
        {prevComp ? (
          <button
            type="button"
            className="docs-intro-pagination-btn prev"
            onClick={() => handleNav(`/docs/components/base/${prevComp.id}`)}
          >
            <ChevronLeft size={16} />
            <div className="docs-intro-pagination-text">
              <span className="docs-intro-pagination-label">Previous</span>
              <span className="docs-intro-pagination-title">
                {prevComp.name}
              </span>
            </div>
          </button>
        ) : (
          <div style={{ flex: 1 }} />
        )}

        {nextComp ? (
          <button
            type="button"
            className="docs-intro-pagination-btn next"
            onClick={() => handleNav(`/docs/components/base/${nextComp.id}`)}
          >
            <div
              className="docs-intro-pagination-text"
              style={{ textAlign: "right" }}
            >
              <span className="docs-intro-pagination-label">Next</span>
              <span className="docs-intro-pagination-title">
                {nextComp.name}
              </span>
            </div>
            <ChevronRight size={16} />
          </button>
        ) : (
          <div style={{ flex: 1 }} />
        )}
      </nav>
    </div>
  );
};
