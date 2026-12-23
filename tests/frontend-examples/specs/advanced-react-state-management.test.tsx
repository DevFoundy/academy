/*
 * Behaviour specs for Advanced React and State Management.
 * Each test imports a lesson's extracted example from ../generated/advanced-react-state-management/<lesson>/<file>
 * and asserts what the lesson claims. No fake timers are used: async examples take injectable
 * fetchers or deferred promises, so each test controls exactly when a request settles.
 * jest-dom is not installed, so assertions read textContent, attributes and query results directly.
 * Timing helpers: settle deferred promises inside `await act(async () => ...)`. Components that suspend
 * with use() are rendered (and retried via clicks) inside an awaited act, otherwise React does not
 * retry the suspended render in the test environment.
 */
import { afterEach, describe, expect, it, vi } from "vitest";
import { act, cleanup, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { StrictMode, Suspense, use, useState } from "react";

import { TicketPanel } from "../generated/advanced-react-state-management/render-commit-identity/TicketPanel";
import { Board } from "../generated/advanced-react-state-management/render-commit-identity/NestedDefinition";
import { Tabs, TabList, Tab, TabPanel } from "../generated/advanced-react-state-management/compound-controlled/Tabs";
import { SlotPicker } from "../generated/advanced-react-state-management/custom-hooks/SlotPicker";
import { parseFilters, toSearch } from "../generated/advanced-react-state-management/classify-state/boardFilters";
import { SlotBoard } from "../generated/advanced-react-state-management/colocate-lift-derive/SlotBoard";
import type { Slot } from "../generated/advanced-react-state-management/colocate-lift-derive/SlotBoard";
import { SlotBoardBuggy } from "../generated/advanced-react-state-management/colocate-lift-derive/SlotBoardBuggy";
import { repairReducer, allowedEvents } from "../generated/advanced-react-state-management/reducers-state-machines/repairMachine";
import type { ItemState } from "../generated/advanced-react-state-management/reducers-state-machines/repairMachine";
import { RepairCard } from "../generated/advanced-react-state-management/reducers-state-machines/RepairCard";
import { assignFixer, addBooking } from "../generated/advanced-react-state-management/immutable-nested/boardUpdates";
import { assignFixerMutating } from "../generated/advanced-react-state-management/immutable-nested/mutationBug";
import type { Board as BoardData } from "../generated/advanced-react-state-management/immutable-nested/mutationBug";
import { BoardProvider } from "../generated/advanced-react-state-management/context-performance/BoardProvider";
import { BookButton, PlacesLeft, renderLog } from "../generated/advanced-react-state-management/context-performance/BoardWidgets";
import { FullDayBadge, FullDayBadgeEffect, badgeRenders } from "../generated/advanced-react-state-management/might-not-need-effect/FullDayBadge";
import { BookButton as BookNowButton } from "../generated/advanced-react-state-management/might-not-need-effect/BookButton";
import { SlotFeed } from "../generated/advanced-react-state-management/effects-cleanup-races/SlotFeed";
import { connectionLog, fakeChannel } from "../generated/advanced-react-state-management/effects-cleanup-races/channel";
import { FixerProfile } from "../generated/advanced-react-state-management/effects-cleanup-races/FixerProfile";
import type { Fixer } from "../generated/advanced-react-state-management/effects-cleanup-races/useFixerProfile";
import { createLiveChannel } from "../generated/advanced-react-state-management/effect-events/liveChannel";
import { LiveAlerts } from "../generated/advanced-react-state-management/effect-events/LiveAlerts";
import { createStore } from "../generated/advanced-react-state-management/external-store/createStore";
import { SlotCardLive, book, cardRenders, slotStore } from "../generated/advanced-react-state-management/external-store/SlotCards";
import { useOnlineStatus } from "../generated/advanced-react-state-management/external-store/useOnlineStatus";
import { createQueryClient } from "../generated/advanced-react-state-management/server-state-cache/queryCache";
import type { QueryKey } from "../generated/advanced-react-state-management/server-state-cache/queryCache";
import { SlotCount } from "../generated/advanced-react-state-management/server-state-cache/SlotCount";
import { SlotsPanel } from "../generated/advanced-react-state-management/suspense-use-errors/SlotsPanel";
import { CachedSlots } from "../generated/advanced-react-state-management/suspense-use-errors/CachedSlots";
import { ErrorBoundary } from "../generated/advanced-react-state-management/suspense-use-errors/ErrorBoundary";
import { createPromiseCache } from "../generated/advanced-react-state-management/suspense-use-errors/promiseCache";
import type { SlotSummary } from "../generated/advanced-react-state-management/suspense-use-errors/SlotList";
import { IntakeForm } from "../generated/advanced-react-state-management/actions-forms/IntakeForm";
import { validate } from "../generated/advanced-react-state-management/actions-forms/intake";
import { ReserveButton } from "../generated/advanced-react-state-management/optimistic-rollback/ReserveButton";
import { ProfiledBoard } from "../generated/advanced-react-state-management/measure-first/ProfiledBoard";
import type { RenderSample } from "../generated/advanced-react-state-management/measure-first/ProfiledBoard";
import { SlotRows, rowRenders } from "../generated/advanced-react-state-management/memo-compiler/SlotRows";
import { RepairSearch, searchRenders } from "../generated/advanced-react-state-management/transitions-deferred-activity/RepairSearch";
import { IntakeTabs } from "../generated/advanced-react-state-management/transitions-deferred-activity/IntakeTabs";
import { HistoryTabs } from "../generated/advanced-react-state-management/transitions-deferred-activity/HistoryTabs";
// Importing the lesson's own test file registers its test inside this spec run.
import "../generated/advanced-react-state-management/architecture-testing/StatusFilter.test";

afterEach(cleanup);

/** A promise whose settlement the test controls. */
function deferred<T>() {
  let resolve!: (v: T) => void;
  let reject!: (e: unknown) => void;
  const promise = new Promise<T>((res, rej) => { resolve = res; reject = rej; });
  return { promise, resolve, reject };
}

describe("render-commit-identity", () => {
  it("keeps the draft when only a prop changes, and resets it when the key changes", async () => {
    const user = userEvent.setup();
    const { rerender } = render(<TicketPanel ticketId="T-12" resetOnSwitch={false} />);
    await user.type(screen.getByRole("textbox"), "Lamp flickers");
    rerender(<TicketPanel ticketId="T-13" resetOnSwitch={false} />);
    expect((screen.getByRole("textbox") as HTMLTextAreaElement).value).toBe("Lamp flickers");
    expect(screen.getByText(/Notes for T-13/)).toBeTruthy();

    cleanup();
    const second = render(<TicketPanel ticketId="T-12" resetOnSwitch />);
    await user.type(screen.getByRole("textbox"), "Lamp flickers");
    second.rerender(<TicketPanel ticketId="T-13" resetOnSwitch />);
    expect((screen.getByRole("textbox") as HTMLTextAreaElement).value).toBe("");
  });

  it("loses a nested component's state whenever the parent re-renders", async () => {
    const user = userEvent.setup();
    render(<Board />);
    const row = () => screen.getByRole("button", { name: /Row clicks/ });
    await user.click(row());
    await user.click(row());
    await user.click(row());
    expect(row().textContent).toBe("Row clicks: 3");
    await user.click(screen.getByRole("button", { name: /Refresh board/ }));
    expect(row().textContent).toBe("Row clicks: 0");
  });
});

function RepairTabs(props: { value?: string; defaultValue?: string; onValueChange?: (v: string) => void }) {
  return (
    <Tabs {...props}>
      <TabList label="Item details">
        <Tab value="intake">Intake</Tab>
        <Tab value="history">History</Tab>
        <Tab value="parts">Parts</Tab>
      </TabList>
      <TabPanel value="intake">Intake panel</TabPanel>
      <TabPanel value="history">History panel</TabPanel>
      <TabPanel value="parts">Parts panel</TabPanel>
    </Tabs>
  );
}

describe("compound-controlled", () => {
  it("uncontrolled tabs switch on click and on arrow keys, with ARIA state", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<RepairTabs defaultValue="intake" onValueChange={onValueChange} />);
    expect(screen.getByRole("tabpanel").textContent).toBe("Intake panel");
    await user.click(screen.getByRole("tab", { name: "History" }));
    expect(screen.getByRole("tabpanel").textContent).toBe("History panel");
    expect(screen.getByRole("tab", { name: "History" }).getAttribute("aria-selected")).toBe("true");
    expect(onValueChange).toHaveBeenCalledWith("history");
    await user.keyboard("{ArrowRight}");
    expect(screen.getByRole("tabpanel").textContent).toBe("Parts panel");
    await user.keyboard("{ArrowRight}");
    expect(screen.getByRole("tabpanel").textContent).toBe("Intake panel");
    const panel = screen.getByRole("tabpanel");
    expect(panel.getAttribute("aria-labelledby")).toBe(screen.getByRole("tab", { name: "Intake" }).id);
  });

  it("controlled tabs only report changes; the parent decides", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<RepairTabs value="intake" onValueChange={onValueChange} />);
    await user.click(screen.getByRole("tab", { name: "Parts" }));
    expect(onValueChange).toHaveBeenCalledWith("parts");
    expect(screen.getByRole("tabpanel").textContent).toBe("Intake panel");

    function Parent() {
      const [v, setV] = useState("intake");
      return <RepairTabs value={v} onValueChange={setV} />;
    }
    cleanup();
    render(<Parent />);
    await user.click(screen.getByRole("tab", { name: "Parts" }));
    expect(screen.getByRole("tabpanel").textContent).toBe("Parts panel");
  });

  it("throws a descriptive error when a part is rendered outside Tabs", () => {
    const spy = vi.spyOn(console, "error").mockImplementation(() => {});
    expect(() => render(<Tab value="x">Lonely</Tab>)).toThrow("Tab parts must be rendered inside <Tabs>");
  });
});

describe("custom-hooks", () => {
  it("two components calling the same hook keep independent state", async () => {
    const user = userEvent.setup();
    render(
      <>
        <SlotPicker label="Saturday" slots={["10:00", "11:00"]} />
        <SlotPicker label="Sunday" slots={["10:00", "11:00"]} />
      </>,
    );
    const [satTen] = screen.getAllByRole("checkbox", { name: "10:00" });
    await user.click(satTen!);
    expect(screen.getByText(/Saturday: 1 selected/)).toBeTruthy();
    expect(screen.getByText(/Sunday: 0 selected/)).toBeTruthy();
    await user.click(satTen!);
    expect(screen.getByText(/Saturday: 0 selected/)).toBeTruthy();
  });
});

describe("classify-state", () => {
  it("parses forgivingly and round-trips to a canonical query string", () => {
    expect(parseFilters("?category=boats&day=tomorrow&q=%20lamp%20")).toEqual({ day: null, category: "all", q: " lamp " });
    expect(parseFilters("?day=2026-12-19&category=bikes")).toEqual({ day: "2026-12-19", category: "bikes", q: "" });
    expect(toSearch(parseFilters("?q=toaster&category=all&day=2026-12-19"))).toBe("?day=2026-12-19&q=toaster");
    expect(toSearch(parseFilters(""))).toBe("");
  });
});

describe("colocate-lift-derive", () => {
  const initial: Slot[] = [
    { id: "s1", title: "Lamps", category: "electrical", capacity: 3, booked: 1 },
    { id: "s2", title: "Bike brakes", category: "bikes", capacity: 2, booked: 1 },
  ];
  const updated: Slot[] = [initial[0]!, { ...initial[1]!, title: "Bike brakes and gears", booked: 2 }];

  it("the derived version always shows the current slot and drops a hidden selection", async () => {
    const user = userEvent.setup();
    const { rerender } = render(<SlotBoard slots={initial} />);
    expect(screen.getByText("3 free places")).toBeTruthy();
    await user.click(screen.getByRole("button", { name: "Bike brakes" }));
    rerender(<SlotBoard slots={updated} />);
    expect(screen.getByText("Selected: Bike brakes and gears (2/2)")).toBeTruthy();
    await user.click(screen.getByRole("button", { name: "Lamps" }));
    await user.click(screen.getByRole("button", { name: "Bikes only" }));
    expect(screen.getByText("Selected: none")).toBeTruthy();
  });

  it("the duplicated version keeps a stale copy and a contradictory selection", async () => {
    const user = userEvent.setup();
    const { rerender } = render(<SlotBoardBuggy slots={initial} />);
    await user.click(screen.getByRole("button", { name: "Bike brakes" }));
    rerender(<SlotBoardBuggy slots={updated} />);
    expect(screen.getByText("Selected: Bike brakes")).toBeTruthy();
    await user.click(screen.getByRole("button", { name: "Lamps" }));
    await user.click(screen.getByRole("button", { name: "Bikes only" }));
    expect(screen.queryByRole("button", { name: "Lamps" })).toBeNull();
    expect(screen.getByText("Selected: Lamps")).toBeTruthy();
  });
});

describe("reducers-state-machines", () => {
  it("follows the allowed transitions and ignores invalid events by returning the same object", () => {
    const received: ItemState = { status: "received" };
    const diagnosing = repairReducer(received, { type: "assign", fixerId: "f1" });
    expect(diagnosing).toEqual({ status: "diagnosing", fixerId: "f1" });
    expect(repairReducer(diagnosing, { type: "collect" })).toBe(diagnosing);
    const waiting = repairReducer(diagnosing, { type: "need-part", part: "fuse" });
    expect(waiting).toEqual({ status: "awaiting-part", fixerId: "f1", part: "fuse" });
    const repairing = repairReducer(waiting, { type: "part-arrived" });
    const failed = repairReducer(repairing, { type: "finish", success: false, reason: "motor burnt out" });
    expect(failed).toEqual({ status: "unrepairable", reason: "motor burnt out" });
    expect(repairReducer(failed, { type: "collect" })).toEqual({ status: "collected", outcome: "unrepairable" });
    expect(allowedEvents({ status: "collected", outcome: "fixed" })).toEqual([]);
  });

  it("the card renders only the actions the current state allows", async () => {
    const user = userEvent.setup();
    render(<RepairCard item="Toaster" />);
    expect(screen.getAllByRole("button").map((b) => b.textContent)).toEqual(["Assign fixer"]);
    await user.click(screen.getByRole("button", { name: "Assign fixer" }));
    expect(screen.getAllByRole("button").map((b) => b.textContent)).toEqual(["Order part", "Start repair"]);
    await user.click(screen.getByRole("button", { name: "Order part" }));
    expect(screen.getByText("Waiting for: fuse")).toBeTruthy();
    await user.click(screen.getByRole("button", { name: "Part arrived" }));
    await user.click(screen.getByRole("button", { name: "Mark fixed" }));
    await user.click(screen.getByRole("button", { name: "Collected" }));
    expect(screen.getByText("Status: collected")).toBeTruthy();
    expect(screen.queryAllByRole("button")).toHaveLength(0);
  });
});

describe("immutable-nested", () => {
  const makeBoard = (): BoardData => ({
    days: [
      { id: "sat", slots: [{ id: "s1", fixerId: null, bookings: [] }, { id: "s2", fixerId: null, bookings: [] }] },
      { id: "sun", slots: [{ id: "s3", fixerId: null, bookings: [] }] },
    ],
  });

  it("copies only the path to the change and shares everything else", () => {
    const board = makeBoard();
    const next = assignFixer(board, "sat", "s2", "fixer-7");
    expect(next).not.toBe(board);
    expect(next.days[0]).not.toBe(board.days[0]);
    expect(next.days[0]!.slots[1]).toEqual({ id: "s2", fixerId: "fixer-7", bookings: [] });
    expect(next.days[0]!.slots[0]).toBe(board.days[0]!.slots[0]);
    expect(next.days[1]).toBe(board.days[1]);
    expect(board.days[0]!.slots[1]!.fixerId).toBeNull();
    const booked = addBooking(next, "sat", "s2", { visitor: "Ana", item: "lamp" });
    expect(booked.days[0]!.slots[1]!.bookings).not.toBe(next.days[0]!.slots[1]!.bookings);
    expect(next.days[0]!.slots[1]!.bookings).toHaveLength(0);
  });

  it("the mutating version returns the same reference, so Object.is sees no change", () => {
    const board = makeBoard();
    const snapshot = board.days[0]!.slots[0]!;
    const next = assignFixerMutating(board, "sat", "s1", "fixer-2");
    expect(Object.is(next, board)).toBe(true);
    expect(snapshot.fixerId).toBe("fixer-2");
  });
});

describe("context-performance", () => {
  it("components reading only the dispatch context do not re-render on state changes", async () => {
    const user = userEvent.setup();
    renderLog.length = 0;
    render(
      <BoardProvider capacity={3}>
        <PlacesLeft />
        <BookButton />
      </BoardProvider>,
    );
    await user.click(screen.getByRole("button", { name: "Book a place" }));
    await user.click(screen.getByRole("button", { name: "Book a place" }));
    expect(screen.getByText("1 places left")).toBeTruthy();
    expect(renderLog.filter((n) => n === "PlacesLeft")).toHaveLength(3);
    expect(renderLog.filter((n) => n === "BookButton")).toHaveLength(1);
  });
});

describe("might-not-need-effect", () => {
  it("an effect-computed flag renders a stale frame first; the derived flag does not", () => {
    badgeRenders.length = 0;
    render(<FullDayBadgeEffect booked={3} capacity={3} />);
    expect(badgeRenders).toEqual(["effect:false", "effect:true"]);
    badgeRenders.length = 0;
    render(<FullDayBadge booked={3} capacity={3} />);
    expect(badgeRenders).toEqual(["derived:true"]);
  });

  it("the follow-up to a click lives in the click handler", async () => {
    const user = userEvent.setup();
    const request = deferred<void>();
    render(<BookNowButton onBook={() => request.promise} />);
    await user.click(screen.getByRole("button", { name: "Book this slot" }));
    expect(screen.getByRole("status").textContent).toBe("");
    await act(async () => request.resolve());
    expect(screen.getByRole("status").textContent).toBe("Booked. We have emailed your confirmation.");
  });

  it("a failed booking is announced, and the button is disabled only while the request runs", async () => {
    const user = userEvent.setup();
    const request = deferred<void>();
    render(<BookNowButton onBook={() => request.promise} />);
    const button = screen.getByRole("button", { name: "Book this slot" }) as HTMLButtonElement;
    await user.click(button);
    expect(button.disabled).toBe(true);
    await act(async () => request.reject(new Error("full")));
    expect(screen.getByRole("status").textContent).toBe("We could not book this slot. Please try again.");
    expect(button.disabled).toBe(false);
  });
});

describe("effects-cleanup-races", () => {
  it("StrictMode runs setup, cleanup, setup on mount; dependency changes clean up first", () => {
    connectionLog.length = 0;
    const { rerender, unmount } = render(<StrictMode><SlotFeed day="sat" channel={fakeChannel} /></StrictMode>);
    expect(connectionLog).toEqual(["connect:slots-sat", "disconnect:slots-sat", "connect:slots-sat"]);
    rerender(<StrictMode><SlotFeed day="sun" channel={fakeChannel} /></StrictMode>);
    unmount();
    expect(connectionLog.slice(3)).toEqual(["disconnect:slots-sat", "connect:slots-sun", "disconnect:slots-sun"]);
  });

  it("ignores a stale response that arrives after a newer one, and aborts the old request", async () => {
    const pending = new Map<string, { d: ReturnType<typeof deferred<Fixer>>; signal: AbortSignal }>();
    const fetchFixer = (id: string, signal: AbortSignal) => {
      const d = deferred<Fixer>();
      pending.set(id, { d, signal });
      return d.promise;
    };
    const { rerender } = render(<FixerProfile fixerId="ana" fetchFixer={fetchFixer} />);
    expect(screen.getByRole("status").textContent).toBe("Loading fixer...");
    rerender(<FixerProfile fixerId="ben" fetchFixer={fetchFixer} />);
    expect(pending.get("ana")!.signal.aborted).toBe(true);
    await act(async () => pending.get("ben")!.d.resolve({ id: "ben", name: "Ben Okafor", skills: [] }));
    await act(async () => pending.get("ana")!.d.resolve({ id: "ana", name: "Ana Silva", skills: [] }));
    expect(screen.getByRole("heading").textContent).toBe("Ben Okafor");
  });

  it("shows an error state when the request fails", async () => {
    const fetchFixer = () => Promise.reject(new Error("Server unavailable"));
    render(<FixerProfile fixerId="ana" fetchFixer={fetchFixer} />);
    expect((await screen.findByRole("alert")).textContent).toBe("Could not load fixer: Server unavailable");
  });
});

describe("effect-events", () => {
  it("reads the latest muted value without reconnecting; a new day reconnects", () => {
    const channel = createLiveChannel();
    const alerts: { text: string; sound: boolean }[] = [];
    const onAlert = (a: { text: string; sound: boolean }) => alerts.push(a);
    const { rerender } = render(<LiveAlerts day="sat" muted={false} channel={channel} onAlert={onAlert} />);
    rerender(<LiveAlerts day="sat" muted={true} channel={channel} onAlert={onAlert} />);
    rerender(<LiveAlerts day="sat" muted={false} channel={channel} onAlert={onAlert} />);
    rerender(<LiveAlerts day="sat" muted={true} channel={channel} onAlert={onAlert} />);
    expect(channel.log).toEqual(["connect:bookings-sat"]);
    act(() => channel.emit("bookings-sat", "Ana booked 10:00"));
    expect(alerts).toEqual([{ text: "Ana booked 10:00", sound: false }]);
    rerender(<LiveAlerts day="sun" muted={true} channel={channel} onAlert={onAlert} />);
    expect(channel.log).toEqual(["connect:bookings-sat", "disconnect:bookings-sat", "connect:bookings-sun"]);
  });
});

describe("external-store", () => {
  it("setState skips listeners when the state object is unchanged", () => {
    const store = createStore({ n: 0 });
    const listener = vi.fn();
    const off = store.subscribe(listener);
    store.setState((s) => s);
    expect(listener).not.toHaveBeenCalled();
    store.setState((s) => ({ n: s.n + 1 }));
    expect(listener).toHaveBeenCalledTimes(1);
    off();
  });

  it("re-renders only the card whose selected slice changed, and unsubscribes on unmount", () => {
    cardRenders.length = 0;
    const { unmount } = render(<><SlotCardLive id="s1" /><SlotCardLive id="s2" /></>);
    expect(cardRenders).toEqual(["s1", "s2"]);
    act(() => book("s1"));
    expect(screen.getByText("s1: 1 booked")).toBeTruthy();
    expect(cardRenders).toEqual(["s1", "s2", "s1"]);
    const before = vi.fn();
    slotStore.subscribe(before);
    unmount();
    act(() => book("s2"));
    expect(cardRenders).toEqual(["s1", "s2", "s1"]);
    expect(before).toHaveBeenCalledTimes(1);
  });

  it("useOnlineStatus follows the browser's online and offline events", () => {
    function Status() {
      return <p>{useOnlineStatus() ? "Online" : "Offline"}</p>;
    }
    const onLine = vi.spyOn(navigator, "onLine", "get").mockReturnValue(true);
    render(<Status />);
    expect(screen.getByText("Online")).toBeTruthy();
    onLine.mockReturnValue(false);
    act(() => { window.dispatchEvent(new Event("offline")); });
    expect(screen.getByText("Offline")).toBeTruthy();
    onLine.mockRestore();
  });
});

describe("server-state-cache", () => {
  it("deduplicates requests for the same key and revalidates with stale data visible", async () => {
    const requests: { key: QueryKey; d: ReturnType<typeof deferred<number>> }[] = [];
    const fetchCount = (key: QueryKey) => {
      const d = deferred<number>();
      requests.push({ key, d });
      return d.promise;
    };
    const client = createQueryClient();
    render(
      <StrictMode>
        <SlotCount client={client} day="sat" fetchCount={fetchCount} />
        <SlotCount client={client} day="sat" fetchCount={fetchCount} />
      </StrictMode>,
    );
    expect(screen.getAllByRole("status")).toHaveLength(2);
    expect(requests).toHaveLength(1);
    await act(async () => requests[0]!.d.resolve(6));
    expect(screen.getAllByText("6 free places")).toHaveLength(2);

    act(() => client.invalidate(["slots"]));
    expect(requests).toHaveLength(2);
    expect(screen.getAllByText("6 free places (refreshing)")).toHaveLength(2);
    await act(async () => requests[1]!.d.resolve(5));
    expect(screen.getAllByText("5 free places")).toHaveLength(2);
  });

  it("keeps fresh entries without refetching and shows errors per key", async () => {
    let t = 0;
    const client = createQueryClient({ staleTime: 1000, now: () => t });
    const fetchCount = vi.fn((key: QueryKey) => (key[1] === "bad" ? Promise.reject(new Error("Server unavailable")) : Promise.resolve(4)));
    const first = render(<SlotCount client={client} day="sat" fetchCount={fetchCount} />);
    await screen.findByText("4 free places");
    first.unmount();
    t = 500;
    render(<SlotCount client={client} day="sat" fetchCount={fetchCount} />);
    expect(screen.getByText("4 free places")).toBeTruthy();
    expect(fetchCount).toHaveBeenCalledTimes(1);
    cleanup();
    render(<SlotCount client={client} day="bad" fetchCount={fetchCount} />);
    expect((await screen.findByRole("alert")).textContent).toBe("Could not load slots. Server unavailable");
  });

  it("invalidating a failed key retries it, and isFetching shows the retry", async () => {
    const requests: ReturnType<typeof deferred<number>>[] = [];
    const fetchCount = () => { const d = deferred<number>(); requests.push(d); return d.promise; };
    const client = createQueryClient();
    render(<SlotCount client={client} day="sat" fetchCount={fetchCount} />);
    await act(async () => requests[0]!.reject(new Error("offline")));
    expect(screen.getByRole("alert").textContent).toBe("Could not load slots. offline");
    act(() => client.invalidate(["slots", "sat"]));
    expect(requests).toHaveLength(2);
    expect(client.get(["slots", "sat"])).toMatchObject({ status: "error", isFetching: true });
    await act(async () => requests[1]!.resolve(4));
    expect(screen.getByText("4 free places")).toBeTruthy();
  });
});

describe("suspense-use-errors", () => {
  it("shows loading, then success; an empty result shows the empty state", async () => {
    const d = deferred<SlotSummary[]>();
    // use() suspends: render inside an awaited act so React can retry when the promise settles.
    await act(async () => { render(<SlotsPanel load={() => d.promise} />); });
    expect(screen.getByRole("status").textContent).toBe("Loading slots...");
    expect(screen.getByRole("heading", { name: "Saturday's slots" })).toBeTruthy();
    await act(async () => d.resolve([{ id: "s1", title: "Lamps", free: 2 }]));
    expect((await screen.findByRole("list", { name: "Repair slots" }, { timeout: 3000 })).textContent).toBe("Lamps: 2 free");
    cleanup();
    await act(async () => { render(<SlotsPanel load={() => Promise.resolve([])} />); });
    expect(await screen.findByText(/No repair slots on this day yet/)).toBeTruthy();
  });

  it("a rejected promise shows the error boundary, and Try again recovers", async () => {
    const quiet = vi.spyOn(console, "error").mockImplementation(() => {});
    const user = userEvent.setup();
    let attempt = 0;
    const load = () => {
      attempt++;
      return attempt === 1 ? Promise.reject(new Error("timeout")) : Promise.resolve([{ id: "s2", title: "Bikes", free: 1 }]);
    };
    await act(async () => { render(<SlotsPanel load={load} />); });
    const alert = await screen.findByRole("alert", {}, { timeout: 3000 });
    expect(alert.textContent).toContain("We could not load the slots: timeout");
    await act(async () => { await user.click(screen.getByRole("button", { name: "Try again" })); });
    expect((await screen.findByRole("list")).textContent).toBe("Bikes: 1 free");
    expect(screen.queryByRole("alert")).toBeNull();
    quiet.mockRestore();
  });

  /** Requests that stay open until the test settles them, so a loop shows as an extra request. */
  function openRequests<T>() {
    const requests: ReturnType<typeof deferred<T>>[] = [];
    const load = () => { const d = deferred<T>(); requests.push(d); return d.promise; };
    return { requests, load };
  }

  it("the promise cache sends one request, clears the fallback and never loops", async () => {
    const { requests, load } = openRequests<SlotSummary[]>();
    const cache = createPromiseCache<SlotSummary[]>(load);
    const view = () => (
      <StrictMode><Suspense fallback={<p role="status">Loading slots...</p>}><CachedSlots cache={cache} day="sat" /></Suspense></StrictMode>
    );
    const { rerender } = await act(async () => render(view()));
    expect(screen.getByRole("status").textContent).toBe("Loading slots...");
    expect(requests).toHaveLength(1);
    await act(async () => requests[0]!.resolve([{ id: "s1", title: "Lamps", free: 2 }]));
    expect(requests).toHaveLength(1);
    expect(screen.queryByRole("status")).toBeNull();
    expect(screen.getByRole("list", { name: "Repair slots" }).textContent).toBe("Lamps: 2 free");
    await act(async () => rerender(view()));
    expect(requests).toHaveLength(1);
  });

  it("the promise cache keeps a failure until it is cleared, then sends one new request", async () => {
    const quiet = vi.spyOn(console, "error").mockImplementation(() => {});
    const { requests, load } = openRequests<SlotSummary[]>();
    const cache = createPromiseCache<SlotSummary[]>(load);
    await act(async () => {
      render(
        <ErrorBoundary fallback={(error, reset) => <button onClick={() => { cache.clear("sat"); reset(); }}>Try again: {error.message}</button>}>
          <Suspense fallback={<p role="status">Loading slots...</p>}><CachedSlots cache={cache} day="sat" /></Suspense>
        </ErrorBoundary>,
      );
    });
    await act(async () => requests[0]!.reject(new Error("timeout")));
    expect(requests).toHaveLength(1);
    const retry = screen.getByRole("button", { name: "Try again: timeout" });
    await act(async () => retry.click());
    expect(requests).toHaveLength(2);
    expect(screen.getByRole("status")).toBeTruthy();
    await act(async () => requests[1]!.resolve([]));
    expect(requests).toHaveLength(2);
    expect(screen.getByText(/No repair slots on this day yet/)).toBeTruthy();
    quiet.mockRestore();
  });

  it("the lesson's warning holds: fetchQuery passed to use() requests again whenever a request settles", async () => {
    const { requests, load } = openRequests<number>();
    const client = createQueryClient();
    function Looping() { return <p>{use(client.fetchQuery(["slots", "sat"], load))} free places</p>; }
    await act(async () => { render(<Suspense fallback={<p role="status">Loading</p>}><Looping /></Suspense>); });
    for (let settled = 1; settled <= 3; settled++) {
      await act(async () => requests.at(-1)!.resolve(6));
      expect(requests).toHaveLength(settled + 1);
      expect(screen.getByRole("status").textContent).toBe("Loading");
    }
  });
});

describe("actions-forms", () => {
  it("returns validation errors as state and keeps what was typed", async () => {
    const user = userEvent.setup();
    const createTicket = vi.fn(async () => "T-1");
    render(<IntakeForm createTicket={createTicket} />);
    await user.type(screen.getByRole("textbox", { name: "Visitor" }), "Ana");
    await user.click(screen.getByRole("button", { name: "Create ticket" }));
    expect(await screen.findByText("Enter the item being repaired.")).toBeTruthy();
    expect(screen.getByText("Describe the fault in at least 10 characters.")).toBeTruthy();
    expect(screen.queryByText("Enter the visitor's name.")).toBeNull();
    expect((screen.getByRole("textbox", { name: "Visitor" }) as HTMLInputElement).value).toBe("Ana");
    expect(createTicket).not.toHaveBeenCalled();
    expect(validate({ visitor: "", item: "", fault: "" })).toEqual({
      visitor: "Enter the visitor's name.",
      item: "Enter the item being repaired.",
      fault: "Describe the fault in at least 10 characters.",
    });
  });

  it("shows pending status from useFormStatus, then success, and resets the form", async () => {
    const user = userEvent.setup();
    const d = deferred<string>();
    render(<IntakeForm createTicket={() => d.promise} />);
    await user.type(screen.getByRole("textbox", { name: "Visitor" }), "Ana");
    await user.type(screen.getByRole("textbox", { name: "Item" }), "Desk lamp");
    await user.type(screen.getByRole("textbox", { name: "Fault" }), "Flickers when the base is moved");
    await user.click(screen.getByRole("button", { name: "Create ticket" }));
    const button = await screen.findByRole("button", { name: "Saving..." });
    expect((button as HTMLButtonElement).disabled).toBe(true);
    await act(async () => d.resolve("T-101"));
    expect(screen.getByRole("status").textContent).toBe("Ticket T-101 created.");
    expect((screen.getByRole("textbox", { name: "Visitor" }) as HTMLInputElement).value).toBe("");
    expect(screen.getByRole("button", { name: "Create ticket" })).toBeTruthy();
  });

  it("a server failure is shown as state and the input is kept", async () => {
    const user = userEvent.setup();
    render(<IntakeForm createTicket={() => Promise.reject(new Error("Database offline"))} />);
    await user.type(screen.getByRole("textbox", { name: "Visitor" }), "Ben");
    await user.type(screen.getByRole("textbox", { name: "Item" }), "Radio");
    await user.type(screen.getByRole("textbox", { name: "Fault" }), "No sound from the speaker");
    await user.click(screen.getByRole("button", { name: "Create ticket" }));
    await waitFor(() => expect(screen.getByRole("status").textContent).toBe("Could not save: Database offline"));
    expect((screen.getByRole("textbox", { name: "Item" }) as HTMLInputElement).value).toBe("Radio");
  });
});

describe("optimistic-rollback", () => {
  it("shows the optimistic count at once and adopts the server's count on success", async () => {
    const user = userEvent.setup();
    const d = deferred<number>();
    render(<ReserveButton slotId="s1" capacity={4} initialBooked={2} api={{ reserve: () => d.promise }} />);
    await user.click(screen.getByRole("button", { name: "Reserve a place" }));
    expect(screen.getByText("3 of 4 places booked")).toBeTruthy();
    await act(async () => d.resolve(4));
    expect(screen.getByText("4 of 4 places booked")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Slot full" })).toBeTruthy();
  });

  it("rolls back to the confirmed count and announces the failure", async () => {
    const user = userEvent.setup();
    const d = deferred<number>();
    render(<ReserveButton slotId="s1" capacity={4} initialBooked={2} api={{ reserve: () => d.promise }} />);
    await user.click(screen.getByRole("button", { name: "Reserve a place" }));
    expect(screen.getByText("3 of 4 places booked")).toBeTruthy();
    await act(async () => d.reject(new Error("full")));
    expect(screen.getByText("2 of 4 places booked")).toBeTruthy();
    expect(screen.getByRole("alert").textContent).toBe("That place could not be reserved. The slot may have filled up.");
  });
});

describe("measure-first", () => {
  it("Profiler reports a mount sample, then an update sample after an interaction", async () => {
    const user = userEvent.setup();
    const samples: RenderSample[] = [];
    render(<ProfiledBoard onSample={(sample) => samples.push(sample)} />);
    await user.click(screen.getByRole("button", { name: "Add booking" }));
    expect(samples.map((x) => x.id + ":" + x.phase)).toEqual(["booking-board:mount", "booking-board:update"]);
    expect(samples.every((x) => x.actualDuration >= 0)).toBe(true);
    expect(screen.getByText("1 bookings today")).toBeTruthy();
  });
});

describe("memo-compiler", () => {
  it("memo skips rows only when the callback prop is stable", async () => {
    const user = userEvent.setup();
    rowRenders.length = 0;
    render(<SlotRows stableCallback />);
    await user.type(screen.getByRole("textbox", { name: "Coordinator note" }), "abc");
    expect(rowRenders).toEqual(["s1", "s2"]);
    await user.click(screen.getByRole("button", { name: "Reserve Lamps" }));
    expect(screen.getByText("1 reserved")).toBeTruthy();
    cleanup();

    rowRenders.length = 0;
    render(<SlotRows stableCallback={false} />);
    await user.type(screen.getByRole("textbox", { name: "Coordinator note" }), "abc");
    expect(rowRenders).toHaveLength(2 + 6);
  });
});

describe("transitions-deferred-activity", () => {
  it("the deferred results catch up with the typed query", async () => {
    const user = userEvent.setup();
    searchRenders.length = 0;
    render(<RepairSearch repairs={["Desk lamp", "Lava lamp", "Toaster"]} />);
    await user.type(screen.getByRole("textbox", { name: "Search past repairs" }), "lamp");
    expect((screen.getByRole("textbox") as HTMLInputElement).value).toBe("lamp");
    await waitFor(() => expect(screen.getByRole("list", { name: "Matching repairs" }).textContent).toBe("Desk lampLava lamp"));
    expect(searchRenders.at(-1)).toBe("lamp");
  });

  it("Activity hides a tab but keeps its state", async () => {
    const user = userEvent.setup();
    render(<IntakeTabs />);
    await user.type(screen.getByRole("textbox", { name: "Intake description" }), "Kettle leaks");
    await user.click(screen.getByRole("button", { name: "Fixer notes" }));
    expect(screen.queryByRole("textbox", { name: "Intake description" })).toBeNull();
    expect(screen.getByRole("textbox", { name: "Fixer note" })).toBeTruthy();
    await user.click(screen.getByRole("button", { name: "Intake" }));
    expect((screen.getByRole("textbox", { name: "Intake description" }) as HTMLTextAreaElement).value).toBe("Kettle leaks");
  });

  it("a transition switches tabs and clears the pending state when it finishes", async () => {
    const user = userEvent.setup();
    render(<HistoryTabs renderTab={(tab) => <p>{tab} content</p>} />);
    await user.click(screen.getByRole("button", { name: "Archive" }));
    expect(await screen.findByText("archive content")).toBeTruthy();
    expect(screen.getByText("archive content").parentElement!.getAttribute("aria-busy")).toBe("false");
  });
});

