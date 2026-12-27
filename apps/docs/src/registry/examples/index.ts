import { createElement, type ComponentType } from "react";
import type { DocExample } from "../types";

/**
 * Each example is a real file in this folder. The docs render that file and
 * show its source, so the code people copy is the code they see running.
 *
 * To add one, create <component>/<name>.tsx with a default export and list it
 * here: [file name, title, description].
 */
const EXAMPLES: Record<string, [string, string, string?][]> = {
  attachment: [["states", "States"]],
  avatar: [
    ["badge", "Badge"],
    ["group", "Group", "`max` folds the rest into a count."],
    ["shape", "Shape"],
  ],
  badge: [
    ["with-icon", "With icon"],
    ["with-spinner", "With spinner"],
    ["link", "Link", "`asChild` turns the badge into a link."],
    [
      "removable",
      "Removable",
      "`onRemove` adds a remove button, which suits filters.",
    ],
    [
      "custom-color",
      "Custom colors",
      'Pass any CSS color with `variant="custom"`.',
    ],
  ],
  breadcrumb: [
    [
      "separator",
      "Custom separator",
      "Pass any icon or text to `BreadcrumbSeparator`.",
    ],
    ["collapsed", "Collapsed", "Move the middle of a long path into a menu."],
  ],
  button: [
    ["size", "Size", "`size` goes from `sm` to `lg`."],
    [
      "icon",
      "Icon",
      'Use `size="icon"` for a square button, and give it an `aria-label`.',
    ],
    ["with-icon", "With icon", "Put the icon before or after the text."],
    ["loading", "Loading", "`loading` shows a spinner and blocks clicks."],
    ["group", "Button group", "`ButtonGroup` joins related actions."],
    ["as-child", "As a link", "`asChild` gives a link the look of a button."],
  ],
  calendar: [
    ["range", "Range"],
    [
      "month-year",
      "Month and year selector",
      "Useful for dates far away, such as a birthday.",
    ],
    [
      "booked",
      "Booked dates",
      "`disabled` takes a date, a list or a function.",
    ],
    ["presets", "Presets"],
    ["week-numbers", "Week numbers", "Weeks start on Monday here."],
    ["persian", "Persian calendar"],
  ],
  card: [
    ["login", "Login form"],
    ["small", "Small", '`size="sm"` tightens the spacing.'],
    ["list", "With a list"],
  ],
  checkbox: [
    ["description", "With description"],
    ["disabled", "Disabled"],
    [
      "group",
      "Group with select all",
      'The parent is `"indeterminate"` while only some are checked.',
    ],
  ],
  collapsible: [
    ["controlled", "Controlled", "Show a few items, and the rest on request."],
    ["settings", "Settings panel"],
  ],
  combobox: [
    ["clearable", "Clear button"],
    ["descriptions", "Descriptions", "Each option can have a second line."],
    [
      "multiple",
      "Multiple",
      "`multiple` keeps a list, shown as chips you can remove.",
    ],
    ["groups", "Groups", "Compose the parts yourself to group the options."],
    ["disabled", "Disabled"],
  ],
  "command-palette": [
    [
      "shortcut",
      "Keyboard shortcut",
      "Open it with Ctrl + J, or Command + J on a Mac.",
    ],
  ],
  "context-menu": [["icons", "Icons and disabled item"]],
  "data-table": [
    [
      "custom-cells",
      "Cell formatting",
      "`cell` renders a value your way, such as a badge or money.",
    ],
    ["selection", "Row selection"],
    [
      "row-actions",
      "Row actions",
      "A column without `accessorKey` can hold a menu.",
    ],
    ["pagination", "Pagination", "`pageSize` sets how many rows a page holds."],
  ],
  "date-picker": [
    ["birthday", "Date of birth", "`maxDate` rules out days in the future."],
    [
      "range",
      "Start and end",
      "Two pickers, where the end cannot be before the start.",
    ],
    [
      "format",
      "Custom format",
      "`formatDate` decides how the date reads in the field.",
    ],
  ],
  dialog: [
    ["form", "With form"],
    [
      "scrollable",
      "Scrollable content",
      "The title and buttons stay in view while the text scrolls.",
    ],
    [
      "controlled",
      "Controlled",
      "Close the dialog from your own code, for example after a request.",
    ],
  ],
  drawer: [
    ["sides", "Sides", "`side` sets the edge it slides in from."],
    ["goal", "With actions", "Put the main action in the footer."],
  ],
  dropdown: [
    ["icons", "Icons and labels"],
    ["destructive", "Destructive and disabled"],
    ["avatar", "Avatar trigger"],
  ],
  "file-uploader": [
    [
      "images",
      "Images only",
      "Limit the type and the size. Files over the limit are turned down.",
    ],
    ["disabled", "Disabled"],
  ],
  "hover-card": [
    ["profile", "Profile"],
    ["delay", "Delays", "`openDelay` and `closeDelay` are in milliseconds."],
  ],
  input: [
    [
      "field",
      "With label and help text",
      "Point `aria-describedby` at the help text so screen readers read it.",
    ],
    ["disabled", "Disabled"],
    [
      "invalid",
      "Invalid",
      "`errorMessage` marks the field and says what to fix.",
    ],
    ["file", "File"],
    ["with-button", "With button"],
    ["form", "Form"],
  ],
  "input-otp": [
    ["four-digits", "Four digits"],
    ["controlled", "Controlled"],
    ["form", "Form"],
    ["disabled", "Disabled"],
  ],
  menubar: [
    ["icons", "Icons and separator"],
    ["disabled", "Disabled item"],
  ],
  "navigation-menu": [["links", "With links"]],
  "number-input": [
    ["field", "With label"],
    ["decimal", "Decimal steps"],
  ],
  pagination: [
    ["ellipsis", "Many pages", "Skip the middle with `PaginationEllipsis`."],
    ["rows-per-page", "With rows per page"],
  ],
  popover: [
    ["align", "Align", "`placement` sets the side and the alignment."],
    [
      "form",
      "With form",
      "`trapFocus` keeps the keyboard inside while it is open.",
    ],
  ],
  progress: [
    ["label", "With label"],
    ["controlled", "Controlled"],
  ],
  "radio-group": [
    ["description", "With descriptions"],
    [
      "choice-card",
      "Choice cards",
      "The whole card is the label, so a click anywhere selects it.",
    ],
    ["horizontal", "Horizontal"],
    ["disabled", "Disabled", "Disable one option, or the whole group."],
  ],
  select: [["scrollable", "Scrollable", "Long lists scroll inside the menu."]],
  separator: [
    ["menu", "Menu", "Vertical separators between short descriptions."],
    ["list", "List"],
  ],
  skeleton: [
    ["avatar", "Avatar"],
    ["text", "Text"],
    ["form", "Form"],
    ["table", "Table"],
  ],
  slider: [
    ["controlled", "Controlled", "Show the value next to the label."],
    ["steps", "Steps", "`step` sets the distance between values."],
    ["disabled", "Disabled"],
  ],
  statistic: [
    ["affixes", "Prefix and suffix"],
    [
      "card",
      "Cards in a grid",
      "Each statistic is its own card, so a grid is enough.",
    ],
  ],
  stepper: [
    ["vertical", "Vertical"],
    ["controlled", "With buttons"],
  ],
  switch: [
    ["description", "With description"],
    ["controlled", "Controlled"],
    ["disabled", "Disabled"],
  ],
  tabs: [
    ["vertical", "Vertical"],
    ["disabled", "Disabled"],
    ["icons", "Icons"],
  ],
  textarea: [
    ["field", "With label and help text"],
    ["disabled", "Disabled"],
    ["invalid", "Invalid"],
    ["with-button", "With button"],
  ],
  timeline: [["with-badges", "With badges"]],
  toast: [
    ["variants", "Variants"],
    [
      "action",
      "With action",
      "Pass a button as `action`, and use the returned id to dismiss the toast.",
    ],
  ],
  tooltip: [
    ["side", "Side", "Set `placement` on the content."],
    [
      "icon-button",
      "Icon button with shortcut",
      "The button still needs its own `aria-label`.",
    ],
    [
      "disabled-button",
      "Disabled button",
      "A disabled button gets no focus or hover, so put the trigger around it.",
    ],
  ],
  "tree-view": [
    [
      "select",
      "Selecting a node",
      "`onSelectNode` gets the node that was clicked.",
    ],
  ],
  typography: [
    ["article", "Article"],
    [
      "semantic-tag",
      "Tag and style",
      "`as` sets the HTML tag, and `variant` sets the look.",
    ],
  ],
};

const components = import.meta.glob<ComponentType>("./*/*.tsx", {
  eager: true,
  import: "default",
});
const sources = import.meta.glob<string>("./*/*.tsx", {
  eager: true,
  query: "?raw",
  import: "default",
});

export function getExamples(componentId: string): DocExample[] {
  return (EXAMPLES[componentId] ?? []).map(([name, title, description]) => {
    const file = `./${componentId}/${name}.tsx`;
    const Example = components[file];
    const code = sources[file];
    if (!Example || !code) throw new Error(`Example not found: ${file}`);
    return {
      id: name,
      title,
      ...(description && { description }),
      code: code.trimEnd(),
      render: () => createElement(Example),
    };
  });
}

/** Every example file, for the test that checks none is left out. */
export const EXAMPLE_FILES = Object.keys(components);
