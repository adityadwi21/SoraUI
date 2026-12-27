import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@soraui/react";
import { CodeBlock } from "../../components/code-block";

export interface TailwindPageProps {
  onNavigate?: (path: string) => void;
}

const Section: React.FC<{
  id: string;
  title: string;
  children: React.ReactNode;
}> = ({ id, title, children }) => (
  <section className="docs-intro-section">
    <h2 id={id} className="docs-intro-h2">
      <span>{title}</span>
      <a href={`#${id}`} className="docs-intro-anchor" aria-hidden>
        #
      </a>
    </h2>
    {children}
  </section>
);

export const TailwindPage: React.FC<TailwindPageProps> = ({ onNavigate }) => {
  const go = (path: string) => onNavigate?.(path);

  return (
    <article className="docs-page sora-intro-manifesto">
      <header className="docs-intro-header">
        <div className="docs-intro-header-top">
          <h1 className="docs-intro-title">Tailwind CSS</h1>
        </div>
        <p className="docs-intro-lead">
          Restyle SoraUI components with Tailwind classes. This is optional:
          without Tailwind there is nothing to install or change.
        </p>
      </header>

      <Section id="setup" title="Set up Tailwind v4">
        <p>
          Import <code>tailwind.css</code> in the same CSS file as Tailwind,
          together with a theme:
        </p>
        <CodeBlock
          language="css"
          filename="app.css"
          code={`@import "tailwindcss";
@import "@soraui/react/tailwind.css";
@import "@soraui/core/theme/presets/sky.css";`}
        />
        <p>
          It replaces <code>@soraui/react/styles</code>. Remove that import if
          you have it, and those of single components such as{" "}
          <code>styles/button.css</code>, also from your JavaScript files.
          Loaded on its own, it beats the Tailwind classes again.
        </p>
        <p>
          <code>soraui init</code> writes the right import by itself when the
          project uses Tailwind v4. Import the{" "}
          <code>styles/sora-theme.css</code> it creates in the same CSS file as
          Tailwind.
        </p>
      </Section>

      <Section id="classes" title="Change a component with classes">
        <p>
          Every Tailwind class wins over the component&apos;s own style, and so
          do variants such as <code>hover:</code> and <code>md:</code>.
        </p>
        <CodeBlock
          language="tsx"
          code={`<Button className="rounded-full bg-emerald-600 px-8 hover:bg-emerald-700">
  Save
</Button>`}
        />
        <p>
          Some blocks, page templates and floating panels set part of their
          layout with inline styles, which no class can override. Use the{" "}
          <code>style</code> prop there, or Tailwind&apos;s important modifier,
          as in <code>w-96!</code>.
        </p>
      </Section>

      <Section id="theme-classes" title="Use the theme in your own markup">
        <p>
          The colors and the radius of the SoraUI theme are Tailwind classes
          too. They change with the theme, also inside a <code>ThemeScope</code>
          .
        </p>
        <CodeBlock
          language="tsx"
          code={`<div className="rounded-lg border border-border bg-card p-6 text-card-foreground">
  <p className="text-muted-foreground">Due on 14 January</p>
  <strong className="text-primary">Rp 2.450.000</strong>
</div>`}
        />
        <p>
          Colors: <code>background</code>, <code>foreground</code>,{" "}
          <code>card</code>, <code>popover</code>, <code>primary</code>,{" "}
          <code>secondary</code>, <code>muted</code>, <code>accent</code>,{" "}
          <code>destructive</code>, <code>success</code>, <code>warning</code>,{" "}
          <code>border</code>, <code>input</code> and <code>ring</code>. From{" "}
          <code>card</code> to <code>warning</code> each has a{" "}
          <code>-foreground</code> color for the text on it.
        </p>
        <p>
          <code>rounded-sm</code> to <code>rounded-xl</code> follow{" "}
          <code>--ui-radius</code>. The built-in themes set it to 0.5rem, which
          gives the same sizes as plain Tailwind.
        </p>
        <p>
          If your project defines the same names, for example from shadcn/ui,
          the <code>@theme</code> that comes last wins. Put yours after the
          SoraUI import to keep it.
        </p>
      </Section>

      <Section id="dark-mode" title="Dark mode">
        <p>
          Theme classes switch by themselves. To make Tailwind&apos;s{" "}
          <code>dark:</code> follow the mode of <code>ThemeProvider</code>{" "}
          instead of the operating system, add:
        </p>
        <CodeBlock
          language="css"
          filename="app.css"
          code={`@custom-variant dark (&:where([data-mode="dark"], [data-mode="dark"] *));`}
        />
      </Section>

      <Section id="tailwind-v3" title="Tailwind v3">
        <p>
          Version 3 cannot read <code>tailwind.css</code>. Import the normal
          stylesheet before Tailwind, so that a class wins over a component
          style of the same weight:
        </p>
        <CodeBlock
          language="css"
          filename="app.css"
          code={`@import "@soraui/react/styles.css";
@import "@soraui/core/theme/presets/sky.css";
@tailwind base;
@tailwind components;
@tailwind utilities;`}
        />
        <p>
          A few component styles still weigh more than one class. Put{" "}
          <code>!</code> in front of the class there, as in{" "}
          <code>!bg-red-500</code>. For theme colors, add the ones you need to{" "}
          <code>tailwind.config.js</code>:
        </p>
        <CodeBlock
          language="js"
          filename="tailwind.config.js"
          code={`export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "var(--ui-primary)",
        "muted-foreground": "var(--ui-muted-foreground)",
      },
    },
  },
};`}
        />
      </Section>

      <Section id="without-tailwind" title="Without Tailwind">
        <p>
          Import <code>@soraui/react/styles</code> and use your own CSS, the{" "}
          <code>style</code> prop or the theme variables.
        </p>
        <Button variant="outline" onClick={() => go("/docs/theming")}>
          Read about theming
        </Button>
      </Section>

      <nav className="docs-intro-pagination" aria-label="Pagination">
        <button
          type="button"
          className="docs-intro-pagination-btn prev"
          onClick={() => go("/docs/theming")}
        >
          <ChevronLeft size={16} />
          <div className="docs-intro-pagination-text">
            <span className="docs-intro-pagination-label">Previous</span>
            <span className="docs-intro-pagination-title">Theming</span>
          </div>
        </button>
        <button
          type="button"
          className="docs-intro-pagination-btn next"
          onClick={() => go("/docs/cli")}
        >
          <div
            className="docs-intro-pagination-text"
            style={{ textAlign: "right" }}
          >
            <span className="docs-intro-pagination-label">Next</span>
            <span className="docs-intro-pagination-title">CLI</span>
          </div>
          <ChevronRight size={16} />
        </button>
      </nav>
    </article>
  );
};
