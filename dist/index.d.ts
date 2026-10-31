import type { HTMLAttributes, KeyboardEvent, MouseEvent } from "react";
declare const svgPaths: {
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
    list: string;
    "list-bulleted": string;
    cards: string;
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
    json: string;
    undo: string;
    check: string;
    favorite: string;
    image: string;
    help: string;
    alert: string;
    info: string;
    error: string;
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
    account: string;
    settings: string;
    comment: string;
    comments: string;
    sun: string;
    moon: string;
    paperclip: string;
    print: string;
    dots: string;
    "dots-v": string;
    drag: string;
    history: string;
    documentation: string;
    wand: string;
};
/** Name of an icon (e.g. "home"). */
export type IconName = keyof typeof svgPaths;
export declare const sizes: readonly ["tiny", "small", "medium", "large", "big", "huge"];
/** Named size. Icons also accept a number: the icon size in pixels. */
export type IconSize = (typeof sizes)[number];
export declare const themes: readonly ["light", "dark", "auto", "none"];
export type IconTheme = (typeof themes)[number];
export type IconClickEvent = MouseEvent<Element> | KeyboardEvent<Element>;
/**
 * Standard HTML attributes (style, title, aria-*, data-*, event handlers...)
 * passed through to the rendered element.
 */
type PassThroughProps = Omit<HTMLAttributes<HTMLElement>, "onClick" | "children" | "dangerouslySetInnerHTML" | "id" | "className" | "color">;
export interface IconProps extends PassThroughProps {
    /** Name of the icon (e.g. "home") */
    name: IconName;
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
    /**
     * Accessible label read by screen readers.
     * Defaults to the tooltip; clickable icons fall back to the icon name.
     * Icons with neither a label nor a tooltip and no onClick are treated as decorative.
     */
    label?: string;
    /** Disable click event (icon in grey) */
    disabled?: boolean;
    /** Callback function triggered when icon is clicked (or activated with Enter/Space) */
    onClick?: (event: IconClickEvent) => void;
    /** Extra CSS class */
    className?: string;
}
/** Element the ref points to: <button> (clickable), <i> (static) or <svg> (theme "none"). */
export type IconElement = HTMLElement | SVGSVGElement;
/** Sorted list of all icon names. */
export declare const keys: IconName[];
declare const Icon: import("react").ForwardRefExoticComponent<IconProps & import("react").RefAttributes<IconElement>>;
export default Icon;
