/** Whether a help bubble is open. A tap sends hover, focus and click in one
    go: the first two opened the bubble and the click closed it again, so on a
    phone the first tap did nothing (Markets, 2026-12-24). Hover is a mouse's
    alone, and a click that comes with the opening leaves it open. */
export declare function useTipOpen(): {
    open: boolean;
    show: () => void;
    hide: () => void;
    click: () => void;
    mouse: (then: () => void) => (e: {
        pointerType: string;
    }) => void;
    root: import("react").RefObject<any>;
    bubble: import("react").RefObject<any>;
};
