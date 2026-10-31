import pkg from "../package.json";
import Icon, { keys, sizes } from "react-crud-icons";
import type { IconSize, IconTheme } from "react-crud-icons";
import { useState } from "react";
import type { ChangeEvent } from "react";
import Footer from "./components/Footer";

import "react-crud-icons/dist/css/react-crud-icons.css";

import "./App.scss";

const noOp = () => {};

const cssVariables: [string, string][] = [
  ["--crud-icon-color", "Icon color."],
  ["--crud-icon-hover-color", "Icon color on hover and focus (defaults to --crud-icon-color when set)."],
  ["--crud-icon-hover-bg", "Background color on hover and focus."],
  ["--crud-icon-disabled-color", "Icon color when disabled."],
  ["--crud-icon-focus-ring", "Keyboard focus outline color."],
  ["--crud-icon-tooltip-color", "Tooltip text color."],
  ["--crud-icon-tooltip-bg", "Tooltip background color."],
  ["--crud-icon-radius", "Corner radius of the hover background (default 50%)."],
  ["--crud-icon-active-color", "Icon color when active."],
  ["--crud-icon-active-bg", "Background color when active."],
  ["--crud-icon-badge-color", "Badge text color."],
  ["--crud-icon-badge-bg", "Badge background color."],
  ["--crud-icon-loading-color", "Spinner ring color (defaults to the icon color)."],
];

function App() {
  const [search, setSearch] = useState<string | null>(null);
  const [size, setSize] = useState<IconSize>("medium");
  const [theme, setTheme] = useState<IconTheme>("light");
  const [nameVisible, setNameVisible] = useState(false);

  const onChangeSize = (evt: ChangeEvent<HTMLSelectElement>) => {
    setSize(evt.target.value as IconSize);
  };

  const onChangeTheme = (evt: ChangeEvent<HTMLSelectElement>) => {
    setTheme(evt.target.value as IconTheme);
  };

  const onSearch = (evt: ChangeEvent<HTMLInputElement>) => {
    const nSearch = evt.target.value;
    setSearch(nSearch.toLowerCase());
  };

  const onToggleName = (evt: ChangeEvent<HTMLInputElement>) => {
    const bChecked = evt.target.checked;
    setNameVisible(bChecked);
  };

  const getFilteredIcons = (searchString: string | null) => {
    const mkeys = searchString
      ? keys.filter((k) => k.includes(searchString))
      : keys;
    return mkeys;
  };

  const filteredIcons = getFilteredIcons(search);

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
                <label>Theme: </label>
                <select onChange={onChangeTheme} value={theme}>
                  <option>light</option>
                  <option>dark</option>
                  <option value="auto">auto (system)</option>
                  <option value="none">none (SVG only)</option>
                </select>
              </div>
              <div>
                <label className={theme === "none" ? "silver-text" : ""}>
                  Size:{" "}
                </label>
                <select
                  onChange={onChangeSize}
                  value={size}
                  disabled={theme === "none"}
                >
                  {sizes.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </div>
              <div>
                <label>Search: </label>
                <input
                  onChange={onSearch}
                  className="search"
                  placeholder="Icon name"
                />
              </div>
              <div className="show-names">
                <label>
                  <input
                    onChange={onToggleName}
                    placeholder="Icon name"
                    type="checkbox"
                  />
                  <span>Show icon names</span>
                </label>
              </div>
            </div>
            <br />

            <div
              className={
                "icons-notext " + theme + (nameVisible ? " name-on" : "")
              }
            >
              {filteredIcons?.length < 1 && (
                <div>No icons found for "{search}".</div>
              )}
              {filteredIcons.map((ico) => (
                <div key={ico}>
                  <Icon
                    name={ico}
                    tooltip={ico}
                    theme={theme}
                    size={size}
                    onClick={noOp}
                  />
                  {nameVisible && <span>{ico}</span>}
                </div>
              ))}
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
                    Possible values: "light", "dark", "auto" (follows the
                    system light/dark setting). Use theme="none" to display raw
                    SVG without the CSS classes and hover effect.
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
                    Tooltip text shown on hover and keyboard focus (also used
                    as the accessible label).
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
            <table>
              <tbody>
                <tr>
                  <td>label</td>
                  <td>Accessible name of the toolbar (e.g. "Record actions").</td>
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
              <a href="https://pictogrammers.com/library/mdi/">Material Design Icons</a>, so the{" "}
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
