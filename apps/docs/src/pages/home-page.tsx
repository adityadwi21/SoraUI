import React, { useEffect, useState } from "react";
import { Moon, Search, Sun } from "lucide-react";
import { GitHubIcon } from "../components/brand-icons";
import { CodeBlock } from "../components/code-block";
import { PackageManagerBlock } from "../components/package-manager-block";
import { SearchDialog } from "../components/search-dialog";
import { ComponentGallery, StationPanel } from "../components/home-showcase";
import { BLOCK_DOCS } from "../registry/blocks";
import { COMPONENT_DOCS } from "../registry/components";
import { useDocsTheme } from "../registry/docs-theme-context";
import { TEMPLATE_DOCS } from "../registry/templates";
import { THEME_DOCS } from "../registry/themes";
import { Button, ThemeScope } from "@soraui/react";

interface HomePageProps {
  onNavigate: (path: string) => void;
}

const THEME_CODE = `import "@soraui/react/styles";
import "@soraui/core/theme/presets/horizon.css";

<ThemeProvider defaultTheme="horizon" defaultMode="light">
  <App />
</ThemeProvider>`;

const OVERRIDE_CODE = `:root[data-theme="horizon"][data-mode="light"] {
  --ui-primary: #0f766e;
  --ui-radius: 4px;
}`;

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const { mode, toggle } = useDocsTheme();
  const [searchOpen, setSearchOpen] = useState(false);
  const [pickedSky, setPickedSky] = useState<string | null>(null);
  const sky = pickedSky ?? (mode === "dark" ? "midnight" : "sky");

  useEffect(() => {
    const openSearch = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key === "k") {
        event.preventDefault();
        setSearchOpen(true);
      }
    };
    document.addEventListener("keydown", openSearch);
    return () => document.removeEventListener("keydown", openSearch);
  }, []);

  return (
    <div className="home-root" data-docs-theme={mode}>
      <SearchDialog
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onNavigate={onNavigate}
      />

      {/* ─── HEADER ─── */}
      <header className="docs-header">
        <div className="docs-header-inner">
          <div className="docs-header-left">
            <button
              type="button"
              className="docs-logo"
              onClick={() => onNavigate("/")}
              aria-label="SoraUI home"
            >
              <img
                src={
                  mode === "dark"
                    ? "/Logo-full-removebg.png"
                    : "/Logo-full-removebg-light.png"
                }
                alt="SoraUI"
                style={{
                  height: 48,
                  width: "auto",
                  objectFit: "contain",
                  display: "block",
                }}
              />
              <span className="docs-logo-chip">v0.1.3</span>
            </button>
          </div>

          {/* Center nav */}
          <nav
            className="docs-header-mid docs-top-nav"
            aria-label="Main navigation"
          >
            {(
              [
                { label: "Home", path: "/" },
                { label: "Docs", path: "/docs" },
                { label: "Components", path: "/docs/components" },
                { label: "Blocks", path: "/blocks/login-form" },
                { label: "Templates", path: "/templates/dashboard-page" },
                { label: "Playground", path: "/playground" },
              ] as const
            ).map((n) => (
              <button
                key={n.label}
                type="button"
                className={`docs-nav-link${n.path === "/" ? " active" : ""}`}
                onClick={() => onNavigate(n.path)}
              >
                {n.label}
              </button>
            ))}
          </nav>

          {/* Right tools */}
          <div className="docs-header-right">
            <button
              type="button"
              className="docs-search-btn"
              onClick={() => setSearchOpen(true)}
              aria-label="Search"
            >
              <Search size={14} style={{ flexShrink: 0 }} />
              <span className="docs-search-btn-text">Search the docs</span>
              <kbd className="docs-search-kbd">⌘K</kbd>
            </button>
            <button
              type="button"
              className="docs-icon-btn"
              onClick={toggle}
              aria-label={mode === "dark" ? "Use light mode" : "Use dark mode"}
            >
              {mode === "dark" ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <a
              href="https://github.com/adityadwi21/SoraUI"
              target="_blank"
              rel="noreferrer"
              className="docs-icon-btn"
              aria-label="GitHub"
            >
              <GitHubIcon size={15} />
            </a>
          </div>
        </div>
      </header>

      <main>
        <ThemeScope theme={sky} className="home-sky">
          <section className="home-hero">
            <div>
              <h1 className="home-hero-h1">
                React components you can copy, own and retheme
              </h1>
              <p className="home-hero-sub">
                {COMPONENT_DOCS.length} components, {BLOCK_DOCS.length} blocks
                and {TEMPLATE_DOCS.length} page templates, styled with CSS
                variables. Install the package, or copy the source into your
                project and change anything.
              </p>
              <div className="home-hero-actions">
                <Button
                  size="lg"
                  onClick={() => onNavigate("/docs/installation")}
                >
                  Get started
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => onNavigate("/docs/components")}
                >
                  Browse components
                </Button>
              </div>

              <fieldset className="home-skies">
                <legend>Pick a sky. The page follows.</legend>
                <div className="home-skies-list">
                  {THEME_DOCS.map((theme) => (
                    <button
                      key={theme.id}
                      type="button"
                      className="home-sky-option"
                      aria-pressed={theme.id === sky}
                      onClick={() => setPickedSky(theme.id)}
                    >
                      <ThemeScope theme={theme.id} className="home-sky-swatch">
                        <span />
                      </ThemeScope>
                      {theme.name}
                    </button>
                  ))}
                </div>
              </fieldset>
            </div>
            <StationPanel />
          </section>

          <section className="home-section" aria-labelledby="home-gallery">
            <h2 id="home-gallery" className="home-h2">
              One theme file colors all of these
            </h2>
            <p className="home-lead">
              Everything here is a live SoraUI component. Use them, then open
              the docs from the name under each one.
            </p>
            <ComponentGallery onNavigate={onNavigate} />
          </section>
        </ThemeScope>

        <section className="home-section home-own" aria-labelledby="home-own">
          <div>
            <h2 id="home-own" className="home-h2">
              Keep the source, or keep the package
            </h2>
            <p className="home-lead">
              The CLI copies a component and everything it imports into your
              project. From then on the file is yours. If you would rather get
              updates from npm, import the same component from{" "}
              <code>@soraui/react</code>.
            </p>
            <PackageManagerBlock
              commands={{
                pnpm: "pnpm dlx @soraui/cli add date-picker",
                npm: "npx @soraui/cli add date-picker",
                yarn: "yarn dlx @soraui/cli add date-picker",
                bun: "bunx @soraui/cli add date-picker",
              }}
            />
          </div>
          <div>
            <h2 className="home-h2">Theme it with CSS variables</h2>
            <p className="home-lead">
              Import a preset, then override the variables you want to change.
              There is no style runtime and no config to rebuild.
            </p>
            <CodeBlock code={THEME_CODE} language="tsx" filename="main.tsx" />
            <CodeBlock
              code={OVERRIDE_CODE}
              language="css"
              filename="app.css"
              style={{ marginTop: "1rem" }}
            />
          </div>
        </section>
      </main>

      {/* ─── FOOTER ─── */}
      <footer className="home-footer">
        <span>
          Built by{" "}
          <a
            href="https://github.com/adityadwi21"
            target="_blank"
            rel="noreferrer"
          >
            Aditya Dwi
          </a>
          . The source code is available on{" "}
          <a
            href="https://github.com/adityadwi21/SoraUI"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
          .
        </span>
      </footer>
    </div>
  );
};
