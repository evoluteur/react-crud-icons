import type { ForwardRefExoticComponent, ReactNode, RefAttributes, HTMLAttributes, KeyboardEvent, MouseEvent } from "react";
export declare const iconArrowLeft: string;
export declare const iconArrowRight: string;
export declare const iconHome: string;
export declare const iconHomeCircle: string;
export declare const iconApps: string;
export declare const iconEdit: string;
export declare const iconBrowse: string;
export declare const iconDelete: string;
export declare const iconSave: string;
export declare const iconAdd: string;
export declare const iconAdd2: string;
export declare const iconRemove: string;
export declare const iconClose: string;
export declare const iconSearch: string;
export declare const iconFilter: string;
export declare const iconSort: string;
export declare const iconSortAsc: string;
export declare const iconSortDesc: string;
export declare const iconList: string;
export declare const iconListBulleted: string;
export declare const iconCards: string;
export declare const iconGrid: string;
export declare const iconDashboard: string;
export declare const iconPie: string;
export declare const iconBars: string;
export declare const iconTreemap: string;
export declare const iconStats: string;
export declare const iconCalendar: string;
export declare const iconClone: string;
export declare const iconCopy: string;
export declare const iconCompare: string;
export declare const iconUpload: string;
export declare const iconDownload: string;
export declare const iconImport: string;
export declare const iconExport: string;
export declare const iconArchive: string;
export declare const iconJson: string;
export declare const iconUndo: string;
export declare const iconRefresh: string;
export declare const iconCheck: string;
export declare const iconFavorite: string;
export declare const iconFavoriteOutline: string;
export declare const iconImage: string;
export declare const iconHelp: string;
export declare const iconAlert: string;
export declare const iconInfo: string;
export declare const iconError: string;
export declare const iconBell: string;
export declare const iconLock: string;
export declare const iconLockOpen: string;
export declare const iconMapMarker: string;
export declare const iconUp: string;
export declare const iconDown: string;
export declare const iconChevronUp: string;
export declare const iconChevronDown: string;
export declare const iconExpand: string;
export declare const iconCollapse: string;
export declare const iconShow: string;
export declare const iconHide: string;
export declare const iconLink: string;
export declare const iconShare: string;
export declare const iconAccount: string;
export declare const iconAccountAdd: string;
export declare const iconLogout: string;
export declare const iconSettings: string;
export declare const iconComment: string;
export declare const iconComments: string;
export declare const iconSun: string;
export declare const iconMoon: string;
export declare const iconPaperclip: string;
export declare const iconTag: string;
export declare const iconPrint: string;
export declare const iconDots: string;
export declare const iconDotsV: string;
export declare const iconDrag: string;
export declare const iconHistory: string;
export declare const iconDocumentation: string;
export declare const iconWand: string;
/** Built-in icons: name → SVG path (24×24 viewBox). Use with createIconSet to extend or subset. */
export declare const defaultIcons: {
    "arrow-left": string;
    "arrow-right": string;
    home: string;
    "home-circle": string;
    apps: string;
    edit: string;
    browse: string;
    delete: string;
    save: string;
    add: string;
    add2: string;
    remove: string;
    close: string;
    search: string;
    filter: string;
    sort: string;
    "sort-asc": string;
    "sort-desc": string;
    list: string;
    "list-bulleted": string;
    cards: string;
    grid: string;
    dashboard: string;
    pie: string;
    bars: string;
    treemap: string;
    stats: string;
    calendar: string;
    clone: string;
    copy: string;
    compare: string;
    upload: string;
    download: string;
    import: string;
    export: string;
    archive: string;
    json: string;
    undo: string;
    refresh: string;
    check: string;
    favorite: string;
    "favorite-outline": string;
    image: string;
    help: string;
    alert: string;
    info: string;
    error: string;
    bell: string;
    lock: string;
    "lock-open": string;
    "map-marker": string;
    up: string;
    down: string;
    "chevron-up": string;
    "chevron-down": string;
    expand: string;
    collapse: string;
    show: string;
    hide: string;
    link: string;
    share: string;
    account: string;
    "account-add": string;
    logout: string;
    settings: string;
    comment: string;
    comments: string;
    sun: string;
    moon: string;
    paperclip: string;
    tag: string;
    print: string;
    dots: string;
    "dots-v": string;
    drag: string;
    history: string;
    documentation: string;
    wand: string;
};
/** Name of an icon (e.g. "home"). */
export type IconName = keyof typeof defaultIcons;
export declare const sizes: readonly ["tiny", "small", "medium", "large", "big", "huge"];
/** Named size. Icons also accept a number: the icon size in pixels. */
export type IconSize = (typeof sizes)[number];
export declare const tooltipPlacements: readonly ["bottom", "top", "left", "right"];
export type TooltipPlacement = (typeof tooltipPlacements)[number];
export declare const themes: readonly ["light", "dark", "auto", "none"];
export type IconTheme = (typeof themes)[number];
export type IconClickEvent = MouseEvent<Element> | KeyboardEvent<Element>;
/**
 * Standard HTML attributes (style, title, aria-*, data-*, event handlers...)
 * passed through to the rendered element.
 */
type PassThroughProps = Omit<HTMLAttributes<HTMLElement>, "onClick" | "children" | "dangerouslySetInnerHTML" | "id" | "className" | "color">;
/** SVG path data: one path string, or several for multi-shape icons. */
export type IconPath = string | readonly string[];
interface IconBaseProps extends PassThroughProps {
    /** SVG viewBox for custom paths (default "0 0 24 24") */
    viewBox?: string;
    /** Optional id (also used for data-id) */
    id?: string;
    /**
     * Named size (default "medium"), or a number for the icon size in pixels.
     * Numeric sizes add the same 10px padding as named sizes (size={26} matches "medium").
     */
    size?: IconSize | number;
    /**
     * "light", "dark", "auto" (follows the system light/dark setting),
     * or "none" for raw SVG without CSS classes (default "light")
     */
    theme?: IconTheme;
    /** Icon color (any CSS color). Sets the --crud-icon-color variable, or the SVG fill when theme="none". */
    color?: string;
    /** Tooltip on hover and keyboard focus (also used as the accessible label) */
    tooltip?: string;
    /** Tooltip position relative to the icon (default "bottom") */
    tooltipPlacement?: TooltipPlacement;
    /**
     * Accessible label read by screen readers.
     * Defaults to the tooltip; clickable icons fall back to the icon name.
     * Icons with neither a label nor a tooltip and no onClick are treated as decorative.
     */
    label?: string;
    /** Disable click event (icon in grey) */
    disabled?: boolean;
    /**
     * Toggled-on state (e.g. favorite, lock): highlighted icon.
     * Clickable icons also expose it to screen readers with aria-pressed.
     */
    active?: boolean;
    /** Small count bubble on the corner (e.g. 3 comments). Numbers above 99 show as "99+". */
    badge?: number | string;
    /** Busy state: shows a spinner ring and ignores clicks (e.g. while saving). */
    loading?: boolean;
    /** Callback function triggered when icon is clicked (or activated with Enter/Space) */
    onClick?: (event: IconClickEvent) => void;
    /** Extra CSS class */
    className?: string;
}
type IconSource<N extends string> = {
    /** Name of the icon (e.g. "home") */
    name: N;
    /** Custom SVG path data (takes precedence over name) */
    path?: IconPath;
} | {
    /** Name of the icon (e.g. "home") */
    name?: N;
    /** Custom SVG path data, e.g. from @mdi/js (clickable icons then need a label or tooltip) */
    path: IconPath;
};
/** Icon props: a name from the set, or a custom path. */
export type IconProps<N extends string = IconName> = IconBaseProps & IconSource<N>;
/** Element the ref points to: <button> (clickable), <i> (static) or <svg> (theme "none"). */
export type IconElement = HTMLElement | SVGSVGElement;
/** Sorted list of all icon names. */
/** An icon component bound to a set of icons (see createIconSet). */
export type IconSet<N extends string> = ForwardRefExoticComponent<IconProps<N> & RefAttributes<IconElement>> & {
    /** Sorted list of the icon names in this set. */
    names: N[];
};
/** Sorted list of all built-in icon names. */
export declare const keys: IconName[];
/** Defaults shared by the icons inside an IconGroup. */
interface IconGroupDefaults {
    size?: IconSize | number;
    theme?: IconTheme;
    tooltipPlacement?: TooltipPlacement;
}
/**
 * Create an Icon component for your own set of icons (name → SVG path).
 * Names are type-checked: <MyIcon name="..." /> only accepts names from the set.
 *
 * @example
 * const Icon = createIconSet({ ...defaultIcons, rocket: mdiRocket });
 */
export declare function createIconSet<N extends string>(icons: Record<N, IconPath>): IconSet<N>;
/** Icon component with the built-in icons. */
declare const Icon: IconSet<IconName>;
export default Icon;
export interface IconGroupProps extends Omit<HTMLAttributes<HTMLDivElement>, "children">, IconGroupDefaults {
    /** Accessible name of the toolbar (e.g. "Record actions") */
    label?: string;
    /** Layout and arrow-key direction (default "horizontal") */
    orientation?: "horizontal" | "vertical";
    /** Space between icons: a number (pixels) or any CSS length (default 4px) */
    gap?: number | string;
    /** Default size for the icons in the group */
    size?: IconSize | number;
    /** Default theme for the icons in the group */
    theme?: IconTheme;
    /** Default tooltip placement (default "bottom", or "right" when vertical) */
    tooltipPlacement?: TooltipPlacement;
    children?: ReactNode;
}
/**
 * A toolbar of icons with consistent spacing and keyboard navigation:
 * Tab enters and leaves the group, arrow keys move between icons, Home/End jump to the ends.
 */
export declare const IconGroup: ForwardRefExoticComponent<IconGroupProps & RefAttributes<HTMLDivElement>>;
