import pkg from "../package.json";
import Icon, { IconGroup, keys, sizes, themes } from "react-crud-icons";
import type { IconName, IconSize, IconTheme } from "react-crud-icons";
import { useEffect, useRef, useState } from "react";
import type { ChangeEvent } from "react";
import Footer from "./components/Footer";

import "react-crud-icons/dist/css/react-crud-icons.css";

import "./App.scss";

const noOp = () => {};

const DEFAULT_COLOR = "#424242";
const CUSTOM_SIZE = 32;

// Options are kept in the URL so a view can be shared (e.g. ?q=arrow&theme=dark)
function readOptions() {
  const params = new URLSearchParams(window.location.search);
  const sizeParam = params.get("size");
  const pixels = Number(sizeParam);
  const size: IconSize | number =
    sizeParam && Number.isFinite(pixels) && pixels >= 8 && pixels <= 128
      ? pixels
      : sizes.includes(sizeParam as IconSize)
        ? (sizeParam as IconSize)
        : "medium";
  const themeParam = params.get("theme") as IconTheme | null;
  const colorParam = params.get("color");
  return {
    search: params.get("q") ?? "",
    size,
    theme: themeParam && themes.includes(themeParam) ? themeParam : "light",
    color: colorParam && /^#[0-9a-f]{6}$/i.test(colorParam) ? colorParam : null,
    nameVisible: params.get("names") === "1",
  };
}

function writeOptions(options: ReturnType<typeof readOptions>) {
  const params = new URLSearchParams();
  if (options.search) params.set("q", options.search);
  if (options.size !== "medium") params.set("size", String(options.size));
  if (options.theme !== "light") params.set("theme", options.theme);
  if (options.color) params.set("color", options.color);
  if (options.nameVisible) params.set("names", "1");
  const query = params.toString();
  const url =
    window.location.pathname +
    (query ? "?" + query : "") +
    window.location.hash;
  window.history.replaceState(null, "", url);
}

// JSX snippet for an icon with the current options (default values left out)
function snippet(
  name: string,
  size: IconSize | number,
  theme: IconTheme,
  color: string | null,
) {
  let props = ` name="${name}"`;
  if (size !== "medium")
    props += typeof size === "number" ? ` size={${size}}` : ` size="${size}"`;
  if (theme !== "light") props += ` theme="${theme}"`;
  if (color) props += ` color="${color}"`;
  return `<Icon${props} />`;
}

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // fallback for browsers or contexts without the async clipboard API
    const area = document.createElement("textarea");
    area.value = text;
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    area.remove();
    return ok;
  }
}

// Live toolbar showing IconGroup and the active, badge, and loading states
function ToolbarDemo() {
  const [favorite, setFavorite] = useState(false);
  const [locked, setLocked] = useState(true);
  const [comments, setComments] = useState(3);
  const [saving, setSaving] = useState(false);
  const save = () => {
    setSaving(true);
    window.setTimeout(() => setSaving(false), 1500);
  };
  return (
    <div className="toolbar-demo">
      <IconGroup label="Record actions" gap={6}>
        <Icon name="edit" tooltip="Edit" onClick={noOp} />
        <Icon
          name="save"
          tooltip={saving ? "Saving..." : "Save"}
          loading={saving}
          onClick={save}
        />
        <Icon
          name={favorite ? "favorite" : "favorite-outline"}
          tooltip="Favorite"
          active={favorite}
          onClick={() => setFavorite(!favorite)}
        />
        <Icon
          name={locked ? "lock" : "lock-open"}
          tooltip={locked ? "Unlock" : "Lock"}
          active={locked}
          onClick={() => setLocked(!locked)}
        />
        <Icon
          name="comments"
          tooltip="Add comment"
          badge={comments}
          onClick={() => setComments(comments + 1)}
        />
        <Icon
          name="delete"
          tooltip="Delete (disabled while locked)"
          disabled={locked}
          onClick={noOp}
        />
      </IconGroup>
      <p className="hint">
        Try it: click the icons, or Tab into the toolbar and use the arrow keys.
      </p>
    </div>
  );
}

const cssVariables: [string, string][] = [
  ["--crud-icon-color", "Icon color."],
  [
    "--crud-icon-hover-color",
    "Icon color on hover and focus (defaults to --crud-icon-color when set).",
  ],
  ["--crud-icon-hover-bg", "Background color on hover and focus."],
  ["--crud-icon-disabled-color", "Icon color when disabled."],
  ["--crud-icon-focus-ring", "Keyboard focus outline color."],
  ["--crud-icon-tooltip-color", "Tooltip text color."],
  ["--crud-icon-tooltip-bg", "Tooltip background color."],
  [
    "--crud-icon-radius",
    "Corner radius of the hover background (default 50%).",
  ],
  ["--crud-icon-active-color", "Icon color when active."],
  ["--crud-icon-active-bg", "Background color when active."],
  ["--crud-icon-badge-color", "Badge text color."],
  ["--crud-icon-badge-bg", "Badge background color."],
  [
    "--crud-icon-loading-color",
    "Spinner ring color (defaults to the icon color).",
  ],
];

function App() {
  const [initial] = useState(readOptions);
  const [search, setSearch] = useState(initial.search);
  const [size, setSize] = useState<IconSize | number>(initial.size);
  const [theme, setTheme] = useState<IconTheme>(initial.theme);
  const [color, setColor] = useState<string | null>(initial.color);
  const [nameVisible, setNameVisible] = useState(initial.nameVisible);
  const [copied, setCopied] = useState<string | null>(null);
  const copiedTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    writeOptions({ search, size, theme, color, nameVisible });
  }, [search, size, theme, color, nameVisible]);

  const customSize = typeof size === "number";

  const onChangeSize = (evt: ChangeEvent<HTMLSelectElement>) => {
    const value = evt.target.value;
    setSize(value === "custom" ? CUSTOM_SIZE : (value as IconSize));
  };

  const onCopy = async (name: IconName) => {
    const code = snippet(name, size, theme, color);
    const ok = await copyText(code);
    setCopied(ok ? "Copied " + code : "Could not copy " + code);
    window.clearTimeout(copiedTimer.current);
    copiedTimer.current = window.setTimeout(() => setCopied(null), 2500);
  };

  const query = search.trim().toLowerCase();
  const filteredIcons = query ? keys.filter((k) => k.includes(query)) : keys;

  return (
    <>
      <div className="App">
        <div className="evo-home">
          <header>
            <h1>
              React-CRUD-Icons <span className="version">v{pkg?.version}</span>
            </h1>

            <a
              className="github"
              href="https://github.com/evoluteur/react-crud-icons"
              aria-label="GitHub repository"
            >
              <svg
                height="32"
                viewBox="0 0 16 16"
                version="1.1"
                width="32"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"
                ></path>
              </svg>
            </a>
          </header>
          <section>
            <p>
              Set of <strong>{keys.length} SVG icons</strong> for CRUD
              applications (hand-picked among thousands of icons at{" "}
              <a
                target="_blank"
                href="https://pictogrammers.com/library/mdi/"
                rel="noopener noreferrer"
              >
                Material Design Icons
              </a>
              ), packaged as a React component with light & dark themes and
              tooltip.
            </p>
          </section>
          <br />
          <section>
            <div className="icons-options">
              <div>
                <label htmlFor="opt-theme">Theme: </label>
                <select
                  id="opt-theme"
                  onChange={(e) => setTheme(e.target.value as IconTheme)}
                  value={theme}
                >
                  <option>light</option>
                  <option>dark</option>
                  <option value="auto">auto (system)</option>
                  <option value="none">none (SVG only)</option>
                </select>
              </div>
              <div>
                <label htmlFor="opt-size">Size: </label>
                <select
                  id="opt-size"
                  onChange={onChangeSize}
                  value={customSize ? "custom" : size}
                >
                  {sizes.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                  <option value="custom">custom (px)</option>
                </select>
                {customSize && (
                  <span className="size-slider">
                    <input
                      type="range"
                      min={8}
                      max={128}
                      value={size}
                      aria-label="Icon size in pixels"
                      onChange={(e) => setSize(Number(e.target.value))}
                    />
                    <span>{size}px</span>
                  </span>
                )}
              </div>
              <div>
                <label htmlFor="opt-color">Color: </label>
                <input
                  id="opt-color"
                  type="color"
                  value={color ?? DEFAULT_COLOR}
                  onChange={(e) => setColor(e.target.value)}
                />
                {color && (
                  <button className="reset" onClick={() => setColor(null)}>
                    Reset
                  </button>
                )}
              </div>
              <div>
                <label htmlFor="opt-search">Search: </label>
                <input
                  id="opt-search"
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="search"
                  placeholder="Icon name"
                />
              </div>
              <div className="show-names">
                <label>
                  <input
                    checked={nameVisible}
                    onChange={(e) => setNameVisible(e.target.checked)}
                    type="checkbox"
                  />
                  <span>Show icon names</span>
                </label>
              </div>
            </div>
            <p className="hint">
              Click an icon to copy its code. The page address keeps your
              options, so you can share this view.
            </p>

            <div
              className={
                "icons-notext " + theme + (nameVisible ? " name-on" : "")
              }
            >
              {filteredIcons.length < 1 && (
                <div>No icons found for "{search}".</div>
              )}
              {filteredIcons.map((ico) => (
                <div key={ico}>
                  <Icon
                    name={ico}
                    tooltip={ico}
                    label={ico + " (copy code)"}
                    theme={theme}
                    size={size}
                    color={color ?? undefined}
                    onClick={() => onCopy(ico)}
                  />
                  {nameVisible && <span>{ico}</span>}
                </div>
              ))}
            </div>
            <div className="toast" role="status" aria-live="polite">
              {copied && <span>{copied}</span>}
            </div>
          </section>

          <p>
            Open Source at GitHub:{" "}
            <a href="https://github.com/evoluteur/react-crud-icons">
              evoluteur/react-crud-icons
            </a>
          </p>
          <section>
            <h3>Installation</h3>
            <p>
              The package can be installed via{" "}
              <a href="https://www.npmjs.com/package/react-crud-icons">npm</a>:
            </p>
            <code>npm install react-crud-icons --save</code>

            <p>
              React (version 17 or later) is a peer dependency and must be
              installed in your project.
            </p>
          </section>

          <section>
            <h3>Usage</h3>
            <p>
              Below is a simple example of how to use the component in a React
              view. You will also need to include the CSS file from this package
              (or provide your own). The example below shows how to include the
              CSS from this package if your build system supports requiring CSS
              files (Webpack is one that does).
            </p>

            <code>
              <br />
              import Icon from "react-crud-icons";
              <br />
              <br />
              import "react-crud-icons/dist/css/react-crud-icons.css";
              <br />
              <br />
              const ExampleComponent = () =&gt; {"("}
              <br />
              <div className="codeTab">
                <div className="codeTab">
                  {"<"}Icon
                  <br />
                  <div className="codeTab">
                    name = "edit"
                    <br />
                    tooltip = "Edit"
                    <br />
                    theme = "light"
                    <br />
                    size = "medium"
                    <br />
                    onClick = {"{"} doSomething {"}"}
                  </div>
                  {"/>"}
                </div>
                );
              </div>
              {"}"} <br />
            </code>

            <p>
              Note: Icons with an "onClick" property render as buttons: they
              take focus on tab and respond to Enter and Space. Disabled icons
              stay focusable so their tooltip remains readable.
            </p>
            <p>
              Screen readers announce the label (or the tooltip). Icons with
              neither a label, a tooltip, nor an onClick are treated as
              decorative and hidden from screen readers.
            </p>
          </section>

          <section>
            <h3>Properties</h3>
            <table>
              <tbody>
                <tr>
                  <td>name</td>
                  <td>
                    Possible values: {keys.map((k) => `"${k}"`).join(", ")}.
                  </td>
                </tr>
                <tr>
                  <td>path</td>
                  <td>
                    Custom SVG path data instead of a name (e.g. from @mdi/js).
                    Use createIconSet to add your own named icons.
                  </td>
                </tr>
                <tr>
                  <td>viewBox</td>
                  <td>SVG viewBox for custom paths (default "0 0 24 24").</td>
                </tr>
                <tr>
                  <td>size</td>
                  <td>
                    Possible values: "tiny", "small", "medium", "large", "big",
                    "huge", or a number for the icon size in pixels (e.g.
                    size=&#123;20&#125;).
                  </td>
                </tr>
                <tr>
                  <td>theme</td>
                  <td>
                    Possible values: "light", "dark", "auto" (follows the system
                    light/dark setting). Use theme="none" to display raw SVG
                    without the CSS classes and hover effect.
                  </td>
                </tr>
                <tr>
                  <td>color</td>
                  <td>
                    Icon color (any CSS color). Colors can also be set with CSS
                    variables such as --crud-icon-color and
                    --crud-icon-hover-bg.
                  </td>
                </tr>
                <tr>
                  <td>tooltip</td>
                  <td>
                    Tooltip text shown on hover and keyboard focus (also used as
                    the accessible label).
                  </td>
                </tr>
                <tr>
                  <td>tooltipPlacement</td>
                  <td>
                    Tooltip position: "bottom" (default), "top", "left", or
                    "right".
                  </td>
                </tr>
                <tr>
                  <td>label</td>
                  <td>
                    Accessible label for screen readers. Defaults to the
                    tooltip, then to the icon name for clickable icons.
                  </td>
                </tr>
                <tr>
                  <td>disabled</td>
                  <td>
                    Disable click event (icon in grey). The icon stays focusable
                    so its tooltip remains readable.
                  </td>
                </tr>
                <tr>
                  <td>active</td>
                  <td>
                    Toggled-on state (e.g. favorite, lock): highlighted icon,
                    reported to screen readers as pressed.
                  </td>
                </tr>
                <tr>
                  <td>badge</td>
                  <td>
                    Small count bubble on the corner (e.g. 3 or "new"). Numbers
                    above 99 show as "99+".
                  </td>
                </tr>
                <tr>
                  <td>loading</td>
                  <td>
                    Busy state: dims the icon, shows a spinner ring, and ignores
                    clicks.
                  </td>
                </tr>
                <tr>
                  <td>onClick</td>
                  <td>
                    Callback function triggered when the icon is clicked (or
                    activated with Enter or Space). Clickable icons render as
                    buttons with a hover effect; icons without onClick have no
                    hover effect.
                  </td>
                </tr>
                <tr>
                  <td>className</td>
                  <td>Additional CSS class name.</td>
                </tr>
                <tr>
                  <td>...</td>
                  <td>
                    Other HTML attributes (style, title, aria-*, data-*, event
                    handlers...) and ref are passed to the rendered element.
                  </td>
                </tr>
              </tbody>
            </table>
          </section>

          <section>
            <h3>TypeScript</h3>
            <p>
              The package is written in TypeScript and ships its own type
              definitions, so icon names are type-checked and autocompleted.
            </p>
            <code className="pre">{`import Icon, { keys, sizes, createIconSet } from "react-crud-icons";
import type { IconName, IconProps, IconSize, IconTheme, IconSet } from "react-crud-icons";

const name: IconName = "edit"; // "edti" would be a compile error`}</code>
          </section>

          <section>
            <h3>Icon groups (toolbars)</h3>
            <p>
              Wrap icons in an IconGroup to make an accessible toolbar with
              consistent spacing. Tab moves into and out of the group in one
              step, the arrow keys move between icons, and Home/End jump to the
              first and last icon.
            </p>
            <code className="pre">{`import Icon, { IconGroup } from "react-crud-icons";

<IconGroup label="Record actions" size="small" theme="dark">
  <Icon name="edit" tooltip="Edit" onClick={onEdit} />
  <Icon name="save" tooltip="Save" onClick={onSave} loading={saving} />
  <Icon name="delete" tooltip="Delete" onClick={onDelete} disabled={!canDelete} />
</IconGroup>`}</code>
            <ToolbarDemo />
            <table>
              <tbody>
                <tr>
                  <td>label</td>
                  <td>
                    Accessible name of the toolbar (e.g. "Record actions").
                  </td>
                </tr>
                <tr>
                  <td>orientation</td>
                  <td>
                    "horizontal" (default) or "vertical": layout and arrow-key
                    direction.
                  </td>
                </tr>
                <tr>
                  <td>gap</td>
                  <td>
                    Space between icons: a number (pixels) or any CSS length
                    (default 4px). Also settable with the --crud-icon-group-gap
                    CSS variable.
                  </td>
                </tr>
                <tr>
                  <td>size, theme, tooltipPlacement</td>
                  <td>
                    Defaults for the icons in the group (each icon can still
                    override them). Vertical groups place tooltips on the right
                    by default.
                  </td>
                </tr>
              </tbody>
            </table>
            <p>
              Other HTML attributes and ref are passed to the toolbar div. Only
              clickable icons take part in keyboard navigation; other controls
              in the toolbar (such as an input) keep their normal behavior.
            </p>
          </section>

          <section>
            <h3>Custom icons</h3>
            <p>
              Use any SVG path with the path prop. The built-in icons come from{" "}
              <a href="https://pictogrammers.com/library/mdi/">
                Material Design Icons
              </a>
              , so the{" "}
              <a href="https://www.npmjs.com/package/@mdi/js">@mdi/js</a>{" "}
              package (7,000+ icons as path strings) matches their style:
            </p>
            <code className="pre">{`import Icon from "react-crud-icons";
import { mdiRocket } from "@mdi/js";

<Icon path={mdiRocket} label="Launch" onClick={launch} />;`}</code>
            <p>
              To use your own icons by name everywhere in an app, create an icon
              set. Names are type-checked and autocompleted in TypeScript:
            </p>
            <code className="pre">{`// icons.js
import { createIconSet, defaultIcons } from "react-crud-icons";
import { mdiRocket, mdiTruck } from "@mdi/js";

export const Icon = createIconSet({
  ...defaultIcons, // keep the built-in icons (optional)
  rocket: mdiRocket,
  truck: mdiTruck,
});

// anywhere
<Icon name="rocket" tooltip="Launch" onClick={launch} />;`}</code>
            <p>Icon.names lists the names in a set.</p>
          </section>

          <section>
            <h3>Smaller bundles</h3>
            <p>
              The default Icon includes all the built-in icons (about 20 KB
              minified). Each built-in icon is also exported on its own, named
              "icon" + the icon name in PascalCase (edit → iconEdit, arrow-left
              → iconArrowLeft). An icon set built from just the icons you use
              lets bundlers drop all the others:
            </p>
            <code className="pre">{`// icons.js
import { createIconSet, iconEdit, iconSave, iconDelete } from "react-crud-icons";

export const Icon = createIconSet({
  edit: iconEdit,
  save: iconSave,
  delete: iconDelete,
});

// anywhere
<Icon name="save" tooltip="Save" onClick={save} />;`}</code>
            <p>
              With three icons, the library adds about 3-4 KB minified to an app
              instead of 20 KB. Tree-shaking needs the ES module build (used
              automatically by modern bundlers); require() always loads
              everything.
            </p>
          </section>

          <section>
            <h3>Theming with CSS variables</h3>
            <p>
              Colors can be customized with CSS variables, set on the icons or
              on any parent element (for example :root). Each variable falls
              back to the theme's default when not set.
            </p>
            <table>
              <tbody>
                {cssVariables.map(([name, description]) => (
                  <tr key={name}>
                    <td>{name}</td>
                    <td>{description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <code className="pre">{`.toolbar {
  --crud-icon-color: #1565c0;
  --crud-icon-hover-bg: #e3f2fd;
  --crud-icon-radius: 6px;
}

/* different colors in the dark theme only */
.crud-icon.dark {
  --crud-icon-hover-bg: #0d47a1;
}`}</code>
          </section>

          <section>
            <h3>License</h3>
            <p>
              <a href="https://github.com/evoluteur/react-crud-icons">
                React-CRUD-Icons
              </a>{" "}
              is Open Source with{" "}
              <a href="https://github.com/evoluteur/react-crud-icons/blob/master/LICENSE">
                MIT License
              </a>
              .
            </p>
            <p>
              Suggest a feature or report a bug at&nbsp;
              <a href="https://github.com/evoluteur/react-crud-icons/issues">
                GitHub
              </a>
              .
            </p>
            Note: React-CRUD-Icons was originally made for{" "}
            <a href="https://github.com/evoluteur/evolutility-ui-react">
              Evolutility-UI-React
            </a>
            .
          </section>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default App;
