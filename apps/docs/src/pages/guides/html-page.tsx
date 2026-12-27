import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@soraui/react";
import { CodeBlock } from "../../components/code-block";

export interface HtmlPageProps {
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

export const HtmlPage: React.FC<HtmlPageProps> = ({ onNavigate }) => {
  const go = (path: string) => onNavigate?.(path);

  return (
    <article className="docs-page sora-intro-manifesto">
      <header className="docs-intro-header">
        <div className="docs-intro-header-top">
          <h1 className="docs-intro-title">HTML and Blade</h1>
        </div>
        <p className="docs-intro-lead">
          Use SoraUI without React. Every language that makes web pages makes
          HTML, so the same markup works in Laravel, plain PHP, Django, Rails,
          Go, Vue and Svelte.
        </p>
      </header>

      <Section id="setup" title="Set up">
        <p>
          Put two stylesheets and one small script in the head of your page.
          There is nothing to build:
        </p>
        <CodeBlock
          language="html"
          code={`<!doctype html>
<html lang="en" data-theme="sky" data-mode="light">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@soraui/core/dist/theme/presets/sky.css">
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@soraui/react/dist/styles.css">
    <script src="https://cdn.jsdelivr.net/npm/@soraui/react/dist/html.js" defer></script>
    <style>
      body {
        background: var(--ui-background);
        color: var(--ui-foreground);
        font-family: system-ui, sans-serif;
      }
    </style>
  </head>
  <body>
    <button type="button" class="sora-button sora-button--primary sora-button--md">
      Save
    </button>
  </body>
</html>`}
        />
        <p>
          These links load the newest version. For a live site, add the version
          you tested, as in <code>@soraui/react@1.2.3</code>, or save the three
          files in your project. For another look, change the name of the theme
          in the link and in <code>data-theme</code>. For dark mode, set{" "}
          <code>data-mode</code> to <code>dark</code>.
        </p>
        <p>
          The script is 1.7 KB after compression. You only need it for dialogs,
          menus, popovers and tabs. To load less CSS, link the files of single
          components, such as <code>dist/styles/button.css</code>, instead of{" "}
          <code>styles.css</code>.
        </p>
      </Section>

      <Section id="copy" title="Copy a component">
        <p>
          Open a component, choose Code, then HTML or Blade. The page remembers
          your choice, and the preview then shows the HTML version too.
        </p>
        <Button
          variant="outline"
          onClick={() => go("/docs/components/base/button")}
        >
          Open the button examples
        </Button>
        <p>
          Give every <code>id</code> its own name when you use an example twice
          on a page, and change what points to it: <code>for</code>,{" "}
          <code>commandfor</code>, <code>popovertarget</code> and the{" "}
          <code>aria-</code> attributes. Form fields also need a{" "}
          <code>name</code> before a browser sends them.
        </p>
      </Section>

      <Section id="dialogs" title="Dialogs, sheets and drawers">
        <p>
          These are <code>&lt;dialog&gt;</code> elements. A button opens the one
          whose <code>id</code> it names. The browser keeps focus inside and
          closes it with Escape.
        </p>
        <CodeBlock
          language="html"
          code={`<button type="button" class="sora-button sora-button--primary sora-button--md"
  commandfor="terms" command="show-modal">Read the terms</button>

<dialog id="terms" class="sora-dialog__content" aria-labelledby="terms-title" closedby="any">
  <div class="sora-dialog__header">
    <h2 id="terms-title" class="sora-dialog__title">Terms</h2>
  </div>
  <p>Orders ship within two days.</p>
  <div class="sora-dialog__footer">
    <button type="button" class="sora-button sora-button--outline sora-button--md"
      commandfor="terms" command="close">Close</button>
  </div>
</dialog>`}
        />
        <p>
          <code>closedby="any"</code> also closes it with a click outside. Leave
          it out when people have to choose. From your own script, call{" "}
          <code>showModal()</code> and <code>close()</code> on the element.
        </p>
      </Section>

      <Section id="menus" title="Menus and popovers">
        <p>
          These use the <code>popover</code> attribute. The script places the
          panel next to its button and adds the arrow keys.
        </p>
        <CodeBlock
          language="html"
          code={`<button type="button" class="sora-button sora-button--outline sora-button--md"
  popovertarget="actions" aria-haspopup="menu">Actions</button>

<div id="actions" class="sora-dropdown__content" role="menu" popover data-align="end">
  <a role="menuitem" tabindex="-1" class="sora-dropdown__item" href="/orders/12/edit">Edit</a>
  <button type="button" role="menuitem" tabindex="-1" class="sora-dropdown__item">Duplicate</button>
</div>`}
        />
        <p>
          <code>data-align</code> takes <code>start</code>, <code>center</code>{" "}
          or <code>end</code>. <code>data-side="top"</code> opens it above the
          button.
        </p>
      </Section>

      <Section id="tabs" title="Tabs and accordions">
        <p>
          Tabs need <code>data-sora-tabs</code> on the list. Each tab names its
          panel in <code>aria-controls</code>, and every panel except the first
          one has <code>hidden</code>. Accordions are{" "}
          <code>&lt;details&gt;</code> elements and need no script. Those with
          the same <code>name</code> open one at a time.
        </p>
      </Section>

      <Section id="blade" title="Laravel Blade">
        <p>
          HTML examples work in a Blade view as they are. The Blade tab adds
          what Laravel needs: <code>@csrf</code> in forms, and in the examples
          for tables, fields and dialogs also loops, old input and validation
          messages.
        </p>
        <p>
          Put the links from above in your layout. To repeat a component with
          fewer words, save it as a Blade component of your own:
        </p>
        <CodeBlock
          language="html"
          filename="resources/views/components/button.blade.php"
          code={`@props(['variant' => 'primary', 'size' => 'md'])

<button {{ $attributes->merge([
  'type' => 'button',
  'class' => "sora-button sora-button--{$variant} sora-button--{$size}",
]) }}>
  {{ $slot }}
</button>`}
        />
        <CodeBlock
          language="html"
          code={`<x-button variant="outline" type="submit">Save</x-button>`}
        />
      </Section>

      <Section id="dynamic" title="Livewire, htmx and Turbo">
        <p>
          Markup that arrives after the page has loaded works right away. There
          is no function to call again.
        </p>
      </Section>

      <Section id="limits" title="What still needs React">
        <p>
          Calendar, date picker, combobox, data table, command palette, chart,
          toast, tooltip, submenus and a few others only exist for React. Their
          examples show React code only. For a select, a date or a number, use
          the browser&apos;s own field: <code>native-select</code>, or an{" "}
          <code>sora-input</code> with <code>type="date"</code> or{" "}
          <code>type="number"</code>.
        </p>
        <p>
          Menus and popovers need Chrome 114, Safari 17 or Firefox 125, or
          newer. In older browsers their panels stay visible on the page.
        </p>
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
          onClick={() => go("/docs/tailwind")}
        >
          <div
            className="docs-intro-pagination-text"
            style={{ textAlign: "right" }}
          >
            <span className="docs-intro-pagination-label">Next</span>
            <span className="docs-intro-pagination-title">Tailwind CSS</span>
          </div>
          <ChevronRight size={16} />
        </button>
      </nav>
    </article>
  );
};
