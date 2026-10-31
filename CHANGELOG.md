# Changelog

All notable changes to React-CRUD-Icons. The format is based on [Keep a Changelog](https://keepachangelog.com/), and the project follows [Semantic Versioning](https://semver.org/).

## [2.0.0] - 2026-10-31

A rewrite in TypeScript with accessibility fixes, new features, and 11 new icons. Existing code like `<Icon name="edit" tooltip="Edit" onClick={...} />` keeps working, but check the breaking changes below if you style the icons with your own CSS or import files from the package.

### Breaking changes

- **React 17 or later** is required (now a peer dependency).
- **`prop-types` removed**: props are checked by TypeScript instead. Plain JavaScript users on React 17/18 no longer get runtime warnings for invalid props (React 19 ignores propTypes anyway).
- **Package exports**: the package now has an `exports` map. Supported imports are `react-crud-icons`, `react-crud-icons/css`, and `react-crud-icons/dist/*`.
- **Markup changes** (affects custom CSS):
  - Clickable icons (with `onClick`) render as `<button>` elements instead of `<i>`.
  - The tooltip is a `<span class="crud-icon-tooltip">` instead of a `<div>`.
- **Hover effect only on clickable icons**: icons without `onClick` no longer get the hover background or pointer cursor (their tooltip still shows on hover), as the docs always described.
- **Disabled clickable icons stay focusable** (using `aria-disabled`) so keyboard users can reach them and read their tooltip; clicks are still ignored.
- **Tooltip background** is darker (`#616161` instead of grey) for WCAG AA text contrast.
- The module is marked `"use client"` for React Server Components (Next.js).

### Added

- **TypeScript**: written in TypeScript with bundled type definitions (`IconName`, `IconProps`, `IconSize`, `IconTheme`, `IconSet`, `IconPath`, `IconElement`, `TooltipPlacement`, `IconGroupProps`). Icon names are type-checked and autocompleted.
- **ES module build** (`dist/index.mjs`) alongside CommonJS.
- **11 icons** (78 in total): `account-add`, `archive`, `bell`, `favorite-outline`, `grid`, `logout`, `refresh`, `share`, `sort-asc`, `sort-desc`, `tag`.
- **Accessibility**:
  - Clickable icons are native buttons (Enter and Space work).
  - Accessible names from the `tooltip`, the new `label` prop, or the icon name; decorative icons are hidden from screen readers.
  - Tooltips show on keyboard focus; visible focus ring.
  - Clickable `theme="none"` icons are keyboard accessible.
  - Animations respect `prefers-reduced-motion`.
- **`IconGroup`** component: accessible toolbar with arrow-key navigation (one Tab stop, Home/End), horizontal or vertical layout, `gap`, and group-level `size`, `theme`, and `tooltipPlacement` defaults.
- **States**: `active` (toggled on, with `aria-pressed`), `badge` (count bubble, "99+" above 99), and `loading` (spinner ring, clicks ignored).
- **Custom icons**: `path` prop (one or several SVG paths) and `viewBox`; `createIconSet()` for typed, app-wide icon sets; `defaultIcons` export.
- **Smaller bundles**: each built-in icon is exported on its own (`iconEdit`, `iconArrowLeft`...), so an icon set with only the icons you use lets bundlers drop the others (about 3-4 KB instead of 20 KB).
- **Theming with CSS variables**: `--crud-icon-color`, `--crud-icon-hover-color`, `--crud-icon-hover-bg`, `--crud-icon-disabled-color`, `--crud-icon-focus-ring`, `--crud-icon-tooltip-color`, `--crud-icon-tooltip-bg`, `--crud-icon-radius`, `--crud-icon-active-color`, `--crud-icon-active-bg`, `--crud-icon-badge-color`, `--crud-icon-badge-bg`, `--crud-icon-loading-color`, and `--crud-icon-group-gap`.
- **`color` prop** (it was accepted before but had no effect).
- **`theme="auto"`**: follows the system light/dark setting.
- **Numeric sizes**: `size={20}` sets the icon size in pixels.
- **`tooltipPlacement`**: `"bottom"` (default), `"top"`, `"left"`, or `"right"`.
- **Pass-through props**: other HTML attributes (`style`, `title`, `aria-*`, `data-*`, event handlers...) and `ref` reach the rendered element.
- `sizes`, `themes`, and `tooltipPlacements` lists exported alongside `keys`.
- Test suite (Vitest and Testing Library).

### Fixed

- No more `null` CSS class on icons without `className`.
- CSS import path in the docs (`react-crud-icons/dist/css/react-crud-icons.css`).
- The Enter key used `keyCode` on key-up; clickable icons now use native button behavior.

### Changed

- Build: Babel 8, Dart Sass (replaces the deprecated `node-sass`), TypeScript 6. Building the library requires Node.js 22.18 or later.
- Demo: moved from Create React App to Vite 8 and React 19, written in TypeScript; adds copy-to-clipboard snippets, a color picker, pixel sizes, shareable URLs, a live toolbar, and a phone layout.

## [1.2.3] - 2023-08-03

- Added icons `link` and `documentation`; new `moon` icon.
- Added the demo project (published in `docs`).

## [1.2.2] - 2023-01-02

- Added `theme="none"` to render the raw SVG without CSS classes.

## [1.2.1] - 2022-12-14

- Added icons `arrow-left`, `arrow-right`, `home`, and `home-circle`.

## [1.2.0] - 2022-11-09

- Added icons `history`, `wand`, `sun`, and `moon`; new `info` icon (hexagon).

## [1.1.0] - 2021-10-18

- Added 9 icons: `account`, `calendar`, `clone`, `copy`, `list-bulleted`, `lock`, `lock-open`, `map-marker`, and `print`.
- Renamed icons `up2` and `down2` to `chevron-up` and `chevron-down`.

## [1.0.1] - 2020-11-23

- Default prop values: theme `"light"` and size `"medium"`.

## [1.0.0] - 2020-11-20

- First stable release.

[2.0.0]: https://github.com/evoluteur/react-crud-icons/compare/1.2.3...HEAD
[1.2.3]: https://github.com/evoluteur/react-crud-icons/compare/1.2.2...1.2.3
[1.2.2]: https://github.com/evoluteur/react-crud-icons/compare/1.2.1...1.2.2
[1.2.1]: https://github.com/evoluteur/react-crud-icons/compare/1.2.0...1.2.1
[1.2.0]: https://github.com/evoluteur/react-crud-icons/compare/1.1.0...1.2.0
[1.1.0]: https://github.com/evoluteur/react-crud-icons/compare/1.0.1...1.1.0
[1.0.1]: https://github.com/evoluteur/react-crud-icons/compare/1.0.0...1.0.1
[1.0.0]: https://github.com/evoluteur/react-crud-icons/releases/tag/1.0.0
