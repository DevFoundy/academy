/*
 * Behaviour claims from web-accessibility-performance lessons, verified in jsdom.
 * jsdom has HTMLDialogElement but not showModal()/close(), so the dialog spec
 * stubs them by toggling the open attribute; it tests the component's own focus
 * management, not the browser's modal behaviour.
 */
import { describe, test, expect, beforeAll, afterEach, vi } from "vitest";
import { cleanup, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { ConfirmDialog } from "../generated/web-accessibility-performance/keyboard-and-focus-management/ConfirmDialog";
import { SaveStatus } from "../generated/web-accessibility-performance/live-regions-and-status/SaveStatus";
import { Tabs, nextIndex } from "../generated/web-accessibility-performance/custom-widgets-apg/Tabs";
import { processInChunks, yieldToMain } from "../generated/web-accessibility-performance/javascript-cost-and-inp/yieldToMain";

beforeAll(() => {
  const proto = HTMLDialogElement.prototype as HTMLDialogElement & Record<string, unknown>;
  if (typeof proto.showModal !== "function") {
    proto.showModal = function (this: HTMLDialogElement) { this.setAttribute("open", ""); };
    proto.close = function (this: HTMLDialogElement) { this.removeAttribute("open"); };
  }
});

afterEach(() => cleanup());

function DeleteFlow({ onDelete }: { onDelete: () => void }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)}>Delete event</button>
      <ConfirmDialog
        open={open}
        title="Delete Spring market?"
        message="This removes the event for everyone."
        confirmLabel="Delete"
        onConfirm={() => { onDelete(); setOpen(false); }}
        onCancel={() => setOpen(false)}
      />
    </>
  );
}

describe("ConfirmDialog (keyboard-and-focus-management)", () => {
  test("opening moves focus to Cancel; cancelling returns focus to the trigger", async () => {
    const user = userEvent.setup();
    render(<DeleteFlow onDelete={() => {}} />);
    const trigger = screen.getByRole("button", { name: "Delete event" });
    await user.click(trigger);
    const dialog = screen.getByRole("dialog", { name: "Delete Spring market?" });
    expect(dialog).toHaveProperty("open", true);
    expect(dialog.getAttribute("aria-describedby")).toBeTruthy();
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Cancel" }));
    await user.click(screen.getByRole("button", { name: "Cancel" }));
    expect(dialog).toHaveProperty("open", false);
    expect(document.activeElement).toBe(trigger);
  });

  test("the cancel event (Escape) closes through state and returns focus", async () => {
    const user = userEvent.setup();
    render(<DeleteFlow onDelete={() => {}} />);
    const trigger = screen.getByRole("button", { name: "Delete event" });
    await user.click(trigger);
    const dialog = screen.getByRole("dialog", { hidden: true });
    const cancel = new Event("cancel", { cancelable: true });
    dialog.dispatchEvent(cancel);
    expect(cancel.defaultPrevented).toBe(true);
    await waitFor(() => expect(dialog).toHaveProperty("open", false));
    expect(document.activeElement).toBe(trigger);
  });

  test("confirming calls the action once", async () => {
    const user = userEvent.setup();
    const onDelete = vi.fn();
    render(<DeleteFlow onDelete={onDelete} />);
    await user.click(screen.getByRole("button", { name: "Delete event" }));
    await user.click(screen.getByRole("button", { name: "Delete" }));
    expect(onDelete).toHaveBeenCalledTimes(1);
  });
});

describe("SaveStatus (live-regions-and-status)", () => {
  test("both live regions exist and are empty before anything happens", () => {
    render(<SaveStatus save={() => Promise.resolve()} />);
    expect(screen.getByRole("status").textContent).toBe("");
    expect(screen.getByRole("alert").textContent).toBe("");
  });

  test("success is announced in the status region without moving focus", async () => {
    const user = userEvent.setup();
    render(<SaveStatus save={() => Promise.resolve()} />);
    const button = screen.getByRole("button", { name: "Save event" });
    await user.click(button);
    await waitFor(() => expect(screen.getByRole("status").textContent).toBe("Event saved"));
    expect(screen.getByRole("alert").textContent).toBe("");
    expect(document.activeElement).toBe(button);
  });

  test("failure is announced in the alert region", async () => {
    const user = userEvent.setup();
    render(<SaveStatus save={() => Promise.reject(new Error("offline"))} />);
    await user.click(screen.getByRole("button", { name: "Save event" }));
    await waitFor(() => expect(screen.getByRole("alert").textContent).toMatch(/Could not save/));
    expect(screen.getByRole("status").textContent).toBe("");
  });

  test("shows progress while saving and marks the button aria-disabled", async () => {
    const user = userEvent.setup();
    let finish: () => void = () => {};
    render(<SaveStatus save={() => new Promise<void>((resolve) => { finish = resolve; })} />);
    const button = screen.getByRole("button", { name: "Save event" });
    await user.click(button);
    expect(screen.getByRole("status").textContent).toBe("Saving your event…");
    expect(button.getAttribute("aria-disabled")).toBe("true");
    finish();
    await waitFor(() => expect(screen.getByRole("status").textContent).toBe("Event saved"));
  });
});

describe("Tabs (custom-widgets-apg)", () => {
  const tabs = [
    { id: "info", label: "Details", content: "Saturday on the green" },
    { id: "map", label: "Getting there", content: "Bus 12 stops nearby" },
    { id: "help", label: "Access", content: "Step-free route" },
  ];

  test("nextIndex wraps and supports Home and End", () => {
    expect(nextIndex(2, "ArrowRight", 3)).toBe(0);
    expect(nextIndex(0, "ArrowLeft", 3)).toBe(2);
    expect(nextIndex(1, "Home", 3)).toBe(0);
    expect(nextIndex(1, "End", 3)).toBe(2);
    expect(nextIndex(1, "a", 3)).toBe(1);
  });

  test("only the selected tab is in the Tab order, and the panel is labelled by its tab", () => {
    render(<Tabs label="Event information" tabs={tabs} />);
    const all = screen.getAllByRole("tab");
    expect(all.map((t) => t.getAttribute("tabindex"))).toEqual(["0", "-1", "-1"]);
    const panel = screen.getByRole("tabpanel", { name: "Details" });
    expect(panel.textContent).toBe("Saturday on the green");
    expect(all[0]?.getAttribute("aria-controls")).toBe(panel.id);
  });

  test("arrow keys move focus and selection (automatic activation)", async () => {
    const user = userEvent.setup();
    render(<Tabs label="Event information" tabs={tabs} />);
    await user.tab();
    expect(document.activeElement).toBe(screen.getByRole("tab", { name: "Details" }));
    await user.keyboard("{ArrowRight}");
    const second = screen.getByRole("tab", { name: "Getting there" });
    expect(document.activeElement).toBe(second);
    expect(second.getAttribute("aria-selected")).toBe("true");
    expect(second.getAttribute("tabindex")).toBe("0");
    expect(screen.getByRole("tabpanel").textContent).toBe("Bus 12 stops nearby");
    await user.keyboard("{End}");
    expect(document.activeElement).toBe(screen.getByRole("tab", { name: "Access" }));
    await user.keyboard("{ArrowRight}");
    expect(document.activeElement).toBe(screen.getByRole("tab", { name: "Details" }));
  });

  test("Tab moves from the tab list to the panel, not to the next tab", async () => {
    const user = userEvent.setup();
    render(<Tabs label="Event information" tabs={tabs} />);
    await user.tab();
    await user.tab();
    expect(document.activeElement).toBe(screen.getByRole("tabpanel"));
  });
});

describe("yieldToMain and processInChunks (javascript-cost-and-inp)", () => {
  afterEach(() => {
    delete (globalThis as { scheduler?: unknown }).scheduler;
    vi.useRealTimers();
  });

  test("10 items of 20 ms with a 50 ms budget yield three times and process every item", async () => {
    let clock = 0;
    const done: number[] = [];
    const yields = await processInChunks(
      Array.from({ length: 10 }, (_, i) => i),
      (item) => { clock += 20; done.push(item); },
      50,
      () => clock,
    );
    expect(yields).toBe(3);
    expect(done).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]);
  });

  test("uses scheduler.yield() when it exists", async () => {
    const spy = vi.fn(() => Promise.resolve());
    (globalThis as { scheduler?: unknown }).scheduler = { yield: spy };
    await yieldToMain();
    expect(spy).toHaveBeenCalledTimes(1);
  });

  test("falls back to a setTimeout task when scheduler.yield() is missing", async () => {
    vi.useFakeTimers();
    let resolved = false;
    const pending = yieldToMain().then(() => { resolved = true; });
    await Promise.resolve();
    expect(resolved).toBe(false);
    await vi.runAllTimersAsync();
    await pending;
    expect(resolved).toBe(true);
  });
});
