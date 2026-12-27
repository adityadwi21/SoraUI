import { act, createElement, Fragment, type ReactNode } from "react";
import { hydrateRoot } from "react-dom/client";
import { renderToString } from "react-dom/server";

/**
 * Turns the output of a React example into HTML that people can copy: readable
 * ids, one element per line, and native elements in place of the parts that
 * React runs with JavaScript.
 */

/** React keeps these in step with JavaScript, the browser does it by itself. */
function toNativeElements(root: HTMLElement) {
  const doc = root.ownerDocument;

  for (const box of root.querySelectorAll(
    ".sora-checkbox__box, .sora-radio-item__circle",
  )) {
    box.replaceChildren();
    box.className = box.classList[0]!;
  }

  for (const button of root.querySelectorAll("button.sora-switch")) {
    const input = doc.createElement("input");
    input.type = "checkbox";
    for (const { name, value } of button.attributes)
      if (name !== "type" && name !== "aria-checked")
        input.setAttribute(name, value);
    input.classList.remove("sora-switch--checked", "sora-switch--disabled");
    if (button.getAttribute("aria-checked") === "true")
      input.setAttribute("checked", "");
    button.replaceWith(input);
  }

  for (const accordion of root.querySelectorAll(".sora-accordion")) {
    const isSingle = accordion.getAttribute("type") === "single";
    accordion.removeAttribute("type");
    const group = accordion
      .querySelector(".sora-accordion__trigger")!
      .id.replace(/-trigger-.*/, "");
    for (const item of accordion.querySelectorAll(".sora-accordion__item")) {
      const details = doc.createElement("details");
      details.className = "sora-accordion__item";
      if (isSingle) details.setAttribute("name", group);
      if (item.getAttribute("data-state") === "open")
        details.setAttribute("open", "");
      const summary = doc.createElement("summary");
      summary.className = "sora-accordion__trigger";
      summary.append(
        ...item.querySelector(".sora-accordion__trigger")!.childNodes,
      );
      details.append(summary, item.querySelector(".sora-accordion__body")!);
      item.replaceWith(details);
    }
  }
}

/** `:R3:` becomes `field-radio-1`. */
function nameIds(html: string, prefix: string): string {
  const names = new Map<string, string>();
  return html.replace(/:[rR]\w*:/g, (id) => {
    if (!names.has(id)) names.set(id, `${prefix}-${names.size + 1}`);
    return names.get(id)!;
  });
}

function cleanAttributes(root: HTMLElement) {
  for (const el of root.querySelectorAll("*")) {
    if (el.localName === "svg") {
      el.removeAttribute("xmlns");
      for (const name of [...el.classList])
        if (name.startsWith("lucide")) el.classList.remove(name);
      if (!el.classList.length) el.removeAttribute("class");
    }
    const style = el.getAttribute("style");
    if (style)
      el.setAttribute(
        "style",
        style
          .replace(/;$/, "")
          .replace(/;(?=\S)/g, "; ")
          .replace(/([\w-]):(?=\S)/g, "$1: "),
      );
  }
}

const BOOLEAN =
  /^(checked|data-sora-tabs|disabled|hidden|multiple|open|popover|readonly|required|selected)$/;
const VOID = /^(br|col|hr|img|input|source)$/;
const escape = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function openTag(el: Element, indent: string): string {
  const attributes = [...el.attributes].map(({ name, value }) =>
    BOOLEAN.test(name)
      ? name
      : `${name}="${value.replace(/&/g, "&amp;").replace(/"/g, "&quot;")}"`,
  );
  const line = `<${[el.localName, ...attributes].join(" ")}>`;
  if (indent.length + line.length <= 80 || attributes.length < 2) return line;
  return `<${el.localName}\n${attributes.map((a) => `${indent}  ${a}\n`).join("")}${indent}>`;
}

/** Whether line breaks between the children of this element change nothing. */
const isInline = (el: Element) =>
  /^(p|a|span|code|pre|textarea|strong|em|h[1-6]|li|td|th|label|kbd|option|figcaption|caption|blockquote|small)$/.test(
    el.localName,
  );

function print(node: Node, indent: string): string {
  if (node.nodeType === 3) return escape(node.textContent!);
  const el = node as Element;
  if (el.localName === "svg" || el.localName === "path") return inline(el);
  const tag = openTag(el, indent);
  if (VOID.test(el.localName)) return tag;
  const end = `</${el.localName}>`;
  const children = [...el.childNodes];
  if (!children.length) return tag + end;

  const text = children.some((child) => child.nodeType === 3);
  const flat = children.map(inline).join("");
  // Text next to elements keeps its spaces, except in our own flex boxes
  const isFlex = /^(button|summary)$/.test(el.localName);
  if (el.localName === "pre" || el.localName === "textarea" || !isFlex) {
    if (
      el.localName === "pre" ||
      el.localName === "textarea" ||
      (text && children.length > 1) ||
      (isInline(el) &&
        !flat.includes("<svg") &&
        !/<(div|ul|input|label)/.test(flat) &&
        children.length > 1)
    )
      return tag + flat + end;
  }
  if (children.length === 1 && text) {
    const oneLine = tag + flat + end;
    if (!tag.includes("\n") && indent.length + oneLine.length <= 80)
      return oneLine;
  }
  const inner = `${indent}  `;
  const lines = children
    .map((child) =>
      child.nodeType === 3 ? print(child, inner).trim() : print(child, inner),
    )
    .filter(Boolean)
    .map((line) => inner + line);
  return `${tag}\n${lines.join("\n")}\n${indent}${end}`;
}

function inline(node: Node): string {
  if (node.nodeType === 3) return escape(node.textContent!);
  const el = node as Element;
  const tag = openTag(el, "").replace(/\n\s*/g, " ").replace(/" >$/, '">');
  return VOID.test(el.localName)
    ? tag
    : `${tag}${[...el.childNodes].map(inline).join("")}</${el.localName}>`;
}

/** Components whose panels, options or state need the React version. */
const REACT_ONLY =
  /<(Attachment|Calendar|Combobox|Command\w*|ContextMenu|DatePicker|HoverCard|Select|Slider(?=[^>]*orientation)|Toggle\w*|Tooltip)\b/;

/** State or a handler means that the markup alone does not do the job. */
const HAS_LOGIC = /\buse[A-Z]\w*\(|\bon(?!Submit)[A-Z]\w*=/;

const PANEL =
  ".sora-dialog__content, .sora-alert-dialog__content, .sora-drawer__content, .sora-popover__content, .sora-dropdown__content";

class ReactOnly extends Error {}

const click = (el: Element) => act(async () => (el as HTMLElement).click());
const findPanel = () => document.querySelector(PANEL);

/** The position that React calculates. html.js does that in the page. */
const POSITION =
  /(?:^|;)\s*(position|top|left|z-index|min-width|max-height|visibility|opacity|pointer-events|--sora-available-height)\s*:[^;]*/g;

/**
 * Opens every dialog, popover and menu of a rendered example and adds it to
 * `copy` as an element that the browser opens.
 */
async function addPanels(live: HTMLElement, copy: HTMLElement) {
  const buttons = [...live.querySelectorAll("button")];
  const copies = [...copy.querySelectorAll("button")];
  const scope = copy.querySelector(":scope > [dir]:only-child") ?? copy;
  let count = 0;

  for (const [index, button] of buttons.entries()) {
    if (button.disabled || button.type === "submit") continue;
    if (/tab|switch/.test(button.getAttribute("role") ?? "")) continue;
    if (button.matches(".sora-accordion__trigger, [data-state]")) continue;
    const before = live.innerHTML;
    await click(button);
    const panel = findPanel();
    if (!panel) {
      // A button that does something else than open a panel
      if (live.innerHTML !== before) throw new ReactOnly();
      continue;
    }

    const kind = panel.classList[0]!.replace(/^sora-|__content$/g, "");
    const id = `:Rpanel${++count}:`;
    const trigger = copies[index]!;
    trigger.removeAttribute("aria-expanded");
    trigger.removeAttribute("aria-controls");
    const { attributes } = panel;
    const element = document.createElement(
      /popover|dropdown/.test(kind) ? "div" : "dialog",
    );
    element.id = id;
    for (const name of ["role", "aria-labelledby", "aria-describedby", "dir"]) {
      const value = attributes.getNamedItem(name)?.value;
      if (
        value &&
        !(
          name === "role" &&
          value === "dialog" &&
          element.localName === "dialog"
        )
      )
        element.setAttribute(name, value);
    }
    const [, placement] =
      /__content--((?:top|bottom|left|right)(?:-\w+)?)$/.exec(
        [...panel.classList].find((name) =>
          /--(top|bottom|left|right)/.test(name),
        ) ?? "",
      ) ?? [];
    element.className = panel.className;
    const style = (panel.getAttribute("style") ?? "")
      .replace(POSITION, "")
      .replace(/^[;\s]+/, "");
    if (element.localName === "dialog") {
      trigger.removeAttribute("aria-haspopup");
      trigger.setAttribute("commandfor", id);
      trigger.setAttribute("command", "show-modal");
      if (kind !== "alert-dialog") element.setAttribute("closedby", "any");
      const size = attributes.getNamedItem("data-size")?.value;
      if (size) element.setAttribute("data-size", size);
    } else {
      element.setAttribute("popover", "");
      trigger.setAttribute("popovertarget", id);
      element.classList.remove(`sora-${kind}__content--${placement}`);
      const [side, align = "center"] = (placement ?? "bottom-start").split("-");
      if (side === "left" || side === "right") throw new ReactOnly();
      if (side === "top") element.dataset.side = side;
      if (align !== "start") element.dataset.align = align;
    }
    if (style.trim()) element.setAttribute("style", style);
    element.append(
      ...[...panel.childNodes].map((node) => node.cloneNode(true)),
    );

    // Which buttons close the panel? In a menu, every item does.
    const total = panel.querySelectorAll("button").length;
    const inner = element.querySelectorAll("button");
    for (let i = 0; i < total; i++) {
      if (kind === "dropdown") {
        if (
          inner[i]!.getAttribute("role") !== "menuitem" ||
          inner[i]!.hasAttribute("aria-haspopup")
        )
          throw new ReactOnly();
        continue;
      }
      if (!findPanel()) await click(button);
      const candidate = findPanel()!.querySelectorAll("button")[i]!;
      if (candidate.disabled || candidate.type === "submit") continue;
      const html = findPanel()!.innerHTML;
      await click(candidate);
      const after = findPanel();
      if (after) {
        if (
          after.innerHTML !== html ||
          document.querySelectorAll(PANEL).length > 1
        )
          throw new ReactOnly();
        continue;
      }
      if (element.localName === "dialog") {
        inner[i]!.setAttribute("commandfor", id);
        inner[i]!.setAttribute("command", "close");
      } else {
        inner[i]!.setAttribute("popovertarget", id);
        inner[i]!.setAttribute("popovertargetaction", "hide");
      }
    }
    if (findPanel())
      await act(async () => {
        const target = document.activeElement ?? document.body;
        target.dispatchEvent(
          new KeyboardEvent("keydown", { key: "Escape", bubbles: true }),
        );
      });
    if (findPanel()) throw new Error(`${id} stays open`);
    scope.append(element);
  }
}

/** React only renders the open panel; HTML needs all, with the rest hidden. */
async function addTabPanels(live: HTMLElement, copy: HTMLElement) {
  const lists = [...copy.querySelectorAll('[role="tablist"]')];
  for (const [index, list] of [
    ...live.querySelectorAll('[role="tablist"]'),
  ].entries()) {
    const target = lists[index]!;
    target.setAttribute("data-sora-tabs", "");
    target.parentElement!.querySelector('[role="tabpanel"]')?.remove();
    const tabs = [...list.querySelectorAll<HTMLButtonElement>("[role=tab]")];
    const initial = tabs.find(
      (t) => t.getAttribute("aria-selected") === "true",
    );
    for (const [i, tab] of tabs.entries()) {
      if (tab.disabled) {
        target.children[i]!.removeAttribute("aria-controls");
        continue;
      }
      await click(tab);
      const current = live.querySelectorAll('[role="tablist"]')[index]!;
      const panel = current
        .parentElement!.querySelector('[role="tabpanel"]')!
        .cloneNode(true) as HTMLElement;
      if (tab !== initial) panel.hidden = true;
      target.parentElement!.append(panel);
    }
  }
}

/** <details> in place of Collapsible. Its button has to come first. */
async function addCollapsibles(live: HTMLElement, copy: HTMLElement) {
  if (!live.querySelector(".sora-collapsible")) return;
  const wasOpen = new Map<Element, boolean>();
  for (;;) {
    for (const el of live.querySelectorAll(".sora-collapsible"))
      if (!wasOpen.has(el))
        wasOpen.set(el, el.getAttribute("data-state") === "open");
    const closed = live.querySelector(
      '.sora-collapsible[data-state="closed"] [aria-expanded="false"]',
    );
    if (!closed) break;
    await click(closed);
  }
  copy.replaceChildren(...[...live.childNodes].map((n) => n.cloneNode(true)));
  const open = [...live.querySelectorAll(".sora-collapsible")].map((el) =>
    wasOpen.get(el)!,
  );
  // From the inside out, so that the outer ones copy finished children
  const copies = [...copy.querySelectorAll(".sora-collapsible")];
  for (let i = copies.length - 1; i >= 0; i--) {
    const el = copies[i]!;
    const [button, ...rest] = el.children;
    if (!button!.matches("button[aria-expanded]")) throw new ReactOnly();
    const details = document.createElement("details");
    for (const { name, value } of el.attributes)
      if (name !== "data-state") details.setAttribute(name, value);
    if (open[i]) details.setAttribute("open", "");
    const summary = document.createElement("summary");
    for (const { name, value } of button!.attributes)
      if (!/^(type|aria-expanded|data-state)$/.test(name))
        summary.setAttribute(name, value);
    summary.append(...button!.childNodes);
    for (const content of rest) content.removeAttribute("data-state");
    details.append(summary, ...rest);
    el.replaceWith(details);
  }
}

function addRangeInputs(root: HTMLElement, code: string) {
  for (const slider of root.querySelectorAll(".sora-slider")) {
    const thumbs = slider.querySelectorAll("[role=slider]");
    if (thumbs.length > 1) throw new ReactOnly();
    const input = document.createElement("input");
    const set = (name: string, value: string | null | undefined) =>
      value && input.setAttribute(name, value);
    set("type", "range");
    set("class", "sora-slider");
    for (const name of ["id", "aria-label", "aria-labelledby"])
      set(name, thumbs[0]!.getAttribute(name));
    set("min", thumbs[0]!.getAttribute("aria-valuemin"));
    set("max", thumbs[0]!.getAttribute("aria-valuemax"));
    set("step", /step=\{(\d+)\}/.exec(code)?.[1]);
    set("value", thumbs[0]!.getAttribute("aria-valuenow"));
    set("style", slider.getAttribute("style"));
    if (slider.classList.contains("sora-slider--disabled"))
      input.setAttribute("disabled", "");
    slider.replaceWith(input);
  }
}

/** The example as HTML, or null when it only works with React. */
export async function reactToHtml(
  render: () => ReactNode,
  code: string,
  /** Starts every id, so that examples can stand on one page. */
  prefix: string,
): Promise<string | null> {
  if (REACT_ONLY.test(code) || HAS_LOGIC.test(code)) return null;
  const element = createElement(Fragment, null, render());
  const live = document.createElement("div");
  live.innerHTML = renderToString(element);
  const copy = live.cloneNode(true) as HTMLElement;
  document.body.append(live);
  const app = await act(async () => hydrateRoot(live, element));
  try {
    await addPanels(live, copy);
    await addTabPanels(live, copy);
    await addCollapsibles(live, copy);
    addRangeInputs(copy, code);
  } catch (error) {
    if (error instanceof ReactOnly) return null;
    throw error;
  } finally {
    await act(async () => app.unmount());
    live.remove();
  }

  const root = document.createElement("div");
  root.innerHTML = nameIds(copy.innerHTML.replace(/<!--.*?-->/g, ""), prefix);
  toNativeElements(root);
  cleanAttributes(root);
  return `${[...root.childNodes].map((node) => print(node, "")).join("\n")}\n`;
}
