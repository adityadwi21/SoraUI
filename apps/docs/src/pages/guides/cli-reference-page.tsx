import React, { useState } from "react";
import { CodeBlock } from "../../components/code-block";
import { PackageManagerBlock } from "../../components/package-manager-block";
import { Badge } from "@soraui/react";
import { Check, Copy, ChevronLeft, ChevronRight } from "lucide-react";

export interface CLIReferencePageProps {
  onNavigate?: (path: string) => void;
}

export const CLIReferencePage: React.FC<CLIReferencePageProps> = ({
  onNavigate,
}) => {
  const [copied, setCopied] = useState(false);

  const go = (path: string) => {
    if (onNavigate) {
      onNavigate(path);
    } else {
      window.location.hash = path;
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleCopyPage = async () => {
    const text = `# CLI Command Reference\n\nComprehensive command-line tool reference for scaffolding, component distribution, and registry searching.\n\nhttps://github.com/adityadwi21/SoraUI`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* noop */
    }
  };

  return (
    <div className="docs-page sora-shadcn-page">
      <div className="sora-doc-header">
        <div className="sora-doc-title-row">
          <h1 className="sora-doc-title">CLI Reference</h1>
          <div className="docs-intro-actions">
            <button
              type="button"
              className="docs-intro-copy-btn"
              onClick={handleCopyPage}
              title="Copy page Markdown"
              aria-label="Copy page Markdown"
            >
              {copied ? (
                <>
                  <Check size={13} />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy size={13} />
                  <span>Copy page</span>
                </>
              )}
            </button>

            <div className="docs-intro-nav-arrows">
              <button
                type="button"
                className="docs-intro-nav-arrow-btn"
                onClick={() => go("/guides/theming")}
                title="Previous: Theming"
                aria-label="Previous page"
              >
                <ChevronLeft size={14} />
              </button>
              <button
                type="button"
                className="docs-intro-nav-arrow-btn"
                onClick={() => go("/guides/skills")}
                title="Next: Skills"
                aria-label="Next page"
              >
                <ChevronRight size={14} />
              </button>
            </div>
          </div>
        </div>
        <p className="sora-doc-lead">
          Comprehensive command-line tool reference for scaffolding, component
          distribution, and registry searching.
        </p>
        <div className="sora-doc-chips">
          <Badge
            variant="secondary"
            style={{ fontSize: "0.75rem", padding: "0.2rem 0.6rem" }}
          >
            Tooling
          </Badge>
          <Badge
            variant="outline"
            style={{ fontSize: "0.75rem", padding: "0.2rem 0.6rem" }}
          >
            @soraui/cli
          </Badge>
        </div>
      </div>

      <section className="sora-doc-section">
        <h2 id="cli-init" className="sora-doc-h2">
          <span>
            <code>@soraui/cli init</code>
          </span>
          <a href="#cli-init" className="sora-doc-anchor">
            #
          </a>
        </h2>
        <p className="sora-subtext">
          Initializes SoraUI in your project directory, creating{" "}
          <code>soraui.config.json</code> and setting up the theme tokens.
        </p>
        <PackageManagerBlock
          commands={{
            pnpm: "pnpm dlx @soraui/cli init",
            npm: "npx @soraui/cli init",
            yarn: "yarn dlx @soraui/cli init",
            bun: "bunx @soraui/cli init",
          }}
          style={{ marginTop: "0.5rem" }}
        />
      </section>

      <section className="sora-doc-section">
        <h2 id="cli-add-component" className="sora-doc-h2">
          <span>
            <code>@soraui/cli add &lt;component...&gt;</code>
          </span>
          <a href="#cli-add-component" className="sora-doc-anchor">
            #
          </a>
        </h2>
        <p className="sora-subtext">
          Copies the component source code, and the components it is built on,
          into your configured components directory. Existing files are kept
          unless you pass <code>--overwrite</code>.
        </p>
        <PackageManagerBlock
          commands={{
            pnpm: "pnpm dlx @soraui/cli add button input card dialog select",
            npm: "npx @soraui/cli add button input card dialog select",
            yarn: "yarn dlx @soraui/cli add button input card dialog select",
            bun: "bunx @soraui/cli add button input card dialog select",
          }}
          style={{ marginTop: "0.5rem" }}
        />
      </section>

      <section className="sora-doc-section">
        <h2 id="cli-add-block" className="sora-doc-h2">
          <span>
            <code>@soraui/cli add block &lt;id&gt;</code>
          </span>
          <a href="#cli-add-block" className="sora-doc-anchor">
            #
          </a>
        </h2>
        <p className="sora-subtext">
          Resolves all primitive dependencies and copies the production block
          into your project.
        </p>
        <PackageManagerBlock
          commands={{
            pnpm: "pnpm dlx @soraui/cli add block login-form",
            npm: "npx @soraui/cli add block login-form",
            yarn: "yarn dlx @soraui/cli add block login-form",
            bun: "bunx @soraui/cli add block login-form",
          }}
          style={{ marginTop: "0.5rem" }}
        />
      </section>

      <section className="sora-doc-section">
        <h2 id="cli-list" className="sora-doc-h2">
          <span>
            <code>@soraui/cli list</code>
          </span>
          <a href="#cli-list" className="sora-doc-anchor">
            #
          </a>
        </h2>
        <p className="sora-subtext">
          Displays all available components, blocks, and templates available in
          the offline bundled registry.
        </p>
        <PackageManagerBlock
          commands={{
            pnpm: "pnpm dlx @soraui/cli list",
            npm: "npx @soraui/cli list",
            yarn: "yarn dlx @soraui/cli list",
            bun: "bunx @soraui/cli list",
          }}
          style={{ marginTop: "0.5rem" }}
        />
      </section>

      <section className="sora-doc-section">
        <h2 id="cli-search" className="sora-doc-h2">
          <span>
            <code>@soraui/cli search &lt;query&gt;</code>
          </span>
          <a href="#cli-search" className="sora-doc-anchor">
            #
          </a>
        </h2>
        <p className="sora-subtext">
          Instant offline fuzzy search across all registry items.
        </p>
        <PackageManagerBlock
          commands={{
            pnpm: "pnpm dlx @soraui/cli search auth",
            npm: "npx @soraui/cli search auth",
            yarn: "yarn dlx @soraui/cli search auth",
            bun: "bunx @soraui/cli search auth",
          }}
          style={{ marginTop: "0.5rem" }}
        />
      </section>

      <section className="sora-doc-section">
        <h2 id="shadcn-cli" className="sora-doc-h2">
          <span>
            With the <code>shadcn</code> CLI
          </span>
          <a href="#shadcn-cli" className="sora-doc-anchor">
            #
          </a>
        </h2>
        <p className="sora-subtext">
          Does your project already use shadcn/ui? Add SoraUI to{" "}
          <code>components.json</code> and install from both with one CLI.
        </p>
        <CodeBlock
          filename="components.json"
          language="json"
          code={`{
  "registries": {
    "@soraui": "https://sora.agustinusaditya.my.id/r/{name}.json"
  }
}`}
        />
        <PackageManagerBlock
          commands={{
            pnpm: "pnpm dlx shadcn@latest add @soraui/button @soraui/login-form",
            npm: "npx shadcn@latest add @soraui/button @soraui/login-form",
            yarn: "yarn dlx shadcn@latest add @soraui/button @soraui/login-form",
            bun: "bunx --bun shadcn@latest add @soraui/button @soraui/login-form",
          }}
          style={{ marginTop: "0.5rem" }}
        />
        <p className="sora-subtext" style={{ marginTop: "1rem" }}>
          The files go to <code>components/soraui</code>, so they do not replace
          the shadcn/ui components you have. The CLI installs the packages and
          adds the styles to your CSS file, where Tailwind classes win over
          them. Blocks and templates have the names from this site, and a theme
          is called <code>@soraui/theme-midnight</code>.
        </p>
        <p className="sora-subtext">
          Without Tailwind CSS, use <code>@soraui/cli</code> above. The shadcn
          CLI needs a project that is set up for Tailwind.
        </p>
      </section>
    </div>
  );
};
