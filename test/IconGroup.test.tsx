import { useState } from "react";
import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import Icon, { IconGroup } from "../src/Icon";

const noop = () => {};

function Toolbar() {
  return (
    <>
      <button>before</button>
      <IconGroup label="Record actions" size="small" theme="dark" gap={8}>
        <Icon name="edit" tooltip="Edit" onClick={noop} />
        <Icon name="home" tooltip="Static" />
        <Icon name="delete" tooltip="Delete" disabled onClick={noop} />
        <input aria-label="Search" />
        <Icon
          name="save"
          tooltip="Save"
          size="large"
          theme="light"
          onClick={noop}
        />
      </IconGroup>
      <button>after</button>
    </>
  );
}

describe("IconGroup", () => {
  it("renders an accessible toolbar with gap and group defaults", () => {
    render(<Toolbar />);
    const bar = screen.getByRole("toolbar", { name: "Record actions" });
    expect(bar).toHaveAttribute("aria-orientation", "horizontal");
    expect(bar.style.getPropertyValue("--crud-icon-group-gap")).toBe("8px");
    // defaults from the group, overridable per icon
    expect(screen.getByRole("button", { name: "Edit" })).toHaveClass(
      "small",
      "dark",
    );
    expect(screen.getByRole("button", { name: "Save" })).toHaveClass(
      "large",
      "light",
    );
  });

  it("is a single tab stop with arrow-key navigation", async () => {
    const user = userEvent.setup();
    render(<Toolbar />);
    const edit = screen.getByRole("button", { name: "Edit" });
    const del = screen.getByRole("button", { name: "Delete" });
    const save = screen.getByRole("button", { name: "Save" });

    screen.getByRole("button", { name: "before" }).focus();
    await user.tab();
    expect(edit).toHaveFocus();
    await user.keyboard("{ArrowRight}"); // skips the static icon
    expect(del).toHaveFocus(); // disabled icons stay reachable
    await user.keyboard("{ArrowRight}");
    expect(save).toHaveFocus();
    await user.keyboard("{ArrowRight}"); // wraps around
    expect(edit).toHaveFocus();
    await user.keyboard("{ArrowLeft}");
    expect(save).toHaveFocus();
    await user.keyboard("{Home}");
    expect(edit).toHaveFocus();
    await user.keyboard("{End}");
    expect(save).toHaveFocus();

    // only one icon is in the tab order
    expect([edit, del, save].map((b) => b.getAttribute("tabindex"))).toEqual([
      "-1",
      "-1",
      "0",
    ]);
    await user.tab(); // leaves the group in one step
    expect(screen.getByRole("button", { name: "after" })).toHaveFocus();
    await user.tab({ shift: true }); // back to the last used icon
    expect(save).toHaveFocus();
    await user.tab({ shift: true }); // the search input is its own tab stop
    expect(screen.getByRole("textbox", { name: "Search" })).toHaveFocus();
    await user.tab({ shift: true }); // skips the other icons
    expect(screen.getByRole("button", { name: "before" })).toHaveFocus();
  });

  it("does not hijack arrow keys in other controls", async () => {
    const user = userEvent.setup();
    render(<Toolbar />);
    const input = screen.getByRole("textbox", { name: "Search" });
    input.focus();
    await user.keyboard("{ArrowLeft}{ArrowRight}");
    expect(input).toHaveFocus();
  });

  it("supports vertical groups (Up/Down, tooltips on the right)", async () => {
    const user = userEvent.setup();
    const { container } = render(
      <IconGroup label="Tools" orientation="vertical">
        <Icon name="edit" tooltip="Edit" onClick={noop} />
        <Icon name="save" tooltip="Save" onClick={noop} />
      </IconGroup>,
    );
    expect(screen.getByRole("toolbar")).toHaveClass("crud-icon-group-vertical");
    expect(container.querySelector(".crud-icon-tooltip")).toHaveClass(
      "crud-icon-tooltip-right",
    );
    screen.getByRole("button", { name: "Edit" }).focus();
    await user.keyboard("{ArrowRight}"); // ignored when vertical
    expect(screen.getByRole("button", { name: "Edit" })).toHaveFocus();
    await user.keyboard("{ArrowDown}");
    expect(screen.getByRole("button", { name: "Save" })).toHaveFocus();
  });

  it("keeps tab stops updated when icons are added", async () => {
    let add: () => void = () => {};
    function Dynamic() {
      const [extra, setExtra] = useState(false);
      add = () => setExtra(true);
      return (
        <IconGroup label="Dyn">
          <Icon name="edit" tooltip="Edit" onClick={noop} />
          {extra && <Icon name="lock" tooltip="Lock" onClick={noop} />}
        </IconGroup>
      );
    }
    render(<Dynamic />);
    await act(async () => add());
    // MutationObserver callbacks run as microtasks
    await act(async () => {});
    expect(screen.getByRole("button", { name: "Lock" })).toHaveAttribute(
      "tabindex",
      "-1",
    );
    expect(screen.getByRole("button", { name: "Edit" })).toHaveAttribute(
      "tabindex",
      "0",
    );
  });
});
