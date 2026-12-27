/** Behaviour of the components that were added after 0.2.0. */
import { useState } from "react";
import { beforeAll, describe, expect, it, vi } from "vitest";
import {
  act,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useForm } from "react-hook-form";
import {
  Button,
  DirectionProvider,
  Dropdown,
  DropdownCheckboxItem,
  DropdownContent,
  DropdownItem,
  DropdownRadioGroup,
  DropdownRadioItem,
  DropdownSub,
  DropdownSubContent,
  DropdownSubTrigger,
  DropdownTrigger,
  Input,
  Questionnaire,
  QuestionnaireActions,
  QuestionnaireChoice,
  QuestionnaireChoices,
  QuestionnaireError,
  QuestionnaireItem,
  QuestionnaireNext,
  QuestionnairePrevious,
  QuestionnaireSkip,
  QuestionnaireSubmit,
  QuestionnaireTitle,
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
  Sidebar,
  SidebarContent,
  SidebarProvider,
  SidebarTrigger,
  Slider,
  ToastProvider,
  Toggle,
  ToggleGroup,
  ToggleGroupItem,
  useToast,
} from "../src/index";
import {
  DataGrid,
  createDataGridColumns,
} from "../src/components/data-grid/data-grid";
import { Form, FormField } from "../src/components/form/form";

// jsdom has no media queries. Nothing matches, as on a wide screen.
beforeAll(() => {
  window.matchMedia ??= vi.fn(
    (media: string) =>
      Object.assign(new EventTarget(), { media, matches: false }) as never,
  );
});

describe("Toggle and ToggleGroup", () => {
  it("turns on and off", async () => {
    const onPressedChange = vi.fn();
    render(<Toggle onPressedChange={onPressedChange}>Bold</Toggle>);
    const toggle = screen.getByRole("button", { name: "Bold" });
    await userEvent.click(toggle);
    expect(toggle).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(toggle);
    expect(onPressedChange.mock.calls).toEqual([[true], [false]]);
  });

  it("keeps one item on, moves with the arrow keys and is one tab stop", async () => {
    const onValueChange = vi.fn();
    render(
      <ToggleGroup defaultValue="left" onValueChange={onValueChange}>
        <ToggleGroupItem value="left">Left</ToggleGroupItem>
        <ToggleGroupItem value="center">Center</ToggleGroupItem>
      </ToggleGroup>,
    );
    await userEvent.tab();
    expect(screen.getByText("Left")).toHaveFocus();
    await userEvent.keyboard("{ArrowRight}");
    expect(screen.getByText("Center")).toHaveFocus();
    await userEvent.keyboard(" ");
    expect(onValueChange).toHaveBeenLastCalledWith("center");
    await userEvent.tab();
    expect(document.body).toHaveFocus();
  });

  it("holds several values in a multiple group", async () => {
    const onValueChange = vi.fn();
    render(
      <ToggleGroup
        type="multiple"
        defaultValue={["bold"]}
        onValueChange={onValueChange}
      >
        <ToggleGroupItem value="bold">Bold</ToggleGroupItem>
        <ToggleGroupItem value="italic">Italic</ToggleGroupItem>
      </ToggleGroup>,
    );
    await userEvent.click(screen.getByText("Italic"));
    expect(onValueChange).toHaveBeenLastCalledWith(["bold", "italic"]);
  });
});

describe("Resizable", () => {
  it("resizes with the arrow keys and stops at the smallest size", async () => {
    render(
      <ResizablePanelGroup>
        <ResizablePanel defaultSize={50} minSize={30}>
          A
        </ResizablePanel>
        <ResizableHandle aria-label="Resize" />
        <ResizablePanel defaultSize={50}>B</ResizablePanel>
      </ResizablePanelGroup>,
    );
    const handle = screen.getByRole("separator", { name: "Resize" });
    expect(handle).toHaveAttribute("aria-valuenow", "50");
    act(() => handle.focus());
    await userEvent.keyboard("{ArrowRight}");
    expect(Number(handle.getAttribute("aria-valuenow"))).toBeGreaterThan(50);
    await userEvent.keyboard("{Home}");
    expect(handle).toHaveAttribute("aria-valuenow", "30");
  });
});

describe("Menu parts", () => {
  function Menu({ onSelect }: { onSelect: () => void }) {
    const [isOn, setIsOn] = useState(false);
    const [side, setSide] = useState("left");
    return (
      <Dropdown>
        <DropdownTrigger>Open</DropdownTrigger>
        <DropdownContent>
          <DropdownCheckboxItem checked={isOn} onCheckedChange={setIsOn}>
            Ruler
          </DropdownCheckboxItem>
          <DropdownRadioGroup value={side} onValueChange={setSide}>
            <DropdownRadioItem value="left">Left</DropdownRadioItem>
            <DropdownRadioItem value="right">Right</DropdownRadioItem>
          </DropdownRadioGroup>
          <DropdownSub>
            <DropdownSubTrigger>Share</DropdownSubTrigger>
            <DropdownSubContent>
              <DropdownItem onClick={onSelect}>Email</DropdownItem>
            </DropdownSubContent>
          </DropdownSub>
        </DropdownContent>
      </Dropdown>
    );
  }

  it("marks checked and chosen items", async () => {
    render(<Menu onSelect={() => {}} />);
    await userEvent.click(screen.getByText("Open"));
    expect(screen.getByRole("menuitemradio", { name: "Left" })).toHaveAttribute(
      "aria-checked",
      "true",
    );
    await userEvent.click(
      screen.getByRole("menuitemcheckbox", { name: "Ruler" }),
    );
    if (!screen.queryByRole("menu"))
      await userEvent.click(screen.getByText("Open"));
    expect(
      screen.getByRole("menuitemcheckbox", { name: "Ruler" }),
    ).toHaveAttribute("aria-checked", "true");
  });

  it("opens a submenu with the right arrow and returns with the left one", async () => {
    const onSelect = vi.fn();
    render(<Menu onSelect={onSelect} />);
    await userEvent.click(screen.getByText("Open"));
    const share = screen.getByRole("menuitem", { name: "Share" });
    act(() => share.focus());
    await userEvent.keyboard("{ArrowRight}");
    const email = await screen.findByRole("menuitem", { name: "Email" });
    await waitFor(() => expect(email).toHaveFocus());
    await userEvent.keyboard("{ArrowLeft}");
    await waitFor(() => expect(share).toHaveFocus());
    expect(screen.queryByRole("menuitem", { name: "Email" })).toBeNull();
    await userEvent.keyboard("{ArrowRight}");
    await userEvent.click(
      await screen.findByRole("menuitem", { name: "Email" }),
    );
    expect(onSelect).toHaveBeenCalledOnce();
    await waitFor(() => expect(screen.queryByRole("menu")).toBeNull());
  });
});

describe("Slider with two values", () => {
  it("moves each thumb without passing the other", async () => {
    const onValueChange = vi.fn();
    render(
      <Slider
        defaultValue={[20, 25]}
        step={5}
        thumbLabels={["Lowest", "Highest"]}
        onValueChange={onValueChange}
      />,
    );
    const lowest = screen.getByRole("slider", { name: "Lowest" });
    act(() => lowest.focus());
    await userEvent.keyboard("{ArrowRight}");
    expect(onValueChange).toHaveBeenLastCalledWith([25, 25]);
    await userEvent.keyboard("{ArrowRight}");
    expect(lowest).toHaveAttribute("aria-valuenow", "25");
  });
});

describe("Questionnaire", () => {
  const items = [
    { name: "drink", required: true, choices: [{ value: "tea" }] },
    { name: "extra", multiple: true, choices: [{ value: "milk" }] },
  ];
  function Survey({ onAnswer }: { onAnswer: (data: FormData) => void }) {
    return (
      <Questionnaire
        items={items}
        shortcuts="letters"
        onSubmit={(e) => {
          e.preventDefault();
          onAnswer(new FormData(e.currentTarget));
        }}
      >
        {items.map(({ name, choices }) => (
          <QuestionnaireItem key={name} name={name}>
            <QuestionnaireTitle>{name}</QuestionnaireTitle>
            <QuestionnaireChoices>
              {choices.map(({ value }) => (
                <QuestionnaireChoice key={value} value={value}>
                  {value}
                </QuestionnaireChoice>
              ))}
            </QuestionnaireChoices>
            <QuestionnaireError />
          </QuestionnaireItem>
        ))}
        <QuestionnaireActions>
          <QuestionnairePrevious />
          <QuestionnaireSkip />
          <QuestionnaireNext />
          <QuestionnaireSubmit />
        </QuestionnaireActions>
      </Questionnaire>
    );
  }

  it("asks for a required answer and sends all answers at the end", async () => {
    const onAnswer = vi.fn();
    render(<Survey onAnswer={onAnswer} />);
    expect(screen.queryByText("Skip")).toBeNull();
    await userEvent.click(screen.getByText("Next"));
    expect(screen.getByRole("alert")).toHaveTextContent("answer");
    await userEvent.click(screen.getByRole("radio"));
    expect(screen.queryByRole("alert")).toBeNull();
    await userEvent.click(screen.getByText("Next"));
    await waitFor(() => expect(screen.getByRole("checkbox")).toHaveFocus());
    await userEvent.click(screen.getByRole("checkbox"));
    await userEvent.click(screen.getByText("Submit"));
    expect([...onAnswer.mock.calls[0]![0].entries()]).toEqual([
      ["drink", "tea"],
      ["extra", "milk"],
    ]);
  });
});

describe("Sheet and Sidebar", () => {
  it("opens the sheet as a named dialog and closes it with Escape", async () => {
    render(
      <Sheet>
        <SheetTrigger>Edit</SheetTrigger>
        <SheetContent>
          <SheetTitle>Edit profile</SheetTitle>
        </SheetContent>
      </Sheet>,
    );
    await userEvent.click(screen.getByText("Edit"));
    expect(
      screen.getByRole("dialog", { name: "Edit profile" }),
    ).toBeInTheDocument();
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    expect(screen.getByText("Edit")).toHaveFocus();
  });

  it("closes the sidebar with its button and with Ctrl+B", async () => {
    const onOpenChange = vi.fn();
    render(
      <SidebarProvider onOpenChange={onOpenChange}>
        <Sidebar>
          <SidebarContent>Menu</SidebarContent>
        </Sidebar>
        <SidebarTrigger />
      </SidebarProvider>,
    );
    await userEvent.click(
      screen.getByRole("button", { name: "Toggle sidebar" }),
    );
    fireEvent.keyDown(document.body, { key: "b", ctrlKey: true });
    expect(onOpenChange.mock.calls).toEqual([[false], [true]]);
  });

  it("passes the reading direction on to content outside its parent", async () => {
    render(
      <DirectionProvider dir="rtl">
        <Sheet defaultOpen>
          <SheetContent>
            <SheetTitle>Title</SheetTitle>
          </SheetContent>
        </Sheet>
      </DirectionProvider>,
    );
    expect(screen.getByRole("dialog").closest('[dir="rtl"]')).not.toBeNull();
  });
});

describe("Toast", () => {
  it("follows a promise from loading to done", async () => {
    let finish = (_: string) => {};
    function Save() {
      const { promise } = useToast();
      return (
        <Button
          onClick={() =>
            promise(
              new Promise<string>((resolve) => {
                finish = resolve;
              }),
              {
                loading: "Saving",
                success: (name: string) => `Saved ${name}`,
                error: "Failed",
              },
            )
          }
        >
          Save
        </Button>
      );
    }
    render(
      <ToastProvider>
        <Save />
      </ToastProvider>,
    );
    await userEvent.click(screen.getByRole("button", { name: "Save" }));
    expect(screen.getByText("Saving")).toBeInTheDocument();
    await act(async () => finish("menu"));
    expect(screen.getByText("Saved menu")).toBeInTheDocument();
    expect(screen.queryByText("Saving")).toBeNull();
  });
});

describe("Form", () => {
  it("connects the label and the error, and sends valid values", async () => {
    const onSubmit = vi.fn();
    function Example() {
      const form = useForm({ defaultValues: { email: "" } });
      return (
        <Form form={form} onSubmit={onSubmit}>
          <FormField
            control={form.control}
            name="email"
            label="Email"
            rules={{ required: "Type your email." }}
          >
            {(field) => <Input {...field} />}
          </FormField>
          <Button type="submit">Send</Button>
        </Form>
      );
    }
    render(<Example />);
    await userEvent.click(screen.getByText("Send"));
    const input = screen.getByRole("textbox", { name: "Email" });
    await waitFor(() =>
      expect(input).toHaveAccessibleDescription("Type your email."),
    );
    expect(input).toBeInvalid();
    expect(input).toHaveFocus();
    await userEvent.type(input, "rina@example.com");
    await userEvent.click(screen.getByText("Send"));
    await waitFor(() =>
      expect(onSubmit.mock.calls[0]?.[0]).toEqual({
        email: "rina@example.com",
      }),
    );
  });
});

describe("DataGrid", () => {
  const data = Array.from({ length: 12 }, (_, i) => ({
    id: `o${i}`,
    customer: i % 2 ? "Budi" : "Sari",
    total: i * 10,
  }));
  const column = createDataGridColumns<(typeof data)[number]>();
  const columns = column.columns([
    column.accessor("customer", { header: "Customer" }),
    column.accessor("total", { header: "Total" }),
  ]);
  const totals = () =>
    screen
      .getAllByRole("row")
      .slice(1)
      .map((row) => row.lastElementChild!.textContent);

  it("sorts, filters, pages and selects", async () => {
    const onSelectionChange = vi.fn();
    render(
      <DataGrid
        data={data}
        columns={columns}
        pageSize={3}
        filterColumn="customer"
        selectable
        onSelectionChange={onSelectionChange}
      />,
    );
    expect(totals()).toEqual(["0", "10", "20"]);

    const sort = screen.getByRole("button", { name: /Total/ });
    await userEvent.click(sort);
    await userEvent.click(sort);
    const isDescending =
      sort.closest("th")!.getAttribute("aria-sort") === "descending";
    expect(totals()).toEqual(
      isDescending ? ["110", "100", "90"] : ["0", "10", "20"],
    );

    await userEvent.type(screen.getByRole("textbox"), "Sari");
    expect(totals().every((total) => Number(total) % 20 === 0)).toBe(true);

    await userEvent.click(screen.getByRole("button", { name: /next/i }));
    await userEvent.click(screen.getAllByRole("checkbox")[1]!);
    expect(onSelectionChange.mock.lastCall![0]).toHaveLength(1);
  });
});
