import PROPS from "./props.json";
import type { ComponentDoc } from "./types";

/**
 * Components whose examples all live in files. The first example is also the
 * usage snippet.
 */
export const FILE_COMPONENT_DOCS: ComponentDoc[] = [
  {
    id: "spinner",
    name: "Spinner",
    category: "Feedback",
    level: 1,
    description: "A turning icon that shows something is loading.",
    dependencies: [],
    tags: ["loading", "progress"],
    status: "stable",
    props: PROPS["spinner"],
    examples: [],
  },
  {
    id: "kbd",
    name: "Kbd",
    category: "Data Display",
    level: 1,
    description: "Shows a key or a keyboard shortcut.",
    dependencies: [],
    tags: ["keyboard", "shortcut"],
    status: "stable",
    props: PROPS["kbd"],
    examples: [],
    composition: `KbdGroup
├── Kbd
└── Kbd`,
  },
  {
    id: "empty",
    name: "Empty",
    category: "Feedback",
    level: 1,
    description: "Says that there is nothing here yet, and what to do next.",
    dependencies: [],
    tags: ["empty-state", "placeholder"],
    status: "stable",
    props: PROPS["empty"],
    examples: [],
    composition: `Empty
├── EmptyHeader
│   ├── EmptyMedia
│   ├── EmptyTitle
│   └── EmptyDescription
└── EmptyContent`,
  },
  {
    id: "item",
    name: "Item",
    category: "Data Display",
    level: 1,
    description:
      "A row with a picture or icon, a title, a description and actions.",
    dependencies: [],
    tags: ["list", "row", "media"],
    status: "stable",
    props: PROPS["item"],
    examples: [],
    composition: `ItemGroup
├── Item
│   ├── ItemHeader
│   ├── ItemMedia
│   ├── ItemContent
│   │   ├── ItemTitle
│   │   └── ItemDescription
│   ├── ItemActions
│   └── ItemFooter
└── ItemSeparator`,
  },
  {
    id: "native-select",
    name: "Native Select",
    category: "Forms",
    level: 1,
    description:
      "The select of the browser itself, in the style of the other fields. Phones show their own picker.",
    dependencies: [],
    tags: ["select", "form", "dropdown"],
    status: "stable",
    props: PROPS["native-select"],
    examples: [],
    composition: `NativeSelect
├── NativeSelectOption
└── NativeSelectOptGroup
    └── NativeSelectOption`,
    accessibility: {
      keyboard: [{ key: "↑ ↓", action: "Moves to another option" }],
    },
  },
  {
    id: "table",
    name: "Table",
    category: "Data Display",
    level: 1,
    description:
      "The parts of an HTML table. It scrolls sideways in its own box when it is too wide.",
    dependencies: [],
    tags: ["table", "rows", "data"],
    status: "stable",
    props: PROPS["table"],
    examples: [],
    composition: `Table
├── TableCaption
├── TableHeader
│   └── TableRow
│       └── TableHead
├── TableBody
│   └── TableRow
│       └── TableCell
└── TableFooter`,
  },
  {
    id: "toggle",
    name: "Toggle",
    category: "Forms",
    level: 1,
    description: "A button that stays on or off.",
    dependencies: [],
    tags: ["button", "pressed", "toolbar"],
    status: "stable",
    props: PROPS["toggle"],
    examples: [],
    accessibility: {
      keyboard: [{ key: "Space / Enter", action: "Turns it on or off" }],
    },
  },
  {
    id: "toggle-group",
    name: "Toggle Group",
    category: "Forms",
    level: 2,
    description: "A set of toggles where one or several can be on.",
    dependencies: ["@soraui/hooks"],
    tags: ["toolbar", "segmented", "pressed"],
    status: "stable",
    props: PROPS["toggle-group"],
    examples: [],
    composition: `ToggleGroup
└── ToggleGroupItem`,
    accessibility: {
      keyboard: [
        { key: "← → ↑ ↓", action: "Moves to another item" },
        { key: "Home / End", action: "Moves to the first or last item" },
        { key: "Space / Enter", action: "Turns the item on or off" },
      ],
    },
  },
  {
    id: "button-group",
    name: "Button Group",
    category: "General",
    level: 1,
    description: "Joins related buttons and fields into one control.",
    dependencies: [],
    tags: ["button", "toolbar", "split-button"],
    status: "stable",
    props: PROPS["button-group"],
    examples: [],
    composition: `ButtonGroup
├── Button
├── ButtonGroupSeparator
└── ButtonGroupText`,
  },
  {
    id: "input-group",
    name: "Input Group",
    category: "Forms",
    level: 1,
    description: "A field with icons, text or buttons inside its border.",
    dependencies: [],
    tags: ["input", "addon", "form"],
    status: "stable",
    props: PROPS["input-group"],
    examples: [],
    composition: `InputGroup
├── InputGroupAddon
│   ├── InputGroupText
│   └── InputGroupButton
└── InputGroupInput or InputGroupTextarea`,
  },
  {
    id: "field",
    name: "Field",
    category: "Forms",
    level: 1,
    description:
      "Arranges a control with its label, help text and error message.",
    dependencies: [],
    tags: ["form", "label", "error", "fieldset"],
    status: "stable",
    props: PROPS["field"],
    examples: [],
    composition: `FieldSet
├── FieldLegend
├── FieldDescription
└── FieldGroup
    ├── Field
    │   ├── FieldLabel
    │   ├── Input
    │   ├── FieldDescription
    │   └── FieldError
    └── FieldSeparator`,
  },
  {
    id: "scroll-area",
    name: "Scroll Area",
    category: "Layout",
    level: 1,
    description:
      "A box with thin scrollbars that match the theme. The browser still does the scrolling.",
    dependencies: [],
    tags: ["scroll", "overflow"],
    status: "stable",
    props: PROPS["scroll-area"],
    examples: [],
    accessibility: {
      keyboard: [
        { key: "↑ ↓ ← →", action: "Scrolls while the area has the focus" },
      ],
    },
  },
  {
    id: "resizable",
    name: "Resizable",
    category: "Layout",
    level: 2,
    description:
      "Panels that people can resize with a pointer or the keyboard.",
    dependencies: ["@soraui/hooks"],
    tags: ["panels", "split", "layout"],
    status: "stable",
    props: PROPS["resizable"],
    examples: [],
    composition: `ResizablePanelGroup
├── ResizablePanel
├── ResizableHandle
└── ResizablePanel`,
    accessibility: {
      keyboard: [
        { key: "← → ↑ ↓", action: "Resizes the panels" },
        {
          key: "Home / End",
          action: "Makes the first panel as small or as large as it can be",
        },
      ],
    },
  },
  {
    id: "carousel",
    name: "Carousel",
    category: "Data Display",
    level: 2,
    description:
      "Slides that people swipe through. It uses the scrolling of the browser, without a library.",
    dependencies: ["@soraui/hooks"],
    tags: ["slider", "gallery", "slides"],
    status: "stable",
    props: PROPS["carousel"],
    examples: [],
    composition: `Carousel
├── CarouselContent
│   └── CarouselItem
├── CarouselPrevious
└── CarouselNext`,
    accessibility: {
      keyboard: [{ key: "← →", action: "Goes to the previous or next slide" }],
    },
  },
  {
    id: "code-block",
    name: "Code Block",
    category: "Data Display",
    level: 2,
    description:
      "Shows code with colors, line numbers and a copy button. The highlighter is built in.",
    dependencies: [],
    tags: ["code", "syntax", "copy"],
    status: "stable",
    props: PROPS["code-block"],
    examples: [],
    composition: `CodeBlock
├── CodeBlockHeader
│   ├── CodeBlockTitle
│   └── CodeBlockActions
│       └── CodeBlockCopyButton
├── CodeBlockContent
│   └── CodeBlockLine
└── CodeBlockFooter`,
  },
  {
    id: "bubble",
    name: "Bubble",
    category: "Data Display",
    level: 1,
    description: "The bubble around a message in a conversation.",
    dependencies: [],
    tags: ["chat", "message"],
    status: "stable",
    props: PROPS["bubble"],
    examples: [],
    composition: `BubbleGroup
└── Bubble
    ├── BubbleContent
    └── BubbleReactions`,
  },
  {
    id: "message",
    name: "Message",
    category: "Data Display",
    level: 1,
    description:
      "Places a message with its avatar, name and actions in a conversation.",
    dependencies: [],
    tags: ["chat", "conversation"],
    status: "stable",
    props: PROPS["message"],
    examples: [],
    composition: `MessageGroup
└── Message
    ├── MessageAvatar
    └── MessageContent
        ├── MessageHeader
        ├── Bubble
        └── MessageFooter`,
  },
  {
    id: "message-scroller",
    name: "Message Scroller",
    category: "Data Display",
    level: 3,
    description:
      "Keeps a conversation in the right place while messages are added or written.",
    dependencies: [],
    tags: ["chat", "scroll", "streaming"],
    status: "stable",
    props: PROPS["message-scroller"],
    examples: [],
    composition: `MessageScrollerProvider
└── MessageScroller
    ├── MessageScrollerViewport
    │   └── MessageScrollerContent
    │       └── MessageScrollerItem
    └── MessageScrollerButton`,
    accessibility: {
      keyboard: [
        { key: "↑ ↓", action: "Scrolls while the conversation has the focus" },
      ],
    },
  },
  {
    id: "marker",
    name: "Marker",
    category: "Data Display",
    level: 1,
    description: "A small line in a conversation, such as a date or a status.",
    dependencies: [],
    tags: ["chat", "status", "divider"],
    status: "stable",
    props: PROPS["marker"],
    examples: [],
    composition: `Marker
├── MarkerIcon
└── MarkerContent`,
  },
  {
    id: "trace",
    name: "Trace",
    category: "Data Display",
    level: 2,
    description: "Lists the steps of a task and shows which one is running.",
    dependencies: [],
    tags: ["steps", "agent", "activity", "log"],
    status: "stable",
    props: PROPS["trace"],
    examples: [],
    composition: `TraceCollapsible
├── TraceCollapsibleTrigger
└── TraceCollapsibleContent
    └── Trace
        └── TraceLine
            ├── TraceIcon
            ├── TraceTitle
            └── TraceDescription`,
    accessibility: {
      keyboard: [{ key: "Space / Enter", action: "Opens or closes the list" }],
    },
  },
  {
    id: "questionnaire",
    name: "Questionnaire",
    category: "Forms",
    level: 3,
    description: "A form that asks one question at a time.",
    dependencies: [],
    tags: ["form", "survey", "wizard", "quiz"],
    status: "stable",
    props: PROPS["questionnaire"],
    examples: [],
    composition: `Questionnaire
├── QuestionnaireProgress
├── QuestionnaireItem
│   ├── QuestionnaireTitle
│   ├── QuestionnaireDescription
│   ├── QuestionnaireChoices
│   │   ├── QuestionnaireChoice
│   │   └── QuestionnaireInput
│   └── QuestionnaireError
└── QuestionnaireActions
    ├── QuestionnairePrevious
    ├── QuestionnaireSkip
    ├── QuestionnaireNext
    └── QuestionnaireSubmit`,
    accessibility: {
      keyboard: [
        { key: "↑ ↓", action: "Moves between choices" },
        { key: "Enter", action: "Goes to the next question" },
      ],
    },
  },
  {
    id: "direction",
    name: "Direction",
    category: "Layout",
    level: 1,
    description:
      "Sets the reading direction, also for menus and dialogs that render at the end of the page.",
    dependencies: [],
    tags: ["rtl", "arabic", "hebrew", "i18n"],
    status: "stable",
    props: PROPS["direction"],
    examples: [],
  },
  {
    id: "sheet",
    name: "Sheet",
    category: "Overlays",
    level: 2,
    description:
      "A panel that slides in from an edge, with room for a form or details.",
    dependencies: ["@soraui/hooks"],
    tags: ["drawer", "panel", "dialog"],
    status: "stable",
    props: PROPS["sheet"],
    examples: [],
    composition: `Sheet
├── SheetTrigger
└── SheetContent
    ├── SheetHeader
    │   ├── SheetTitle
    │   └── SheetDescription
    └── SheetFooter
        └── SheetClose`,
    accessibility: {
      keyboard: [
        { key: "Escape", action: "Closes the sheet" },
        { key: "Tab", action: "Moves inside the sheet" },
      ],
    },
  },
  {
    id: "sidebar",
    name: "Sidebar",
    category: "Navigation",
    level: 3,
    description:
      "A navigation column that can shrink to icons or slide away. On a phone it opens as a sheet.",
    dependencies: ["@soraui/hooks"],
    tags: ["navigation", "layout", "dashboard"],
    status: "stable",
    props: PROPS["sidebar"],
    examples: [],
    composition: `SidebarProvider
├── Sidebar
│   ├── SidebarHeader
│   ├── SidebarContent
│   │   └── SidebarGroup
│   │       ├── SidebarGroupLabel
│   │       ├── SidebarGroupAction
│   │       └── SidebarMenu
│   │           └── SidebarMenuItem
│   │               ├── SidebarMenuButton
│   │               ├── SidebarMenuAction
│   │               ├── SidebarMenuBadge
│   │               └── SidebarMenuSub
│   ├── SidebarFooter
│   └── SidebarRail
└── SidebarInset
    └── SidebarTrigger`,
    accessibility: {
      keyboard: [
        { key: "Ctrl / ⌘ + B", action: "Opens or closes the sidebar" },
      ],
    },
  },
  {
    id: "chart",
    name: "Chart",
    category: "Data Display",
    level: 3,
    description:
      "Gives Recharts the colors, tooltip and legend of your theme. Needs the recharts package.",
    dependencies: ["recharts"],
    tags: ["recharts", "graph", "data"],
    status: "stable",
    props: PROPS["chart"],
    examples: [],
    composition: `ChartContainer
└── BarChart (Recharts)
    ├── ChartTooltip
    │   └── ChartTooltipContent
    └── ChartLegend
        └── ChartLegendContent`,
    accessibility: {
      keyboard: [
        {
          key: "← →",
          action: "Moves between the values while the chart has the focus",
        },
      ],
    },
  },
  {
    id: "form",
    name: "Form",
    category: "Forms",
    level: 3,
    description:
      "Connects fields to React Hook Form, with labels and error messages in place. Needs the react-hook-form package.",
    dependencies: ["react-hook-form"],
    tags: ["react-hook-form", "zod", "validation"],
    status: "stable",
    props: PROPS["form"],
    examples: [],
    composition: `Form
└── FormField`,
    accessibility: { keyboard: [{ key: "Enter", action: "Sends the form" }] },
  },
  {
    id: "data-grid",
    name: "Data Grid",
    category: "Data Display",
    level: 3,
    description:
      "A table with sorting, a filter, hidden columns, selection and pages. Needs the @tanstack/react-table package.",
    dependencies: ["@tanstack/react-table"],
    tags: ["tanstack", "table", "sorting", "filter"],
    status: "stable",
    props: PROPS["data-grid"],
    examples: [],
    accessibility: {
      keyboard: [{ key: "Space / Enter", action: "Sorts the column in focus" }],
    },
  },
];
