import React, { useState, useEffect, useMemo } from "react";
import { ThemeScope } from "@soraui/react";
import { ViewportSwitcher, ViewportMode } from "./viewport-switcher";
import { ThemeSwitcher } from "./theme-switcher";
import { CodeBlock } from "./code-block";
import { withImports } from "../registry/example-imports";
import { Eye, Code2, Copy, Check, Info } from "lucide-react";

export interface ComponentPreviewProps {
  children?: React.ReactNode;
  code: string;
  defaultTheme?: string;
  align?: "center" | "start";
  style?: React.CSSProperties;
  /** Optional title or filename for code view */
  filename?: string;
  /** Whether to show theme switcher */
  showThemeSwitcher?: boolean;
  /** Whether to show RTL toggle button (default: false) */
  showRtlToggle?: boolean;
  /** Default RTL state */
  defaultRtl?: boolean;
}

/** Helper to observe the docs layout dark/light mode */
function useDocsMode(): "light" | "dark" {
  const [mode, setMode] = useState<"light" | "dark">(() => {
    if (typeof document !== "undefined") {
      const attr = document.documentElement.getAttribute("data-docs-theme");
      if (attr === "dark" || attr === "light") return attr;
    }
    return "light";
  });

  useEffect(() => {
    const update = () => {
      const attr = document.documentElement.getAttribute("data-docs-theme");
      if (attr === "dark" || attr === "light") setMode(attr);
    };

    update();

    const observer = new MutationObserver(update);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-docs-theme"],
    });

    return () => observer.disconnect();
  }, []);

  return mode;
}

export const ComponentPreview: React.FC<ComponentPreviewProps> = ({
  children,
  code: example,
  defaultTheme,
  align = "center",
  style,
  showThemeSwitcher = true,
  showRtlToggle = false,
  defaultRtl = false,
}) => {
  const docsMode = useDocsMode();
  const code = useMemo(() => withImports(example), [example]);
  // Automatically choose dark default theme (midnight) in dark mode, light (sky) in light mode
  const resolvedDefault =
    defaultTheme || (docsMode === "dark" ? "midnight" : "sky");

  const [selectedTheme, setSelectedTheme] = useState<string | null>(null);
  const [viewport, setViewport] = useState<ViewportMode>("desktop");
  const [tab, setTab] = useState<"preview" | "code">("preview");
  const [isRtl, setIsRtl] = useState(defaultRtl);
  const [copied, setCopied] = useState(false);
  const [showAiNotice, setShowAiNotice] = useState(false);

  // Active theme is user selection if chosen, or resolved default from docs mode
  const activeTheme = selectedTheme || resolvedDefault;

  const vpWidth = viewport === "mobile" ? "375px" : "100%";

  const handleCopy = async (e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* noop */
    }
  };

  return (
    <div className="sora-preview-card" style={style}>
      {/* ─── PREVIEW TOOLBAR ─── */}
      <div className="sora-preview-toolbar">
        {/* Left: View Mode Tabs */}
        <div className="sora-preview-tabs-group" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={tab === "preview"}
            className={`sora-preview-tab-btn${tab === "preview" ? " active" : ""}`}
            onClick={() => setTab("preview")}
            title="Preview"
          >
            <Eye size={13} />
            <span>Preview</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === "code"}
            className={`sora-preview-tab-btn${tab === "code" ? " active" : ""}`}
            onClick={() => setTab("code")}
            title="Code"
          >
            <Code2 size={13} />
            <span>Code</span>
          </button>
        </div>

        {/* Center: Viewport Switcher */}
        <div className="sora-preview-toolbar-center">
          {tab === "preview" && (
            <ViewportSwitcher value={viewport} onChange={setViewport} />
          )}
        </div>

        {/* Right: Controls & Copy */}
        <div className="sora-preview-toolbar-right">
          {/* LTR / RTL Direction Toggle (Only shown when showRtlToggle is true) */}
          {showRtlToggle && (
            <button
              type="button"
              className={`sora-preview-dir-btn${isRtl ? " is-rtl" : ""}`}
              onClick={() => setIsRtl((prev) => !prev)}
              title={
                isRtl
                  ? "Switch to Left-to-Right (LTR)"
                  : "Switch to Right-to-Left (RTL)"
              }
              aria-label="Toggle Direction LTR / RTL"
            >
              <span>{isRtl ? "RTL" : "LTR"}</span>
            </button>
          )}

          {/* Theme Scope Selector */}
          {showThemeSwitcher && (
            <div className="sora-preview-theme-wrap">
              <ThemeSwitcher
                value={activeTheme}
                onChange={(th) => setSelectedTheme(th)}
              />
            </div>
          )}

          {/* Quick Copy Code Button */}
          <button
            type="button"
            className={`sora-preview-copy-btn${copied ? " copied" : ""}`}
            onClick={handleCopy}
            title={copied ? "Copied" : "Copy code"}
            aria-label="Copy Code"
          >
            {copied ? (
              <>
                <Check size={13} />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy size={13} />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* ─── PREVIEW CANVAS & CODE BLOCK (always rendered, toggled via CSS) ─── */}
      <div className="sora-preview-body">
        {/* Preview canvas — always in DOM to hold the card height */}
        <div
          className="sora-preview-canvas-wrapper"
          aria-hidden={tab !== "preview"}
          style={{ visibility: tab === "preview" ? "visible" : "hidden" }}
        >
          <div
            className="sora-preview-viewport-box"
            style={{
              width: vpWidth,
              transition: "width 200ms ease-out",
            }}
          >
            <ThemeScope
              theme={activeTheme as Parameters<typeof ThemeScope>[0]["theme"]}
            >
              <div
                dir={isRtl ? "rtl" : "ltr"}
                className="sora-preview-canvas-inner"
                style={{
                  justifyContent: align === "center" ? "center" : "flex-start",
                  alignItems: align === "center" ? "center" : "flex-start",
                }}
              >
                {/* Floating RTL Disclaimer */}
                {isRtl && (
                  <div className="sora-rtl-disclaimer-badge">
                    <button
                      type="button"
                      onClick={() => setShowAiNotice((v) => !v)}
                      onMouseEnter={() => setShowAiNotice(true)}
                      aria-label="About this translation"
                      className="sora-rtl-info-icon"
                      title="About this translation"
                    >
                      <Info size={12} />
                    </button>
                    {showAiNotice && (
                      <div
                        onMouseLeave={() => setShowAiNotice(false)}
                        className="sora-rtl-disclaimer-popup"
                      >
                        <div className="sora-rtl-popup-title">
                          <span>Machine-translated text</span>
                        </div>
                        <p>
                          These strings only show how the layout mirrors. Do not
                          reuse them.
                        </p>
                      </div>
                    )}
                  </div>
                )}

                {/* Render Component Content */}
                <div className="sora-preview-rendered-content">{children}</div>
              </div>
            </ThemeScope>
          </div>
        </div>

        {/* Code pane — absolutely overlaid on top of the preview area */}
        {tab === "code" && (
          <div className="sora-preview-code-pane">
            <CodeBlock code={code} language="tsx" hideHeader={true} />
          </div>
        )}
      </div>
    </div>
  );
};
