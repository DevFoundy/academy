/*
 * Verifies claims made in the UI/UX and Design Systems course examples
 * (extracted by extract.mjs into generated/uiux-design-systems/<lesson>/).
 */
import { describe, test, expect, vi, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Button } from "../generated/uiux-design-systems/component-api-design/Button";
import { Stack } from "../generated/uiux-design-systems/layout-primitives/Stack";
import { TicketForm } from "../generated/uiux-design-systems/layout-primitives/TicketForm";
import { tokensToCss } from "../generated/uiux-design-systems/dtcg-format-to-css/tokensToCss";

afterEach(cleanup);

describe("Button (component-api-design)", () => {
  test("defaults to type=button so it never submits a form by accident", () => {
    render(<Button>Show details</Button>);
    expect(screen.getByRole("button", { name: "Show details" }).getAttribute("type")).toBe("button");
  });

  test("an icon-only button gets its accessible name from label", () => {
    render(<Button icon={<svg aria-hidden="true" />} label="Close journey details" />);
    expect(screen.getByRole("button", { name: "Close journey details" })).toBeTruthy();
  });

  test("loading keeps the button focusable, marks it aria-disabled and ignores clicks", async () => {
    const onClick = vi.fn();
    render(<Button loading onClick={onClick}>Buy ticket</Button>);
    const button = screen.getByRole("button", { name: /Buy ticket/ });
    expect(button.getAttribute("aria-disabled")).toBe("true");
    expect(button.hasAttribute("disabled")).toBe(false);
    button.focus();
    expect(document.activeElement).toBe(button);
    await userEvent.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });

  test("variant and size become class names", () => {
    render(<Button variant="danger" size="large">Cancel ticket</Button>);
    expect(screen.getByRole("button").className).toBe("button button--danger button--large");
  });
});

describe("Stack (layout-primitives)", () => {
  test("sets its gap through a spacing token custom property", () => {
    const { container } = render(<Stack space="space-6"><p>One</p><p>Two</p></Stack>);
    const el = container.firstElementChild as HTMLElement;
    expect(el.className).toBe("stack");
    expect(el.style.getPropertyValue("--stack-space")).toBe("var(--space-6)");
  });

  test("the as prop keeps the right semantics", () => {
    const { container } = render(<TicketForm />);
    expect(container.querySelector("form.stack")).not.toBeNull();
    expect(screen.getByLabelText("From")).toBeTruthy();
  });
});

describe("tokensToCss (dtcg-format-to-css)", () => {
  test("produces the declarations described in the lesson", () => {
    const tokens = {
      color: {
        $type: "color",
        blue: { "600": { $value: { colorSpace: "oklch", components: [0.5, 0.14, 255], hex: "#1a5fb4" } } },
        action: { background: { $value: "{color.blue.600}", $description: "Background of primary actions" } },
      },
      space: {
        $type: "dimension",
        "3": { $value: { value: 0.75, unit: "rem" } },
        "inline-m": { $value: "{space.3}" },
      },
      duration: { fast: { $type: "duration", $value: { value: 120, unit: "ms" } } },
    };
    expect(tokensToCss(tokens)).toEqual([
      "--color-blue-600: oklch(0.5 0.14 255);",
      "--color-action-background: var(--color-blue-600);",
      "--space-3: 0.75rem;",
      "--space-inline-m: var(--space-3);",
      "--duration-fast: 120ms;",
    ]);
  });
});
