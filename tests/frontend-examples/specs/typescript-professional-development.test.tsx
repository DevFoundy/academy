/*
 * Runtime claims made in "TypeScript for Professional Development".
 * Imports the lesson code blocks extracted to ../generated/typescript-professional-development/.
 * Type-level claims are verified by tsc (@ts-expect-error lines); these specs cover what happens at runtime.
 */
import { afterEach, describe, expect, it, vi } from "vitest";
import * as memberModule from "../generated/typescript-professional-development/what-typescript-is/member";
import { describeMember } from "../generated/typescript-professional-development/what-typescript-is/describe";
import { LoanState as LoanStateEnum } from "../generated/typescript-professional-development/toolchain-and-tsconfig/loan-state-enum";
import { LoanState, isClosed } from "../generated/typescript-professional-development/toolchain-and-tsconfig/loan-state";
import { isLoanRecord, dueDates } from "../generated/typescript-professional-development/unknown-and-narrowing/guards";
import { memberIds } from "../generated/typescript-professional-development/unknown-and-narrowing/filter-defined";
import { describeEvent, type LoanEvent } from "../generated/typescript-professional-development/discriminated-unions/exhaustive";
import { SHELF } from "../generated/typescript-professional-development/object-types-and-interfaces/readonly";
import { RULES } from "../generated/typescript-professional-development/literal-types-as-const-satisfies/satisfies";
import { checkout } from "../generated/typescript-professional-development/branded-types-parse-dont-validate/checkout";
import { swapped } from "../generated/typescript-professional-development/branded-types-parse-dont-validate/plain-ids";
import { surprising } from "../generated/typescript-professional-development/generic-functions-and-constraints/no-infer";
import { createEmitter } from "../generated/typescript-professional-development/generic-types-and-defaults/emitter";
import { toGetters } from "../generated/typescript-professional-development/keyof-indexed-mapped-types/remapping";
import { buildPath } from "../generated/typescript-professional-development/template-literal-types/route-params";
import { findTools } from "../generated/typescript-professional-development/overloads-unions-generics/overloads";
import { loanLimit, firstTool } from "../generated/typescript-professional-development/type-predicates-and-assertion-functions/assert";
import { isLoanLoose } from "../generated/typescript-professional-development/type-predicates-and-assertion-functions/lying-guards";
import { readLoan } from "../generated/typescript-professional-development/type-level-restraint/loan-schema";
import { depositMessage } from "../generated/typescript-professional-development/async-and-errors/use-result";
import { fromPromise } from "../generated/typescript-professional-development/async-and-errors/result";
import { getLoan } from "../generated/typescript-professional-development/dom-events-fetch/fetch-client";
import { readSearch } from "../generated/typescript-professional-development/dom-events-fetch/query";
import { overdue } from "../generated/typescript-professional-development/migrating-from-javascript/loans.js";

describe("what-typescript-is", () => {
  it("a module that contains only types exports nothing at runtime", () => {
    expect(Object.keys(memberModule)).toEqual([]);
  });
  it("types do not check data at runtime: a wrong value flows straight through", () => {
    const fromServer = JSON.parse('{"id":"m1","name":"Ada","status":"active","maxLoans":null}');
    expect(describeMember(fromServer)).toBe("Ada (active), up to null loans");
  });
});

describe("toolchain-and-tsconfig", () => {
  it("an enum compiles to a runtime object with a reverse mapping", () => {
    expect(LoanStateEnum.Overdue).toBe(1);
    expect(LoanStateEnum[1]).toBe("Overdue");
  });
  it("the as-const alternative is a plain object of readable strings", () => {
    expect(LoanState).toEqual({ Active: "active", Overdue: "overdue", Returned: "returned" });
    expect(isClosed("returned")).toBe(true);
    expect(isClosed("active")).toBe(false);
  });
});

describe("inference-and-annotations", () => {
  it("an assertion compiles, then the missing property throws at runtime", async () => {
    await expect(import("../generated/typescript-professional-development/inference-and-annotations/annotate-vs-assert")).rejects.toThrow(TypeError);
  });
});

describe("unknown-and-narrowing", () => {
  it("any lets a bad property read compile and then throw", async () => {
    await expect(import("../generated/typescript-professional-development/unknown-and-narrowing/any-vs-unknown")).rejects.toThrow(TypeError);
  });
  it("the guard accepts valid records and rejects null and wrong shapes", () => {
    expect(isLoanRecord({ toolId: "t", memberId: "m", dueAt: 1 })).toBe(true);
    expect(isLoanRecord(null)).toBe(false);
    expect(isLoanRecord({ toolId: "t", memberId: "m", dueAt: "1" })).toBe(false);
  });
  it("dueDates ignores invalid entries and non-arrays", () => {
    expect(dueDates([{ toolId: "t", memberId: "m", dueAt: 4 }, { toolId: 1 }])).toEqual([4]);
    expect(dueDates("nope")).toEqual([]);
  });
  it("filtering with x !== undefined removes the gaps from the waitlist", () => {
    expect(memberIds).toEqual(["m-1", "m-7"]);
  });
});

describe("discriminated-unions", () => {
  it("handles every known event", () => {
    expect(describeEvent({ type: "extended", toolId: "t-1", extraDays: 3 })).toBe("t-1 extended by 3 days");
  });
  it("assertNever throws when data the types did not predict arrives", () => {
    const fromServer = { type: "lost", toolId: "t-1" } as unknown as LoanEvent;
    expect(() => describeEvent(fromServer)).toThrow(/Unhandled case/);
  });
});

describe("object-types-and-interfaces", () => {
  it("readonly is erased: code that casts the type away can still mutate", () => {
    (SHELF as string[]).push("sander");
    expect(SHELF).toContain("sander");
    expect(Object.isFrozen(SHELF)).toBe(false);
  });
});

describe("literal-types-as-const-satisfies", () => {
  it("satisfies and as const leave the runtime value unchanged and unfrozen", () => {
    expect(RULES.power).toEqual({ maxDays: 7, deposit: 20 });
    expect(Object.isFrozen(RULES)).toBe(false);
  });
});

describe("branded-types-parse-dont-validate", () => {
  it("plain strings let arguments be swapped silently", () => {
    expect(swapped).toBe("t-17 borrows m-104");
  });
  it("checkout parses, normalises and reports failures", () => {
    expect(checkout(" M-104 ", "t-17")).toBe("m-104 borrows t-17");
    expect(checkout("t-17", "m-104")).toBe('Not a member ID: "t-17"');
  });
});

describe("generic-functions-and-constraints", () => {
  it("without NoInfer the fallback widened the type and the call ran", () => {
    expect(surprising).toBe("active");
  });
});

describe("generic-types-and-defaults", () => {
  it("the emitter delivers payloads and unsubscribes", () => {
    const bus = createEmitter<{ returned: { toolId: string } }>();
    const seen: string[] = [];
    const off = bus.on("returned", (e) => seen.push(e.toolId));
    bus.emit("returned", { toolId: "t-1" });
    off();
    bus.emit("returned", { toolId: "t-2" });
    expect(seen).toEqual(["t-1"]);
  });
});

describe("keyof-indexed-mapped-types", () => {
  it("toGetters builds capitalised getter names that read live values", () => {
    const member = { id: "m-1", maxLoans: 2 };
    const g = toGetters(member);
    expect(Object.keys(g)).toEqual(["getId", "getMaxLoans"]);
    member.maxLoans = 5;
    expect(g.getMaxLoans()).toBe(5);
  });
});

describe("template-literal-types", () => {
  it("buildPath fills and encodes parameters", () => {
    expect(buildPath("/members/:memberId/loans/:loanId", { memberId: "m 1", loanId: "l-9" })).toBe("/members/m%201/loans/l-9");
  });
});

describe("overloads-unions-generics", () => {
  it("each overload returns the documented shape", () => {
    expect(findTools("t-1")).toEqual({ id: "t-1", name: "Drill" });
    expect(findTools(["t-1", "t-2"])).toHaveLength(2);
  });
});

describe("type-predicates-and-assertion-functions", () => {
  it("assertion functions throw instead of returning false", () => {
    expect(loanLimit({ id: "m-1", name: "Ada", maxLoans: 3 })).toBe(3);
    expect(() => loanLimit({ id: "m-1" })).toThrow(TypeError);
    expect(() => firstTool([])).toThrow("No tools on the shelf");
  });
  it("a loose guard lies: it accepts a loan with no due date", () => {
    expect(isLoanLoose({ toolId: "t-1" })).toBe(true);
  });
});

describe("type-level-restraint", () => {
  it("the schema validates and names the failing field", () => {
    expect(readLoan('{"toolId":"t-1","memberId":"m-104","dueAt":5,"extra":true}')).toEqual({ toolId: "t-1", memberId: "m-104", dueAt: 5 });
    expect(readLoan('{"toolId":"t-1","memberId":"m-104","dueAt":"soon"}')).toBe("dueAt: expected a number");
  });
});

describe("async-and-errors", () => {
  it("Result chains report each failure kind", () => {
    expect(depositMessage("12.5")).toBe("Deposit: 1250 pence");
    expect(depositMessage("ten")).toBe('"ten" is not an amount');
    expect(depositMessage("-1")).toBe("A deposit cannot be negative");
  });
  it("fromPromise turns a rejection into a value", async () => {
    const r = await fromPromise(Promise.reject(new Error("offline")));
    expect(r.ok).toBe(false);
  });
});

describe("dom-events-fetch", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    document.body.innerHTML = "";
  });
  it("instanceof narrowing fails loudly when the markup changes", () => {
    document.body.innerHTML = '<div id="tool-search"></div>';
    expect(() => readSearch()).toThrow("#tool-search must be an <input>");
    document.body.innerHTML = '<input id="tool-search" value="  saw ">';
    expect(readSearch()).toBe("saw");
  });
  it("getLoan returns typed failures for HTTP errors and invalid bodies", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => new Response("not found", { status: 404 })));
    expect(await getLoan("l-1")).toEqual({ ok: false, error: { kind: "http", status: 404 } });
    vi.stubGlobal("fetch", vi.fn(async () => new Response('{"toolId":"t","memberId":"m","dueAt":"soon"}', { status: 200 })));
    expect(await getLoan("l-1")).toEqual({ ok: false, error: { kind: "invalid-body", message: "dueAt: expected a number" } });
    vi.stubGlobal("fetch", vi.fn(async () => new Response('{"toolId":"t","memberId":"m","dueAt":3}', { status: 200 })));
    expect(await getLoan("l-1")).toEqual({ ok: true, value: { toolId: "t", memberId: "m", dueAt: 3 } });
  });
});

describe("migrating-from-javascript", () => {
  it("the JSDoc-typed JavaScript runs unchanged", () => {
    expect(overdue([{ toolId: "t", memberId: "m", dueAt: 1 }, { toolId: "u", memberId: "m", dueAt: 9 }], 5)).toHaveLength(1);
  });
});
