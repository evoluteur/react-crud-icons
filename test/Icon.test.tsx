import { createRef } from "react";
import type { CSSProperties } from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import Icon, {
  createIconSet,
  defaultIcons,
  iconArrowLeft,
  iconEdit,
  keys,
  sizes,
  themes,
  tooltipPlacements,
} from "../src/Icon";

const svgOf = (el: Element) => el.querySelector("svg")!;

describe("built-in icons", () => {
  it("exposes 78 sorted icon names", () => {
    expect(keys).toHaveLength(78);
    expect(keys).toEqual([...keys].sort());
    expect(Icon.names).toEqual(keys);
    expect(Object.keys(defaultIcons).sort()).toEqual(keys);
  });

  it("exports each path as an icon constant", () => {
    expect(defaultIcons.edit).toBe(iconEdit);
    expect(defaultIcons["arrow-left"]).toBe(iconArrowLeft);
  });

  it("exposes sizes, themes and tooltip placements", () => {
    expect(sizes).toEqual(["tiny", "small", "medium", "large", "big", "huge"]);
    expect(themes).toEqual(["light", "dark", "auto", "none"]);
    expect(tooltipPlacements).toEqual(["bottom", "top", "left", "right"]);
  });
});

describe("rendering", () => {
  it("renders a static icon with default size and theme", () => {
    const { container } = render(<Icon name="home" />);
    const el = container.firstElementChild!;
    expect(el.tagName).toBe("I");
    expect(el).toHaveClass("crud-icon", "medium", "light");
    expect(el).toHaveAttribute("data-id", "home");
    expect(svgOf(el).querySelector("path")).toHaveAttribute(
      "d",
      defaultIcons.home,
    );
  });

  it("applies size, theme, className and id", () => {
    const { container } = render(
      <Icon name="home" size="huge" theme="dark" className="mine" id="h1" />,
    );
    const el = container.firstElementChild!;
    expect(el).toHaveClass("crud-icon", "huge", "dark", "mine");
    expect(el).toHaveAttribute("id", "h1");
    expect(el).toHaveAttribute("data-id", "h1");
    expect(el.className).not.toMatch(/null|undefined/);
  });

  it("logs an error for an unknown icon name", () => {
    const error = vi.spyOn(console, "error").mockImplementation(() => {});
    // @ts-expect-error invalid on purpose
    render(<Icon name="nope" />);
    expect(error).toHaveBeenCalledWith('Invalid icon name "nope".');
  });
});

describe("accessibility", () => {
  it("hides decorative icons from screen readers", () => {
    const { container } = render(<Icon name="home" />);
    expect(container.firstElementChild).toHaveAttribute("aria-hidden", "true");
  });

  it("labels static icons with a tooltip as images", () => {
    render(<Icon name="home" tooltip="Home" />);
    expect(screen.getByRole("img", { name: "Home" })).toBeInTheDocument();
  });

  it("renders clickable icons as buttons named by tooltip, label or icon name", () => {
    render(
      <>
        <Icon name="edit" tooltip="Edit record" onClick={() => {}} />
        <Icon name="save" label="Save now" tooltip="Save" onClick={() => {}} />
        <Icon name="delete" onClick={() => {}} />
        <Icon
          name="add"
          aria-label="Explicit"
          label="ignored"
          onClick={() => {}}
        />
      </>,
    );
    expect(screen.getByRole("button", { name: "Edit record" })).toHaveAttribute(
      "type",
      "button",
    );
    expect(
      screen.getByRole("button", { name: "Save now" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "delete" })).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Explicit" }),
    ).toBeInTheDocument();
  });

  it("keeps the tooltip text out of the accessibility tree (no double reading)", () => {
    const { container } = render(
      <Icon name="edit" tooltip="Edit" onClick={() => {}} />,
    );
    const tip = container.querySelector(".crud-icon-tooltip")!;
    expect(tip).toHaveTextContent("Edit");
    expect(tip).toHaveAttribute("aria-hidden", "true");
  });
});

describe("clicks and keyboard", () => {
  it("calls onClick on click, Enter and Space", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<Icon name="edit" tooltip="Edit" onClick={onClick} />);
    const btn = screen.getByRole("button", { name: "Edit" });
    await user.click(btn);
    btn.focus();
    await user.keyboard("{Enter}");
    await user.keyboard(" ");
    expect(onClick).toHaveBeenCalledTimes(3);
  });

  it("keeps disabled icons focusable but ignores clicks", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<Icon name="delete" tooltip="Delete" disabled onClick={onClick} />);
    const btn = screen.getByRole("button", { name: "Delete" });
    expect(btn).toHaveAttribute("aria-disabled", "true");
    expect(btn).toHaveClass("disabled");
    await user.tab();
    expect(btn).toHaveFocus();
    await user.click(btn);
    await user.keyboard("{Enter}");
    expect(onClick).not.toHaveBeenCalled();
  });
});

describe("theme none (raw SVG)", () => {
  it("renders a bare svg without CSS classes", () => {
    const { container } = render(
      <Icon name="home" theme="none" className="raw" />,
    );
    const svg = container.firstElementChild!;
    expect(svg.tagName.toLowerCase()).toBe("svg");
    expect(svg).toHaveAttribute("class", "raw");
    expect(svg).toHaveAttribute("aria-hidden", "true");
  });

  it("is keyboard accessible when clickable", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<Icon name="add" theme="none" label="Add" onClick={onClick} />);
    const svg = screen.getByRole("button", { name: "Add" });
    expect(svg).toHaveAttribute("tabindex", "0");
    svg.focus();
    await user.keyboard("{Enter}");
    await user.keyboard(" ");
    expect(onClick).toHaveBeenCalledTimes(2);
  });

  it("uses color as fill and a numeric size as width/height", () => {
    const { container } = render(
      <Icon name="add" theme="none" color="red" size={32} />,
    );
    const svg = container.firstElementChild as SVGElement;
    expect(svg.style.fill).toBe("red");
    expect(svg).toHaveAttribute("width", "32");
    expect(svg).toHaveAttribute("height", "32");
  });
});

describe("tooltip placement", () => {
  it("adds a placement class except for the default (bottom)", () => {
    const { container } = render(
      <>
        <Icon name="edit" tooltip="a" />
        <Icon name="edit" tooltip="b" tooltipPlacement="top" />
        <Icon name="edit" tooltip="c" tooltipPlacement="right" />
      </>,
    );
    const tips = container.querySelectorAll(".crud-icon-tooltip");
    expect(tips[0].className).toBe("crud-icon-tooltip");
    expect(tips[1]).toHaveClass("crud-icon-tooltip-top");
    expect(tips[2]).toHaveClass("crud-icon-tooltip-right");
  });
});

describe("pass-through props and ref", () => {
  it("forwards HTML attributes, events and ref", async () => {
    const user = userEvent.setup();
    const ref = createRef<HTMLElement | SVGSVGElement>();
    const onMouseEnter = vi.fn();
    render(
      <Icon
        ref={ref}
        name="edit"
        tooltip="Edit"
        onClick={() => {}}
        data-testid="btn"
        title="native"
        style={{ marginLeft: 3 }}
        onMouseEnter={onMouseEnter}
      />,
    );
    const btn = screen.getByTestId("btn");
    expect(ref.current).toBe(btn);
    expect(btn.tagName).toBe("BUTTON");
    expect(btn).toHaveAttribute("title", "native");
    expect(btn.style.marginLeft).toBe("3px");
    await user.hover(btn);
    expect(onMouseEnter).toHaveBeenCalled();
  });
});

describe("color and numeric size", () => {
  it("sets the color CSS variable, which an explicit style can override", () => {
    const { container } = render(
      <>
        <Icon name="edit" color="tomato" />
        <Icon
          name="edit"
          color="tomato"
          style={{ "--crud-icon-color": "blue" } as CSSProperties}
        />
      </>,
    );
    const [a, b] = container.querySelectorAll<HTMLElement>(".crud-icon");
    expect(a.style.getPropertyValue("--crud-icon-color")).toBe("tomato");
    expect(b.style.getPropertyValue("--crud-icon-color")).toBe("blue");
  });

  it("supports numeric sizes and rejects invalid ones", () => {
    const error = vi.spyOn(console, "error").mockImplementation(() => {});
    const { container } = render(
      <>
        <Icon name="edit" size={20} />
        <Icon name="edit" size={-4} />
      </>,
    );
    const [a, b] = container.querySelectorAll<HTMLElement>(".crud-icon");
    expect(a).toHaveClass("crud-icon-custom-size");
    expect(a.style.getPropertyValue("--crud-icon-size")).toBe("20px");
    expect(b).toHaveClass("medium");
    expect(error).toHaveBeenCalledWith('Invalid icon size "-4".');
  });
});

describe("states", () => {
  it("active: highlighted and reported as pressed when clickable", () => {
    render(
      <>
        <Icon name="favorite" tooltip="Fav" active onClick={() => {}} />
        <Icon name="lock" tooltip="Lock" active={false} onClick={() => {}} />
        <Icon name="edit" tooltip="Edit" onClick={() => {}} />
      </>,
    );
    const fav = screen.getByRole("button", { name: "Fav" });
    expect(fav).toHaveClass("active");
    expect(fav).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("button", { name: "Lock" })).toHaveAttribute(
      "aria-pressed",
      "false",
    );
    expect(screen.getByRole("button", { name: "Edit" })).not.toHaveAttribute(
      "aria-pressed",
    );
  });

  it("badge: shows the count and includes it in the label", () => {
    const { container } = render(
      <>
        <Icon name="comments" tooltip="Comments" badge={3} onClick={() => {}} />
        <Icon name="comments" tooltip="Inbox" badge={150} />
      </>,
    );
    expect(
      screen.getByRole("button", { name: "Comments (3)" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("img", { name: "Inbox (99+)" }),
    ).toBeInTheDocument();
    const badges = container.querySelectorAll(".crud-icon-badge");
    expect(badges[0]).toHaveTextContent("3");
    expect(badges[1]).toHaveTextContent("99+");
    expect(badges[0]).toHaveAttribute("aria-hidden", "true");
  });

  it("loading: busy and ignores clicks", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<Icon name="save" tooltip="Save" loading onClick={onClick} />);
    const btn = screen.getByRole("button", { name: "Save" });
    expect(btn).toHaveClass("loading");
    expect(btn).toHaveAttribute("aria-busy", "true");
    expect(btn).toHaveAttribute("aria-disabled", "true");
    await user.click(btn);
    expect(onClick).not.toHaveBeenCalled();
  });

  it("exposes a loading raw SVG button as unavailable", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <Icon name="save" tooltip="Save" theme="none" loading onClick={onClick} />,
    );
    const button = screen.getByRole("button", { name: "Save" });
    expect(button).toHaveAttribute("aria-busy", "true");
    expect(button).toHaveAttribute("aria-disabled", "true");
    await user.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });
});

describe("custom icons", () => {
  it("renders a custom path, several paths and a custom viewBox", () => {
    const { container } = render(
      <>
        <Icon path="M1 1L2 2" label="One" />
        <Icon path={["M1 1", "M2 2"]} viewBox="0 0 16 16" label="Two" />
      </>,
    );
    const [a, b] = container.querySelectorAll(".crud-icon");
    expect(svgOf(a).querySelector("path")).toHaveAttribute("d", "M1 1L2 2");
    expect(svgOf(b).querySelectorAll("path")).toHaveLength(2);
    expect(svgOf(b)).toHaveAttribute("viewBox", "0 0 16 16");
  });

  it("warns when a clickable custom icon has no label", () => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    render(<Icon path="M1 1" onClick={() => {}} />);
    expect(warn).toHaveBeenCalled();
  });

  it("creates typed icon sets", () => {
    const AppIcon = createIconSet({ ...defaultIcons, rocket: "M3 3L4 4" });
    const Small = createIconSet({ dot: "M5 5" });
    expect(AppIcon.names).toContain("rocket");
    expect(AppIcon.names).toHaveLength(79);
    expect(Small.names).toEqual(["dot"]);
    const { container } = render(<Small name="dot" />);
    expect(container.querySelector("path")).toHaveAttribute("d", "M5 5");
  });
});
