import { createElement, lazy, Suspense, type ComponentType } from "react";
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
    ["size", "Size"],
    ["dropdown", "Dropdown"],
    ["rtl", "RTL"],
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
    ["rtl", "RTL"],
  ],
  breadcrumb: [
    [
      "separator",
      "Custom separator",
      "Pass any icon or text to `BreadcrumbSeparator`.",
    ],
    ["collapsed", "Collapsed", "Move the middle of a long path into a menu."],
    ["dropdown", "Dropdown"],
    ["rtl", "RTL"],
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
    ["rounded", "Rounded"],
    ["rtl", "RTL"],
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
    ["multiple", "Several dates"],
    ["two-months", "Two months"],
    ["time", "Date and time"],
  ],
  card: [
    ["login", "Login form"],
    ["small", "Small", '`size="sm"` tightens the spacing.'],
    ["list", "With a list"],
    ["image", "Image"],
    ["rtl", "RTL"],
  ],
  checkbox: [
    ["description", "With description"],
    ["disabled", "Disabled"],
    [
      "group",
      "Group with select all",
      'The parent is `"indeterminate"` while only some are checked.',
    ],
    ["invalid", "Invalid"],
    ["table", "Table"],
    ["rtl", "RTL"],
  ],
  collapsible: [
    ["controlled", "Controlled", "Show a few items, and the rest on request."],
    ["settings", "Settings panel"],
    ["file-tree", "File tree"],
    ["rtl", "RTL"],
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
    ["invalid", "Invalid"],
    ["rtl", "RTL"],
  ],
  "command-palette": [
    [
      "shortcut",
      "Keyboard shortcut",
      "Open it with Ctrl + J, or Command + J on a Mac.",
    ],
    [
      "inline",
      "Inside the page",
      "`Command` is the same search and list without the dialog.",
    ],
    ["groups", "Groups", "A group hides while none of its items match."],
    ["scrollable", "Scrollable"],
    ["rtl", "RTL"],
  ],
  "context-menu": [
    ["icons", "Icons and disabled item"],
    ["submenu", "Submenu"],
    ["checkboxes", "Checkboxes and radio items"],
    ["rtl", "RTL"],
  ],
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
    ["time", "With time"],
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
    [
      "no-close-button",
      "Without a close button",
      "Say how to leave when there is no button for it.",
    ],
    ["rtl", "RTL"],
  ],
  drawer: [
    ["sides", "Sides", "`side` sets the edge it slides in from."],
    ["goal", "With actions", "Put the main action in the footer."],
    ["handle", "Swipe handle", "Pull the handle down to close the drawer."],
    ["nested", "Nested"],
    [
      "responsive",
      "Dialog on a computer",
      "A dialog on wide screens and a drawer on a phone.",
    ],
  ],
  dropdown: [
    ["icons", "Icons and labels"],
    ["destructive", "Destructive and disabled"],
    ["avatar", "Avatar trigger"],
    ["shortcuts", "Shortcuts"],
    ["submenu", "Submenu"],
    [
      "checkboxes",
      "Checkboxes",
      "The menu stays open, so people can change several.",
    ],
    ["radio-group", "Radio group"],
    ["rtl", "RTL"],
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
    ["sides", "Sides", "Set `placement` on the content."],
    ["rtl", "RTL"],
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
    ["required", "Required"],
    ["badge", "Badge"],
    ["grid", "Grid"],
    [
      "group",
      "Input group",
      "`InputGroup` puts icons, text and buttons inside the field.",
    ],
    ["rtl", "RTL"],
  ],
  "input-otp": [
    ["four-digits", "Four digits"],
    ["controlled", "Controlled"],
    ["form", "Form"],
    ["disabled", "Disabled"],
    [
      "separator",
      "Separator",
      "`groupSize` puts a dash between groups of slots.",
    ],
    [
      "alphanumeric",
      "Letters and numbers",
      "`characters` drops everything else that is typed or pasted.",
    ],
    ["invalid", "Invalid"],
  ],
  menubar: [
    ["icons", "Icons and separator"],
    ["disabled", "Disabled item"],
    ["submenu", "Submenu and shortcuts"],
    ["checkboxes", "Checkboxes and radio items"],
    ["rtl", "RTL"],
  ],
  "navigation-menu": [
    ["links", "With links"],
    ["rtl", "RTL"],
  ],
  "number-input": [
    ["field", "With label"],
    ["decimal", "Decimal steps"],
  ],
  pagination: [
    ["ellipsis", "Many pages", "Skip the middle with `PaginationEllipsis`."],
    ["rows-per-page", "With rows per page"],
    ["simple", "Only numbers"],
    ["rtl", "RTL"],
  ],
  popover: [
    ["align", "Align", "`placement` sets the side and the alignment."],
    [
      "form",
      "With form",
      "`trapFocus` keeps the keyboard inside while it is open.",
    ],
    ["rtl", "RTL"],
  ],
  progress: [
    ["label", "With label"],
    ["controlled", "Controlled"],
    ["rtl", "RTL"],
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
    ["fieldset", "Fieldset"],
    ["invalid", "Invalid"],
    ["rtl", "RTL"],
  ],
  select: [
    ["scrollable", "Scrollable", "Long lists scroll inside the menu."],
    ["invalid", "Invalid"],
    ["rtl", "RTL"],
  ],
  separator: [
    ["menu", "Menu", "Vertical separators between short descriptions."],
    ["list", "List"],
    ["rtl", "RTL"],
  ],
  skeleton: [
    ["avatar", "Avatar"],
    ["text", "Text"],
    ["form", "Form"],
    ["table", "Table"],
    ["rtl", "RTL"],
  ],
  slider: [
    ["controlled", "Controlled", "Show the value next to the label."],
    ["steps", "Steps", "`step` sets the distance between values."],
    ["disabled", "Disabled"],
    ["range", "Range", "An array gives each number its own thumb."],
    ["multiple", "Several thumbs"],
    ["vertical", "Vertical"],
    ["rtl", "RTL"],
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
    ["size", "Size"],
    ["choice-card", "Choice card"],
    ["invalid", "Invalid"],
    ["rtl", "RTL"],
  ],
  tabs: [
    ["vertical", "Vertical"],
    ["disabled", "Disabled"],
    ["icons", "Icons"],
    ["line", "Line", '`variant="line"` underlines the active tab.'],
    ["rtl", "RTL"],
  ],
  textarea: [
    ["field", "With label and help text"],
    ["disabled", "Disabled"],
    ["invalid", "Invalid"],
    ["with-button", "With button"],
    ["rtl", "RTL"],
  ],
  timeline: [["with-badges", "With badges"]],
  toast: [
    ["variants", "Variants"],
    [
      "action",
      "With action",
      "Pass a button as `action`, and use the returned id to dismiss the toast.",
    ],
    ["promise", "Promise", "`promise` shows a spinner, and then the result."],
    ["position", "Position", "`position` on the provider sets the corner."],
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
    ["keyboard", "Keyboard shortcut"],
    ["rtl", "RTL"],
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
    ["headings", "Headings"],
    ["text", "Text styles"],
    ["rtl", "RTL"],
  ],
  spinner: [
    ["basic", "Default"],
    ["size", "Size", "`size` is a number of pixels or any CSS length."],
    ["color", "Color", "It takes the text color around it."],
    ["button", "Button"],
    ["badge", "Badge"],
    ["input-group", "Input group"],
    ["empty", "Empty state"],
  ],
  kbd: [
    ["basic", "Default"],
    ["group", "Group"],
    ["button", "Button"],
    ["tooltip", "Tooltip"],
    ["input-group", "Input group"],
  ],
  empty: [
    ["basic", "Default"],
    [
      "outline",
      "Outline",
      "A dashed border marks a place to drop or add something.",
    ],
    ["background", "Background"],
    ["avatar", "Avatar"],
    ["search", "Input group"],
    ["rtl", "RTL"],
  ],
  item: [
    ["basic", "Default"],
    ["variant", "Variant"],
    ["size", "Size"],
    ["group", "Group", "`ItemGroup` with separators makes a list."],
    ["link", "Link", "`asChild` turns the whole row into a link."],
    [
      "header",
      "Header",
      "`ItemHeader` sits above the content, for example for a picture.",
    ],
    ["dropdown", "Dropdown"],
    ["rtl", "RTL"],
  ],
  "native-select": [
    ["basic", "Default"],
    ["groups", "Groups"],
    ["disabled", "Disabled"],
    ["invalid", "Invalid"],
    ["rtl", "RTL"],
  ],
  table: [
    ["basic", "Default"],
    ["footer", "Footer"],
    ["actions", "Actions"],
    ["rtl", "RTL"],
  ],
  toggle: [
    ["basic", "Default"],
    ["outline", "Outline"],
    ["with-text", "With text"],
    ["size", "Size"],
    ["disabled", "Disabled"],
  ],
  "toggle-group": [
    ["basic", "Default"],
    ["single", "Single", "Only one item can be on."],
    ["size", "Size"],
    ["spacing", "Spacing", "`spacing` puts room between the items."],
    ["vertical", "Vertical"],
    ["controlled", "Controlled"],
    ["disabled", "Disabled"],
    ["rtl", "RTL"],
  ],
  "button-group": [
    ["basic", "Default"],
    ["orientation", "Orientation"],
    ["size", "Size"],
    ["nested", "Nested", "Groups inside a group keep some space between them."],
    ["split", "Split", "A separator divides buttons that have no border."],
    ["input", "Input"],
    ["text", "Text and label"],
    ["dropdown", "Dropdown menu"],
    ["select", "Select"],
    ["popover", "Popover"],
    ["rtl", "RTL"],
  ],
  "input-group": [
    ["basic", "Default"],
    [
      "align",
      "Align",
      "Addons go beside the control, or above and below a textarea.",
    ],
    ["text", "Text"],
    ["button", "Button"],
    ["dropdown", "Dropdown"],
    ["textarea", "Textarea"],
    ["tooltip", "Tooltip"],
    ["rtl", "RTL"],
  ],
  field: [
    ["basic", "Default"],
    ["input", "Input"],
    ["textarea", "Textarea"],
    ["select", "Select"],
    ["slider", "Slider"],
    ["fieldset", "Fieldset"],
    ["checkbox", "Checkbox"],
    ["radio", "Radio"],
    ["switch", "Switch"],
    [
      "choice-card",
      "Choice card",
      "A `FieldLabel` around the field makes the whole card clickable.",
    ],
    [
      "responsive",
      "Responsive",
      "The label moves beside the control when there is room.",
    ],
    [
      "errors",
      "Error list",
      "`errors` takes the messages of a validation library.",
    ],
    ["rtl", "RTL"],
  ],
  "scroll-area": [
    ["basic", "Default"],
    ["horizontal", "Horizontal"],
  ],
  resizable: [
    ["basic", "Default"],
    ["vertical", "Vertical"],
    ["handle", "Handle", "`withHandle` shows a grip on the line."],
    ["nested", "Nested"],
    ["rtl", "RTL"],
  ],
  carousel: [
    ["basic", "Default"],
    [
      "size",
      "Several at once",
      "Set `flexBasis` on the items to show more than one.",
    ],
    ["orientation", "Orientation"],
    [
      "controls",
      "Your own controls",
      "`useCarousel` gives the position to any part inside the carousel.",
    ],
    [
      "autoplay",
      "Autoplay",
      "It stops on hover and focus, and for people who prefer less motion.",
    ],
    ["rtl", "RTL"],
  ],
  "code-block": [
    ["basic", "Default"],
    [
      "line-numbers",
      "Line numbers",
      "`startLine` keeps the numbers of the original file.",
    ],
    ["diff", "Diff", "Mark lines as added, removed or highlighted."],
    [
      "languages",
      "Languages",
      "The built-in colors cover `tsx`, `json`, `css`, `html` and `bash`.",
    ],
    ["wrap", "Wrap long lines"],
    ["error", "Error output"],
    ["scroll", "Height", "Limit the height, and longer code scrolls."],
  ],
  bubble: [
    ["basic", "Default"],
    ["variant", "Variant"],
    ["align", "Align", '`align="end"` is the side of the current user.'],
    ["reactions", "Reactions"],
    [
      "button",
      "Link and button",
      "`asChild` makes the whole bubble clickable.",
    ],
    ["tooltip", "Tooltip"],
    ["collapsible", "Long message"],
  ],
  marker: [
    ["basic", "Default"],
    ["variant", "Variant"],
    [
      "status",
      "Status",
      'Add `role="status"` so screen readers hear the change.',
    ],
    ["link", "Link and button"],
  ],
  message: [
    ["basic", "Default"],
    [
      "group",
      "Group",
      "Leave the avatar empty to line up the messages of one person.",
    ],
    ["actions", "Actions"],
    ["attachment", "Attachment"],
  ],
  trace: [
    ["basic", "Default"],
    ["status", "Status"],
    ["collapsible", "Collapsible"],
    ["output", "With output"],
  ],
  "message-scroller": [
    ["basic", "Default"],
    [
      "streaming",
      "Streaming",
      "With `autoScroll` the view follows an answer while it is being written.",
    ],
    [
      "commands",
      "Jump to a message",
      "`useMessageScroller` moves the view from your own buttons.",
    ],
  ],
  questionnaire: [
    ["basic", "Default"],
    [
      "freeform",
      "Your own answer",
      "`QuestionnaireInput` adds a text field to the choices.",
    ],
    [
      "shortcuts",
      "Shortcuts",
      "People can press a letter or a number to choose.",
    ],
    [
      "validation",
      "Validation",
      "`validate` returns a message when an answer is not acceptable.",
    ],
  ],
  direction: [
    ["basic", "Right to left"],
    [
      "portal",
      "Menus and dialogs",
      "Content that renders at the end of the page follows the direction too.",
    ],
  ],
  sheet: [
    ["basic", "Default"],
    ["side", "Side"],
    [
      "no-close-button",
      "No close button",
      "Escape and a click outside still close it.",
    ],
    ["rtl", "RTL"],
  ],
  sidebar: [
    ["basic", "Default"],
    ["variant", "Floating", "`variant` is `sidebar`, `floating` or `inset`."],
    ["menu", "Menu parts", "Actions, badges and a second level."],
    ["collapsible", "Collapsible group"],
    ["footer", "User menu"],
    ["controlled", "Controlled"],
    ["rtl", "RTL"],
  ],
  chart: [
    ["basic", "Bar chart"],
    ["line", "Line chart"],
    ["area", "Area chart"],
    [
      "donut",
      "Donut chart",
      "`nameKey` tells the tooltip and the legend which field names each slice.",
    ],
    [
      "colors",
      "Your own colors",
      "Give a series any CSS color, or change `--ui-chart-1` to `--ui-chart-5` for all charts.",
    ],
  ],
  form: [
    [
      "basic",
      "Default",
      "Zod checks the values, and each message shows under its field.",
    ],
    ["controls", "Select, switch and slider"],
    [
      "without-zod",
      "Without Zod",
      "`rules` checks simple fields without a schema library.",
    ],
  ],
  "data-grid": [
    ["basic", "Default"],
    ["selection", "Row selection"],
    [
      "row-actions",
      "Row actions",
      "`display` adds a column that is not in the data.",
    ],
  ],
  accordion: [["rtl", "RTL"]],
  alert: [
    ["action-button", "Action", "`AlertAction` keeps a button at the end."],
    ["rtl", "RTL"],
  ],
  label: [["rtl", "RTL"]],
};

/** These pull in a large package, so they load when someone opens the page. */
const lazyComponents = import.meta.glob<ComponentType>(
  "./{chart,form,data-grid}/*.tsx",
  { import: "default" },
);
const components: Record<string, ComponentType> = {
  ...import.meta.glob<ComponentType>(
    ["./*/*.tsx", "!./{chart,form,data-grid}/*.tsx"],
    { eager: true, import: "default" },
  ),
  ...Object.fromEntries(
    Object.entries(lazyComponents).map(([file, load]) => [
      file,
      lazy(async () => ({ default: await load() })),
    ]),
  ),
};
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
      render: () =>
        file in lazyComponents
          ? createElement(Suspense, null, createElement(Example))
          : createElement(Example),
    };
  });
}

/** Every example file, for the test that checks none is left out. */
export const EXAMPLE_FILES = Object.keys(components);
