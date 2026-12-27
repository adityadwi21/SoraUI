/**
 * One page per scenario, opened as `/?case=<name>`. Kept apart from the docs
 * site so that editing the docs cannot break the browser tests.
 */
import { useState, type ComponentType } from "react";
import { createRoot } from "react-dom/client";
import "@soraui/react/styles.css";
import "../../../packages/core/src/theme/presets/sky.css";
import "../../../packages/core/src/theme/presets/cloud.css";
import "../../../packages/core/src/theme/presets/horizon.css";
import "../../../packages/core/src/theme/presets/aurora.css";
import "../../../packages/core/src/theme/presets/twilight.css";
import "../../../packages/core/src/theme/presets/midnight.css";
import "../../../packages/core/src/theme/presets/nebula.css";
import "../../../packages/core/src/theme/presets/eclipse.css";
import "../../../packages/core/src/theme/presets/starlight.css";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
  AlertDialogTrigger,
  Button,
  Calendar,
  Combobox,
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
  DatePicker,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
  Drawer,
  DrawerContent,
  DrawerTitle,
  DrawerTrigger,
  Dropdown,
  DropdownContent,
  DropdownItem,
  DropdownTrigger,
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
  InputOTP,
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarTrigger,
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuTrigger,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Slider,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  ThemeProvider,
  ThemeScope,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
  TreeView,
} from "@soraui/react";

function FruitSelect() {
  return (
    <Select>
      <SelectTrigger aria-label="Fruit">
        <SelectValue placeholder="Pick a fruit" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="apple">Apple</SelectItem>
        <SelectItem value="banana">Banana</SelectItem>
        <SelectItem value="cherry" disabled>
          Cherry
        </SelectItem>
        <SelectItem value="durian">Durian</SelectItem>
      </SelectContent>
    </Select>
  );
}

function DialogCase() {
  const [inner, setInner] = useState("none");
  return (
    <>
      <Dialog>
        <DialogTrigger asChild>
          <Button>Open dialog</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogTitle>Edit profile</DialogTitle>
          <DialogDescription>Change your details.</DialogDescription>
          <FruitSelect />
          <Combobox
            aria-label="City"
            options={[
              { label: "Bandung", value: "bandung" },
              { label: "Jakarta", value: "jakarta" },
            ]}
          />
          <DatePicker placeholder="Pick a date" />
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button>Delete account</Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogTitle>Delete it?</AlertDialogTitle>
              <AlertDialogDescription>
                This cannot be undone.
              </AlertDialogDescription>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={() => setInner("deleted")}>
                Delete
              </AlertDialogAction>
            </AlertDialogContent>
          </AlertDialog>
          <DialogClose>Close</DialogClose>
        </DialogContent>
      </Dialog>
      <Drawer>
        <DrawerTrigger asChild>
          <Button>Open drawer</Button>
        </DrawerTrigger>
        <DrawerContent>
          <DrawerTitle>Filters</DrawerTitle>
          <button type="button">Apply</button>
        </DrawerContent>
      </Drawer>
      <output data-testid="result">{inner}</output>
      <div style={{ height: "200vh" }} />
    </>
  );
}

/** Two controlled dialogs that are closed in the order they were opened. */
function ScrollLockCase() {
  const [first, setFirst] = useState(false);
  const [second, setSecond] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setFirst(true)}>
        Start
      </button>
      <Dialog open={first} onOpenChange={setFirst}>
        <DialogContent>
          <DialogTitle>Step one</DialogTitle>
          <button
            type="button"
            onClick={() => {
              setSecond(true);
              setTimeout(() => setFirst(false), 50);
            }}
          >
            Next
          </button>
        </DialogContent>
      </Dialog>
      <Dialog open={second} onOpenChange={setSecond}>
        <DialogContent>
          <DialogTitle>Step two</DialogTitle>
          <DialogClose>Finish</DialogClose>
        </DialogContent>
      </Dialog>
    </>
  );
}

function MenusCase() {
  const [picked, setPicked] = useState("none");
  return (
    <>
      <Dropdown>
        <DropdownTrigger>Actions</DropdownTrigger>
        <DropdownContent>
          <DropdownItem onClick={() => setPicked("edit")}>Edit</DropdownItem>
          <DropdownItem disabled>Archive</DropdownItem>
          <DropdownItem onClick={() => setPicked("share")}>Share</DropdownItem>
        </DropdownContent>
      </Dropdown>
      <FruitSelect />
      <Menubar>
        <MenubarMenu>
          <MenubarTrigger>File</MenubarTrigger>
          <MenubarContent>
            <MenubarItem onClick={() => setPicked("new")}>New</MenubarItem>
            <MenubarItem onClick={() => setPicked("open")}>Open</MenubarItem>
          </MenubarContent>
        </MenubarMenu>
        <MenubarMenu>
          <MenubarTrigger>View</MenubarTrigger>
          <MenubarContent>
            <MenubarItem onClick={() => setPicked("zoom")}>Zoom</MenubarItem>
          </MenubarContent>
        </MenubarMenu>
      </Menubar>
      <NavigationMenu>
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Products</NavigationMenuTrigger>
            <NavigationMenuContent>
              <a href="#analytics">Analytics</a>
              <a href="#billing">Billing</a>
            </NavigationMenuContent>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
      <button type="button">After</button>
      <output data-testid="result">{picked}</output>
    </>
  );
}

function ContextMenuCase() {
  const [picked, setPicked] = useState("none");
  return (
    <>
      <ContextMenu>
        <ContextMenuTrigger
          data-testid="area"
          style={{ height: 200, background: "#ddd" }}
        >
          <button type="button" onClick={() => setPicked("clicked")}>
            Photo
          </button>
        </ContextMenuTrigger>
        <ContextMenuContent>
          <ContextMenuItem onClick={() => setPicked("copy")}>
            Copy
          </ContextMenuItem>
          <ContextMenuItem disabled>Paste</ContextMenuItem>
          <ContextMenuItem onClick={() => setPicked("rename")}>
            Rename
          </ContextMenuItem>
        </ContextMenuContent>
      </ContextMenu>
      <output data-testid="result">{picked}</output>
      <div style={{ height: "200vh" }} />
    </>
  );
}

function PopoverCase() {
  return (
    <>
      <Popover>
        <PopoverTrigger>Open popover</PopoverTrigger>
        <PopoverContent>
          <FruitSelect />
          <button type="button">Save</button>
        </PopoverContent>
      </Popover>
      <button type="button">After</button>
      <DatePicker
        placeholder="Pick a date"
        defaultValue={new Date(2026, 4, 20)}
      />
      <p data-testid="outside" style={{ marginTop: 400 }}>
        Outside
      </p>
    </>
  );
}

/** Triggers near the edges, in a scroll area, and with long content. */
function PositionCase() {
  const [banner, setBanner] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setBanner(true)}>
        Show banner
      </button>
      {banner && <div style={{ height: 80 }}>Banner</div>}
      <div
        data-testid="scroller"
        style={{
          height: 160,
          marginTop: 100,
          overflow: "auto",
          border: "1px solid",
        }}
      >
        <Popover>
          <PopoverTrigger>In scroller</PopoverTrigger>
          <PopoverContent>Scroller content</PopoverContent>
        </Popover>
        <div style={{ height: 600 }} />
      </div>
      <div style={{ position: "fixed", top: 300, right: 0 }}>
        <Dropdown>
          <DropdownTrigger>Long menu</DropdownTrigger>
          <DropdownContent>
            {Array.from({ length: 40 }, (_, i) => (
              <DropdownItem key={i}>Item {i + 1}</DropdownItem>
            ))}
          </DropdownContent>
        </Dropdown>
      </div>
      <div style={{ position: "fixed", bottom: 0, left: 0 }}>
        <Popover>
          <PopoverTrigger>At the bottom</PopoverTrigger>
          <PopoverContent>Bottom content</PopoverContent>
        </Popover>
      </div>
      <div style={{ position: "fixed", bottom: 0, right: 0 }}>
        <ContextMenu>
          <ContextMenuTrigger data-testid="corner" style={{ height: 80 }}>
            Corner
          </ContextMenuTrigger>
          <ContextMenuContent>
            <ContextMenuItem>Copy</ContextMenuItem>
            <ContextMenuItem>Rename</ContextMenuItem>
          </ContextMenuContent>
        </ContextMenu>
      </div>
    </>
  );
}

function HoverCase() {
  const [clicks, setClicks] = useState(0);
  return (
    <div style={{ padding: 120, display: "grid", gap: 24 }}>
      <Tooltip>
        <TooltipTrigger onClick={() => setClicks((n) => n + 1)}>
          Save
        </TooltipTrigger>
        <TooltipContent>Saves your work</TooltipContent>
      </Tooltip>
      <HoverCard>
        <HoverCardTrigger>@aditya</HoverCardTrigger>
        <HoverCardContent>Joined in 2026</HoverCardContent>
      </HoverCard>
      <output data-testid="result">{clicks}</output>
    </div>
  );
}

function FormsCase() {
  const [code, setCode] = useState("");
  const [volume, setVolume] = useState(20);
  const [toggles, setToggles] = useState(0);
  return (
    <div style={{ display: "grid", gap: 24, padding: 24 }}>
      <Slider aria-label="Volume" value={volume} onValueChange={setVolume} />
      <InputOTP value={code} onValueChange={setCode} />
      <Switch
        aria-label="Wi-Fi"
        onCheckedChange={() => setToggles((n) => n + 1)}
      />
      <output data-testid="toggles">{toggles}</output>
      <Tabs defaultValue="one">
        <TabsList>
          <TabsTrigger value="one">One</TabsTrigger>
          <TabsTrigger value="two">Two</TabsTrigger>
          <TabsTrigger value="three">Three</TabsTrigger>
        </TabsList>
        <TabsContent value="one">First panel</TabsContent>
        <TabsContent value="two">Second panel</TabsContent>
        <TabsContent value="three">Third panel</TabsContent>
      </Tabs>
      <TreeView
        items={[
          {
            id: "src",
            label: "src",
            children: [
              { id: "app", label: "app.tsx" },
              { id: "main", label: "main.tsx" },
            ],
          },
          { id: "readme", label: "README.md" },
        ]}
      />
    </div>
  );
}

function CalendarCase() {
  return (
    <>
      <div data-testid="first">
        <Calendar defaultValue={new Date(2026, 4, 20)} />
      </div>
      <div data-testid="second">
        <Calendar defaultValue={new Date(2026, 4, 20)} />
      </div>
    </>
  );
}

function ThemesCase() {
  return (
    <ThemeProvider>
      <ThemeScope theme="midnight" data-testid="outer-scope">
        <ThemeScope theme="sky" data-testid="inner-scope">
          <Dialog>
            <DialogTrigger>Open dialog</DialogTrigger>
            <DialogContent>
              <DialogTitle>Scoped</DialogTitle>
            </DialogContent>
          </Dialog>
        </ThemeScope>
      </ThemeScope>
    </ThemeProvider>
  );
}

const CASES: Record<string, ComponentType> = {
  dialog: DialogCase,
  "scroll-lock": ScrollLockCase,
  menus: MenusCase,
  "context-menu": ContextMenuCase,
  popover: PopoverCase,
  position: PositionCase,
  hover: HoverCase,
  forms: FormsCase,
  calendar: CalendarCase,
  themes: ThemesCase,
};

const name = new URLSearchParams(location.search).get("case") ?? "themes";
const Case = CASES[name];
if (!Case) throw new Error(`Unknown case "${name}"`);
createRoot(document.getElementById("root")!).render(<Case />);
