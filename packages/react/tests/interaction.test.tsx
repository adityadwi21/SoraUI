import { describe, it, expect, vi, afterEach } from "vitest";
import { act, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
  Calendar,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Select,
  SelectTrigger,
  SelectValue,
  Slider,
  ToastProvider,
  useToast,
} from "../src/index";

afterEach(() => vi.useRealTimers());

describe("Calendar keyboard", () => {
  it("skips disabled days", async () => {
    render(
      <Calendar
        defaultValue={new Date(2026, 4, 20)}
        isDateDisabled={(date) => [21, 22].includes(date.getDate())}
      />,
    );
    await userEvent.click(screen.getByLabelText("May 19, 2026"));
    await userEvent.keyboard("{ArrowRight}{ArrowRight}");
    expect(screen.getByLabelText("May 23, 2026")).toHaveFocus();
  });

  it("does not move when no day in that direction is enabled", async () => {
    render(
      <Calendar
        defaultValue={new Date(2026, 4, 20)}
        maxDate={new Date(2026, 4, 20)}
      />,
    );
    act(() => screen.getByLabelText("May 20, 2026").focus());
    await userEvent.keyboard("{ArrowRight}");
    expect(screen.getByLabelText("May 20, 2026")).toHaveFocus();
  });

  it("has one tab stop when the selected day is in another month", async () => {
    const { container } = render(
      <Calendar
        defaultValue={new Date(2026, 4, 20)}
        defaultMonth={new Date(2030, 0, 1)}
      />,
    );
    const stops = container.querySelectorAll('[role="gridcell"][tabindex="0"]');
    expect(stops).toHaveLength(1);
    expect(stops[0]).toHaveAccessibleName("January 1, 2030");
  });

  it("clamps the day when the next month is shorter", async () => {
    render(<Calendar defaultValue={new Date(2026, 0, 31)} />);
    act(() => screen.getByLabelText("January 31, 2026").focus());
    await userEvent.keyboard("{PageDown}");
    expect(screen.getByLabelText("February 28, 2026")).toHaveFocus();
  });
});

describe("Toast", () => {
  it("waits while the pointer is on it", () => {
    vi.useFakeTimers();
    let push!: ReturnType<typeof useToast>["toast"];
    function Grab() {
      push = useToast().toast;
      return null;
    }
    render(
      <ToastProvider>
        <Grab />
      </ToastProvider>,
    );
    // The live region is there before the first toast
    expect(screen.getByRole("region")).toBeEmptyDOMElement();
    act(() => void push({ title: "Saved", duration: 1000 }));
    const toast = screen.getByRole("status");
    fireEvent.pointerEnter(toast);
    act(() => void vi.advanceTimersByTime(5000));
    expect(screen.getByText("Saved")).toBeInTheDocument();
    fireEvent.pointerLeave(toast);
    act(() => void vi.advanceTimersByTime(1000));
    expect(screen.queryByText("Saved")).not.toBeInTheDocument();
  });
});

it("Slider arrow keys follow the reading direction", async () => {
  render(
    <div dir="rtl">
      <Slider defaultValue={50} />
    </div>,
  );
  const slider = screen.getByRole("slider");
  act(() => slider.focus());
  await userEvent.keyboard("{ArrowLeft}");
  expect(slider).toHaveAttribute("aria-valuenow", "51");
  await userEvent.keyboard("{PageDown}");
  expect(slider).toHaveAttribute("aria-valuenow", "41");
});

it("a disabled Select is not submitted", () => {
  const { container } = render(
    <form>
      <Select name="fruit" defaultValue="apple" disabled>
        <SelectTrigger>
          <SelectValue />
        </SelectTrigger>
      </Select>
    </form>,
  );
  const data = new FormData(container.querySelector("form")!);
  expect(data.has("fruit")).toBe(false);
});

it("a Popover that opens by itself does not take the focus", async () => {
  render(
    <>
      <input aria-label="Name" autoFocus />
      <Popover defaultOpen>
        <PopoverTrigger>Help</PopoverTrigger>
        <PopoverContent>
          <button>Got it</button>
        </PopoverContent>
      </Popover>
    </>,
  );
  expect(screen.getByText("Got it")).toBeInTheDocument();
  expect(screen.getByLabelText("Name")).toHaveFocus();
});
