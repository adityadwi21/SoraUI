import React, { useState } from "react";
import { Copy, Check, ChevronLeft, ChevronRight } from "lucide-react";

export interface IntroductionPageProps {
  onNavigate: (path: string) => void;
}

export const IntroductionPage: React.FC<IntroductionPageProps> = ({
  onNavigate,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopyPage = () => {
    const fullText = `# Introduction\n\nSoraUI is a set of React components styled with CSS variables. Install them as a package, or copy their source into your project and change anything you like.\n\nhttps://github.com/adityadwi21/SoraUI`;
    navigator.clipboard.writeText(fullText).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <article className="docs-page sora-intro-manifesto">
      {/* ─── PAGE HEADER ─── */}
      <header className="docs-intro-header">
        <div className="docs-intro-header-top">
          <h1 className="docs-intro-title">Introduction</h1>
          <div className="docs-intro-actions">
            <button
              type="button"
              className="docs-copy-page-btn"
              onClick={handleCopyPage}
              title="Copy page markdown"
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
                onClick={() => onNavigate("/")}
                title="Previous: Home"
                aria-label="Previous page"
              >
                <ChevronLeft size={14} />
              </button>
              <button
                type="button"
                className="docs-intro-nav-arrow-btn"
                onClick={() => onNavigate("/guides/installation")}
                title="Next: Installation"
                aria-label="Next page"
              >
                <ChevronRight size={14} />
              </button>
            </div>
          </div>
        </div>

        <p className="docs-intro-lead">
          SoraUI is a set of React components styled with CSS variables. Install
          them as a package, or copy their source into your project and change
          anything you like.
        </p>
      </header>

      <div className="docs-intro-body">
        <section className="docs-intro-section">
          <h2 id="two-ways" className="docs-intro-h2">
            <span>Two ways to use it</span>
            <a href="#two-ways" className="docs-intro-anchor" aria-hidden>
              #
            </a>
          </h2>
          <p>
            Copy the source with the CLI when you want to change how a component
            works.
            <code>npx @soraui/cli add dialog</code> writes the component, and
            everything it imports, into your project. The files are yours from
            then on.
          </p>
          <p>
            Install <code>@soraui/react</code> when you want fixes to arrive
            through npm, for example when several projects share one look. Both
            ways use the same code, so you can mix them.
          </p>
          <p>
            Not using React? Most components also come as{" "}
            <a href="/docs/html">HTML and Blade</a>, for Laravel, PHP, Django,
            Go, Vue and anything else that makes web pages.
          </p>
        </section>

        <section className="docs-intro-section">
          <h2 id="styling" className="docs-intro-h2">
            <span>Styling</span>
            <a href="#styling" className="docs-intro-anchor" aria-hidden>
              #
            </a>
          </h2>
          <p>
            Colors, radius and type sizes are CSS variables that start with{" "}
            <code>--ui-</code>. Change a variable and every component that uses
            it follows. The styles are one static CSS file, so nothing is
            generated in the browser.
          </p>
          <p>
            Class names start with <code>sora-</code>. Every component takes{" "}
            <code>className</code> and <code>style</code>. Use plain CSS, or{" "}
            <a href="/docs/tailwind">Tailwind classes</a> if your project has
            Tailwind.
          </p>
        </section>

        <section className="docs-intro-section">
          <h2 id="themes" className="docs-intro-h2">
            <span>Nine themes</span>
            <a href="#themes" className="docs-intro-anchor" aria-hidden>
              #
            </a>
          </h2>
          <p>
            Sky, Cloud and Horizon start light. Aurora, Twilight, Midnight,
            Nebula, Eclipse and Starlight start dark. Each one has both a light
            and a dark version. <code>ThemeProvider</code> sets the theme of the
            app, and <code>ThemeScope</code> changes it for one part of a page.
          </p>
        </section>

        <section className="docs-intro-section">
          <h2 id="accessibility" className="docs-intro-h2">
            <span>Keyboard and screen readers</span>
            <a href="#accessibility" className="docs-intro-anchor" aria-hidden>
              #
            </a>
          </h2>
          <p>
            Dialogs keep focus inside and return it when they close. Menus, tabs
            and lists work with the arrow keys, and Escape closes whatever is
            open. Each component page lists its props, and the tests check the
            components with axe.
          </p>
        </section>

        <section className="docs-intro-section">
          <h2 id="rtl" className="docs-intro-h2">
            <span>Right-to-left languages</span>
            <a href="#rtl" className="docs-intro-anchor" aria-hidden>
              #
            </a>
          </h2>
          <p>
            Set <code>dir="rtl"</code> on the page, or on one part of it. The
            layout mirrors for Arabic, Hebrew and other right-to-left languages,
            with no plugin to install.
          </p>
        </section>

        <section className="docs-intro-section">
          <h2 id="ai" className="docs-intro-h2">
            <span>Coding assistants</span>
            <a href="#ai" className="docs-intro-anchor" aria-hidden>
              #
            </a>
          </h2>
          <p>
            The <code>@soraui/mcp</code> server lets assistants such as Claude,
            Cursor and Gemini look up components, props and tokens instead of
            guessing them. See the MCP server guide to connect it.
          </p>
        </section>

        <section className="docs-intro-section">
          <h2 id="updates" className="docs-intro-h2">
            <span>Updating copied components</span>
            <a href="#updates" className="docs-intro-anchor" aria-hidden>
              #
            </a>
          </h2>
          <p>
            Run <code>npx @soraui/cli add dialog --overwrite</code> to replace a
            copied component with the current version. Commit first, so your
            diff shows what changed and you can keep your own edits.
          </p>
        </section>
      </div>

      {/* ─── BOTTOM PAGINATION ─── */}
      <nav className="docs-intro-pagination" aria-label="Pagination">
        <button
          type="button"
          className="docs-intro-pagination-btn prev"
          onClick={() => onNavigate("/docs/components/base/typography")}
        >
          <ChevronLeft size={16} />
          <div className="docs-intro-pagination-text">
            <span className="docs-intro-pagination-label">Previous</span>
            <span className="docs-intro-pagination-title">Typography</span>
          </div>
        </button>

        <button
          type="button"
          className="docs-intro-pagination-btn next"
          onClick={() => onNavigate("/guides/installation")}
        >
          <div
            className="docs-intro-pagination-text"
            style={{ textAlign: "right" }}
          >
            <span className="docs-intro-pagination-label">Next</span>
            <span className="docs-intro-pagination-title">Installation</span>
          </div>
          <ChevronRight size={16} />
        </button>
      </nav>
    </article>
  );
};
