import type { ComponentDoc } from "./types";

const dedent = (text: string, spaces: number) =>
  text.replace(new RegExp(`^ {${spaces}}`, "gm"), "").trim();

/** The first example of a component, as imports and as the code inside. */
function splitExample({ id, examples }: ComponentDoc) {
  const match = examples[0]?.code.match(
    /^((?:import [\s\S]*?;\n)+)([\s\S]*?)export default function \w+\(\) \{\n([\s\S]*?)[ ]{2}return (?:\(\n([\s\S]*?)\n[ ]{2}\)|(<[\s\S]*?));\n\}$/,
  );
  if (!match) throw new Error(`The first example of ${id} has another shape`);
  const [, imports = "", top = "", hooks = "", block = "", line = ""] = match;
  return {
    imports: imports.trim(),
    usage: [top.trim(), dedent(hooks, 2), dedent(block, 4) || line]
      .filter(Boolean)
      .join("\n\n"),
  };
}

export function getImportSnippet(doc: ComponentDoc): string {
  switch (doc.id) {
    case "accordion":
      return `import {\n  Accordion,\n  AccordionItem,\n  AccordionTrigger,\n  AccordionContent,\n} from "@soraui/react";`;
    case "alert":
      return `import { Terminal } from "lucide-react";
import { Alert, AlertTitle, AlertDescription } from "@soraui/react";`;
    case "alert-dialog":
      return `import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
  Button,
} from "@soraui/react";`;
    case "aspect-ratio":
      return `import { AspectRatio } from "@soraui/react";`;
    case "attachment":
      return `import {\n  Attachment,\n  AttachmentItem,\n  AttachmentIcon,\n  AttachmentInfo,\n  AttachmentName,\n  AttachmentSize,\n  AttachmentActions,\n  AttachmentRemove,\n} from "@soraui/react";`;
    case "avatar":
      return `import {\n  Avatar,\n  AvatarImage,\n  AvatarFallback,\n} from "@soraui/react";`;
    case "badge":
      return `import { Badge } from "@soraui/react";`;
    case "breadcrumb":
      return `import {\n  Breadcrumb,\n  BreadcrumbList,\n  BreadcrumbItem,\n  BreadcrumbLink,\n  BreadcrumbPage,\n  BreadcrumbSeparator,\n} from "@soraui/react";`;
    case "button":
      return `import { Button } from "@soraui/react";`;
    case "calendar":
      return `import { useState } from "react";
import { Calendar } from "@soraui/react";`;
    case "card":
      return `import {\n  Card,\n  CardHeader,\n  CardTitle,\n  CardDescription,\n  CardContent,\n  CardFooter,\n} from "@soraui/react";`;
    case "checkbox":
      return `import { Checkbox, Label } from "@soraui/react";`;
    case "collapsible":
      return `import {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
  Button,
} from "@soraui/react";`;
    case "combobox":
      return `import { useState } from "react";
import { Combobox } from "@soraui/react";`;
    case "command-palette":
      return `import { useState } from "react";
import { CommandPalette, CommandItem, Button } from "@soraui/react";`;
    case "context-menu":
      return `import {\n  ContextMenu,\n  ContextMenuTrigger,\n  ContextMenuContent,\n  ContextMenuItem,\n} from "@soraui/react";`;
    case "data-table":
      return `import { DataTable } from "@soraui/react";`;
    case "date-picker":
      return `import { useState } from "react";
import { DatePicker } from "@soraui/react";`;
    case "dialog":
      return `import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  Button,
} from "@soraui/react";`;
    case "drawer":
      return `import {
  Drawer,
  DrawerTrigger,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
  DrawerFooter,
  DrawerClose,
  Button,
} from "@soraui/react";`;
    case "dropdown":
      return `import {
  Dropdown,
  DropdownTrigger,
  DropdownContent,
  DropdownItem,
  DropdownSeparator,
  DropdownLabel,
  Button,
} from "@soraui/react";`;
    case "file-uploader":
      return `import { FileUploader } from "@soraui/react";`;
    case "hover-card":
      return `import {\n  HoverCard,\n  HoverCardTrigger,\n  HoverCardContent,\n} from "@soraui/react";`;
    case "input":
      return `import { Input } from "@soraui/react";`;
    case "input-otp":
      return `import { useState } from "react";
import { InputOTP } from "@soraui/react";`;
    case "label":
      return `import { Label, Input } from "@soraui/react";`;
    case "menubar":
      return `import {\n  Menubar,\n  MenubarMenu,\n  MenubarTrigger,\n  MenubarContent,\n  MenubarItem,\n  MenubarSeparator,\n} from "@soraui/react";`;
    case "navigation-menu":
      return `import {\n  NavigationMenu,\n  NavigationMenuList,\n  NavigationMenuItem,\n  NavigationMenuTrigger,\n  NavigationMenuContent,\n} from "@soraui/react";`;
    case "number-input":
      return `import { NumberInput } from "@soraui/react";`;
    case "pagination":
      return `import {\n  Pagination,\n  PaginationContent,\n  PaginationItem,\n  PaginationLink,\n  PaginationPrevious,\n  PaginationNext,\n  PaginationEllipsis,\n} from "@soraui/react";`;
    case "popover":
      return `import {
  Popover,
  PopoverTrigger,
  PopoverContent,
  Button,
} from "@soraui/react";`;
    case "progress":
      return `import { Progress } from "@soraui/react";`;
    case "radio-group":
      return `import { RadioGroup, RadioGroupItem, Label } from "@soraui/react";`;
    case "select":
      return `import {\n  Select,\n  SelectTrigger,\n  SelectValue,\n  SelectContent,\n  SelectItem,\n  SelectGroup,\n  SelectLabel,\n} from "@soraui/react";`;
    case "separator":
      return `import { Separator } from "@soraui/react";`;
    case "skeleton":
      return `import { Skeleton } from "@soraui/react";`;
    case "slider":
      return `import { Slider } from "@soraui/react";`;
    case "statistic":
      return `import { Statistic } from "@soraui/react";`;
    case "stepper":
      return `import { Stepper, StepperItem } from "@soraui/react";`;
    case "switch":
      return `import { Switch, Label } from "@soraui/react";`;
    case "tabs":
      return `import {\n  Tabs,\n  TabsList,\n  TabsTrigger,\n  TabsContent,\n} from "@soraui/react";`;
    case "textarea":
      return `import { Textarea } from "@soraui/react";`;
    case "timeline":
      return `import { Timeline, TimelineItem } from "@soraui/react";`;
    case "toast":
      return `import {\n  ToastProvider,\n  useToast,\n  Button,\n} from "@soraui/react";`;
    case "tooltip":
      return `import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
  Button,
} from "@soraui/react";`;
    case "tree-view":
      return `import { TreeView } from "@soraui/react";`;
    case "typography":
      return `import { Typography } from "@soraui/react";`;
    default:
      return splitExample(doc).imports;
  }
}

export function getMinimalUsageSnippet(doc: ComponentDoc): string {
  switch (doc.id) {
    case "accordion":
      return `<Accordion type="single" collapsible defaultValue="shipping">
  <AccordionItem value="shipping">
    <AccordionTrigger>How long does shipping take?</AccordionTrigger>
    <AccordionContent>Two to three working days within Java.</AccordionContent>
  </AccordionItem>
  <AccordionItem value="returns">
    <AccordionTrigger>Can I return an item?</AccordionTrigger>
    <AccordionContent>Yes, within 14 days of delivery.</AccordionContent>
  </AccordionItem>
</Accordion>`;
    case "alert":
      return `<Alert>
  <Terminal size={16} />
  <AlertTitle>Preview build</AlertTitle>
  <AlertDescription>
    This page shows unpublished changes.
  </AlertDescription>
</Alert>`;
    case "alert-dialog":
      return `<AlertDialog>
  <AlertDialogTrigger asChild>
    <Button variant="destructive">Delete workspace</Button>
  </AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogTitle>Delete this workspace?</AlertDialogTitle>
      <AlertDialogDescription>
        All projects and files in it are removed. You cannot undo this.
      </AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogCancel>Cancel</AlertDialogCancel>
      <AlertDialogAction>Delete</AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>`;
    case "aspect-ratio":
      return `<div style={{ width: 400 }}>
  <AspectRatio ratio={16 / 9}>
    <img
      src="/images/cover.jpg"
      alt="Mount Bromo at sunrise"
      style={{ objectFit: "cover", width: "100%", height: "100%" }}
    />
  </AspectRatio>
</div>`;
    case "attachment":
      return `<Attachment layout="list">\n  <AttachmentItem>\n    <AttachmentIcon type="pdf" />\n    <AttachmentInfo>\n      <AttachmentName>annual_report.pdf</AttachmentName>\n      <AttachmentSize>4.2 MB</AttachmentSize>\n    </AttachmentInfo>\n    <AttachmentActions>\n      <AttachmentRemove />\n    </AttachmentActions>\n  </AttachmentItem>\n</Attachment>`;
    case "avatar":
      return `<Avatar>
  <AvatarImage src="/images/rina.jpg" alt="Rina Sari" />
  <AvatarFallback>RS</AvatarFallback>
</Avatar>`;
    case "badge":
      return `<Badge variant="secondary">Draft</Badge>`;
    case "breadcrumb":
      return `<Breadcrumb>\n  <BreadcrumbList>\n    <BreadcrumbItem>\n      <BreadcrumbLink href="/">Home</BreadcrumbLink>\n    </BreadcrumbItem>\n    <BreadcrumbSeparator />\n    <BreadcrumbItem>\n      <BreadcrumbLink href="/components">Components</BreadcrumbLink>\n    </BreadcrumbItem>\n    <BreadcrumbSeparator />\n    <BreadcrumbItem>\n      <BreadcrumbPage>Breadcrumb</BreadcrumbPage>\n    </BreadcrumbItem>\n  </BreadcrumbList>\n</Breadcrumb>`;
    case "button":
      return `<Button variant="primary">Save changes</Button>`;
    case "calendar":
      return `const [date, setDate] = useState<Date | undefined>(new Date());

<Calendar mode="single" selected={date} onSelect={setDate} />`;
    case "card":
      return `<Card>
  <CardHeader>
    <CardTitle>Invoice 1042</CardTitle>
    <CardDescription>Due on 14 January</CardDescription>
  </CardHeader>
  <CardContent>Rp 2.450.000</CardContent>
  <CardFooter>Sent to rina@example.com</CardFooter>
</Card>`;
    case "checkbox":
      return `<div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>\n  <Checkbox id="terms" />\n  <Label htmlFor="terms">Accept terms and conditions</Label>\n</div>`;
    case "collapsible":
      return `<Collapsible>
  <CollapsibleTrigger asChild>
    <Button variant="outline" size="sm">Delivery details</Button>
  </CollapsibleTrigger>
  <CollapsibleContent>Estimated arrival: 2 to 3 working days.</CollapsibleContent>
</Collapsible>`;
    case "combobox":
      return `const [city, setCity] = useState<string | undefined>();

<Combobox
  options={[
    { value: "jakarta", label: "Jakarta" },
    { value: "bandung", label: "Bandung" },
    { value: "surabaya", label: "Surabaya" },
  ]}
  value={city}
  onValueChange={setCity}
  placeholder="Select a city"
/>`;
    case "command-palette":
      return `const [open, setOpen] = useState(false);

<>
  <Button onClick={() => setOpen(true)}>Open command palette</Button>
  <CommandPalette open={open} onOpenChange={setOpen} placeholder="Search">
    <CommandItem onSelect={() => setOpen(false)}>Search documentation</CommandItem>
    <CommandItem onSelect={() => setOpen(false)}>Open settings</CommandItem>
  </CommandPalette>
</>`;
    case "context-menu":
      return `<ContextMenu>
  <ContextMenuTrigger
    style={{
      padding: "2rem",
      border: "1px dashed var(--ui-border)",
      borderRadius: "var(--ui-radius)",
    }}
  >
    Right-click here
  </ContextMenuTrigger>
  <ContextMenuContent>
    <ContextMenuItem>Copy link</ContextMenuItem>
    <ContextMenuItem>Rename</ContextMenuItem>
  </ContextMenuContent>
</ContextMenu>`;
    case "data-table":
      return `const members = [
  { id: "1", name: "Rina Sari", email: "rina@example.com", role: "Admin" },
  { id: "2", name: "Bayu Pratama", email: "bayu@example.com", role: "Member" },
];

<DataTable
  columns={[
    { accessorKey: "name", header: "Name", sortable: true },
    { accessorKey: "email", header: "Email" },
    { accessorKey: "role", header: "Role" },
  ]}
  data={members}
/>`;
    case "date-picker":
      return `const [date, setDate] = useState<Date | null>(null);

<DatePicker value={date} onValueChange={setDate} placeholder="Pick a date" />`;
    case "dialog":
      return `<Dialog>
  <DialogTrigger asChild>
    <Button variant="outline">Edit profile</Button>
  </DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Edit profile</DialogTitle>
      <DialogDescription>Your name appears on every invoice.</DialogDescription>
    </DialogHeader>
    <DialogFooter>
      <Button type="submit">Save changes</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>`;
    case "drawer":
      return `<Drawer side="right">
  <DrawerTrigger asChild>
    <Button variant="outline">Open cart</Button>
  </DrawerTrigger>
  <DrawerContent>
    <DrawerHeader>
      <DrawerTitle>Cart</DrawerTitle>
      <DrawerDescription>2 items, Rp 180.000</DrawerDescription>
    </DrawerHeader>
    <DrawerFooter>
      <Button>Check out</Button>
      <DrawerClose>Keep shopping</DrawerClose>
    </DrawerFooter>
  </DrawerContent>
</Drawer>`;
    case "dropdown":
      return `<Dropdown>
  <DropdownTrigger asChild>
    <Button variant="outline">Account</Button>
  </DropdownTrigger>
  <DropdownContent>
    <DropdownLabel>rina@example.com</DropdownLabel>
    <DropdownSeparator />
    <DropdownItem>Profile</DropdownItem>
    <DropdownItem>Billing</DropdownItem>
    <DropdownItem destructive>Log out</DropdownItem>
  </DropdownContent>
</Dropdown>`;
    case "file-uploader":
      return `<FileUploader
  accept="image/*,.pdf"
  maxSize={10 * 1024 * 1024}
  onFilesChange={(files) => console.log(files)}
/>`;
    case "hover-card":
      return `<HoverCard>
  <HoverCardTrigger>@soraui/react</HoverCardTrigger>
  <HoverCardContent>74 React components styled with CSS variables.</HoverCardContent>
</HoverCard>`;
    case "input":
      return `<Input type="email" aria-label="Email" placeholder="name@example.com" />`;
    case "input-otp":
      return `const [code, setCode] = useState("");

<InputOTP length={6} value={code} onValueChange={setCode} />`;
    case "label":
      return `<Label htmlFor="email">Email</Label>
<Input id="email" type="email" />`;
    case "menubar":
      return `<Menubar>
  <MenubarMenu>
    <MenubarTrigger>File</MenubarTrigger>
    <MenubarContent>
      <MenubarItem>New file</MenubarItem>
      <MenubarItem>Open recent</MenubarItem>
      <MenubarSeparator />
      <MenubarItem>Print</MenubarItem>
    </MenubarContent>
  </MenubarMenu>
</Menubar>`;
    case "navigation-menu":
      return `<NavigationMenu>\n  <NavigationMenuList>\n    <NavigationMenuItem>\n      <NavigationMenuTrigger>Getting started</NavigationMenuTrigger>\n      <NavigationMenuContent>\n        <ul style={{ display: 'grid', gap: '0.5rem', padding: '1rem', width: 300 }}>\n          <li>Introduction</li>\n          <li>Installation</li>\n          <li>Typography</li>\n        </ul>\n      </NavigationMenuContent>\n    </NavigationMenuItem>\n  </NavigationMenuList>\n</NavigationMenu>`;
    case "number-input":
      return `<NumberInput min={0} max={100} defaultValue={1} step={1} />`;
    case "pagination":
      return `<Pagination>\n  <PaginationContent>\n    <PaginationItem>\n      <PaginationPrevious href="#" />\n    </PaginationItem>\n    <PaginationItem>\n      <PaginationLink href="#" isActive>1</PaginationLink>\n    </PaginationItem>\n    <PaginationItem>\n      <PaginationLink href="#">2</PaginationLink>\n    </PaginationItem>\n    <PaginationItem>\n      <PaginationEllipsis />\n    </PaginationItem>\n    <PaginationItem>\n      <PaginationNext href="#" />\n    </PaginationItem>\n  </PaginationContent>\n</Pagination>`;
    case "popover":
      return `<Popover>
  <PopoverTrigger asChild>
    <Button variant="outline">Share</Button>
  </PopoverTrigger>
  <PopoverContent style={{ width: 260, padding: "1rem" }}>
    Anyone with the link can view this page.
  </PopoverContent>
</Popover>`;
    case "progress":
      return `<Progress value={66} />`;
    case "radio-group":
      return `<RadioGroup defaultValue="comfortable">\n  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>\n    <RadioGroupItem value="default" id="r1" />\n    <Label htmlFor="r1">Default</Label>\n  </div>\n  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>\n    <RadioGroupItem value="comfortable" id="r2" />\n    <Label htmlFor="r2">Comfortable</Label>\n  </div>\n</RadioGroup>`;
    case "select":
      return `<Select>\n  <SelectTrigger style={{ width: 180 }}>\n    <SelectValue placeholder="Select a fruit" />\n  </SelectTrigger>\n  <SelectContent>\n    <SelectGroup>\n      <SelectLabel>Fruits</SelectLabel>\n      <SelectItem value="apple">Apple</SelectItem>\n      <SelectItem value="banana">Banana</SelectItem>\n      <SelectItem value="blueberry">Blueberry</SelectItem>\n    </SelectGroup>\n  </SelectContent>\n</Select>`;
    case "separator":
      return `<div>
  <p>Kemayoran station</p>
  <Separator />
  <p>Reports every 10 minutes</p>
</div>`;
    case "skeleton":
      return `<div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>\n  <Skeleton style={{ width: 48, height: 48, borderRadius: '50%' }} />\n  <div style={{ display: 'grid', gap: '0.5rem' }}>\n    <Skeleton style={{ width: 200, height: 16 }} />\n    <Skeleton style={{ width: 150, height: 14 }} />\n  </div>\n</div>`;
    case "slider":
      return `<Slider defaultValue={50} min={0} max={100} step={1} />`;
    case "statistic":
      return `<Statistic
  title="Orders this week"
  value="1,284"
  trend="up"
  trendValue="8.2% vs last week"
/>`;
    case "stepper":
      return `<Stepper>\n  <StepperItem step={1} completed>Account</StepperItem>\n  <StepperItem step={2} active>Profile</StepperItem>\n  <StepperItem step={3}>Review</StepperItem>\n</Stepper>`;
    case "switch":
      return `<div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>\n  <Switch id="airplane-mode" />\n  <Label htmlFor="airplane-mode">Airplane Mode</Label>\n</div>`;
    case "tabs":
      return `<Tabs defaultValue="account" style={{ width: 400 }}>\n  <TabsList>\n    <TabsTrigger value="account">Account</TabsTrigger>\n    <TabsTrigger value="password">Password</TabsTrigger>\n  </TabsList>\n  <TabsContent value="account">\n    <p>Make changes to your account here.</p>\n  </TabsContent>\n  <TabsContent value="password">\n    <p>Change your password here.</p>\n  </TabsContent>\n</Tabs>`;
    case "textarea":
      return `<Textarea aria-label="Feedback" placeholder="What went wrong?" />`;
    case "timeline":
      return `<Timeline>
  <TimelineItem active>Out for delivery</TimelineItem>
  <TimelineItem>Arrived at Bandung hub</TimelineItem>
  <TimelineItem>Order packed</TimelineItem>
</Timeline>`;
    case "toast":
      return `function SaveButton() {
  const { toast } = useToast();

  return (
    <Button
      onClick={() =>
        toast({
          title: "Changes saved",
          description: "Your profile is up to date.",
        })
      }
    >
      Save changes
    </Button>
  );
}

<ToastProvider>
  <SaveButton />
</ToastProvider>`;
    case "tooltip":
      return `<Tooltip>
  <TooltipTrigger asChild>
    <Button variant="outline">Copy key</Button>
  </TooltipTrigger>
  <TooltipContent>Copies the API key to your clipboard</TooltipContent>
</Tooltip>`;
    case "tree-view":
      return `<TreeView
  items={[
    {
      id: "src",
      label: "src",
      children: [
        { id: "components", label: "components" },
        { id: "app", label: "App.tsx" },
      ],
    },
  ]}
  onSelectNode={(node) => console.log(node.id)}
/>`;
    case "typography":
      return `<Typography variant="h1">Release notes</Typography>`;
    default:
      return splitExample(doc).usage;
  }
}

export function getCompositionSnippet(docId: string): string | null {
  switch (docId) {
    case "accordion":
      return `Accordion\n├── AccordionItem\n│   ├── AccordionTrigger\n│   └── AccordionContent\n└── AccordionItem\n    ├── AccordionTrigger\n    └── AccordionContent`;
    case "alert":
      return `Alert\n├── AlertTitle\n└── AlertDescription`;
    case "alert-dialog":
      return `AlertDialog
├── AlertDialogTrigger
└── AlertDialogContent
    ├── AlertDialogHeader
    │   ├── AlertDialogMedia
    │   ├── AlertDialogTitle
    │   └── AlertDialogDescription
    └── AlertDialogFooter
        ├── AlertDialogCancel
        └── AlertDialogAction`;
    case "attachment":
      return `Attachment\n└── AttachmentItem\n    ├── AttachmentIcon\n    ├── AttachmentInfo\n    │   ├── AttachmentName\n    │   └── AttachmentSize\n    └── AttachmentActions\n        └── AttachmentRemove`;
    case "avatar":
      return `Avatar\n├── AvatarImage\n└── AvatarFallback`;
    case "breadcrumb":
      return `Breadcrumb\n└── BreadcrumbList\n    ├── BreadcrumbItem\n    │   └── BreadcrumbLink\n    ├── BreadcrumbSeparator\n    └── BreadcrumbItem\n        └── BreadcrumbPage`;
    case "card":
      return `Card\n├── CardHeader\n│   ├── CardTitle\n│   └── CardDescription\n├── CardContent\n└── CardFooter`;
    case "collapsible":
      return `Collapsible\n├── CollapsibleTrigger\n└── CollapsibleContent`;
    case "combobox":
      return `Combobox
├── ComboboxInput
└── ComboboxContent
    ├── ComboboxEmpty
    └── ComboboxList
        └── ComboboxItem`;
    case "context-menu":
      return `ContextMenu\n├── ContextMenuTrigger\n└── ContextMenuContent\n    └── ContextMenuItem`;
    case "dialog":
      return `Dialog\n├── DialogTrigger\n└── DialogContent\n    ├── DialogHeader\n    │   ├── DialogTitle\n    │   └── DialogDescription\n    └── DialogFooter`;
    case "drawer":
      return `Drawer\n├── DrawerTrigger\n└── DrawerContent\n    ├── DrawerHeader\n    │   ├── DrawerTitle\n    │   └── DrawerDescription\n    └── DrawerFooter\n        └── DrawerClose`;
    case "dropdown":
      return `Dropdown\n├── DropdownTrigger\n└── DropdownContent\n    ├── DropdownLabel\n    ├── DropdownSeparator\n    └── DropdownItem`;
    case "hover-card":
      return `HoverCard\n├── HoverCardTrigger\n└── HoverCardContent`;
    case "menubar":
      return `Menubar\n└── MenubarMenu\n    ├── MenubarTrigger\n    └── MenubarContent\n        ├── MenubarItem\n        └── MenubarSeparator`;
    case "navigation-menu":
      return `NavigationMenu\n└── NavigationMenuList\n    └── NavigationMenuItem\n        ├── NavigationMenuTrigger\n        └── NavigationMenuContent`;
    case "pagination":
      return `Pagination\n└── PaginationContent\n    ├── PaginationItem (PaginationPrevious)\n    ├── PaginationItem (PaginationLink)\n    ├── PaginationItem (PaginationEllipsis)\n    └── PaginationItem (PaginationNext)`;
    case "popover":
      return `Popover\n├── PopoverTrigger\n└── PopoverContent`;
    case "radio-group":
      return `RadioGroup\n└── RadioGroupItem`;
    case "select":
      return `Select\n├── SelectTrigger\n│   └── SelectValue\n└── SelectContent\n    └── SelectGroup\n        ├── SelectLabel\n        └── SelectItem`;
    case "stepper":
      return `Stepper\n└── StepperItem`;
    case "tabs":
      return `Tabs\n├── TabsList\n│   ├── TabsTrigger\n│   └── TabsTrigger\n├── TabsContent\n└── TabsContent`;
    case "timeline":
      return `Timeline\n└── TimelineItem`;
    case "tooltip":
      return `Tooltip\n├── TooltipTrigger\n└── TooltipContent`;
    default:
      return null;
  }
}
