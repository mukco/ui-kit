import { useEffect, useRef, useState } from "react";
/** Longer than a tap's own events take, shorter than anyone meaning to close
    what a tap has just opened. */
const ONE_TAP = 500;
/** Whether a help bubble is open. A tap sends hover, focus and click in one
    go: the first two opened the bubble and the click closed it again, so on a
    phone the first tap did nothing (Markets, 2026-12-24). Hover is a mouse's
    alone, and a click that comes with the opening leaves it open. */
export function useTipOpen() {
    const [open, setOpen] = useState(false);
    const openedAt = useRef(0);
    const show = () => {
        if (!open)
            openedAt.current = Date.now();
        setOpen(true);
    };
    const hide = () => setOpen(false);
    const click = () => {
        if (!open)
            show();
        else if (Date.now() - openedAt.current > ONE_TAP)
            hide();
    };
    // Safari on a phone never focuses a tapped button, so there is no blur to
    // close on: a press anywhere else, or Escape, does it.
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const root = useRef(null);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const bubble = useRef(null);
    useEffect(() => {
        if (!open)
            return;
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const press = (e) => {
            if (!root.current?.contains(e.target) && !bubble.current?.contains(e.target))
                setOpen(false);
        };
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const key = (e) => {
            if (e.key === "Escape")
                setOpen(false);
        };
        document.addEventListener("pointerdown", press);
        document.addEventListener("keydown", key);
        return () => {
            document.removeEventListener("pointerdown", press);
            document.removeEventListener("keydown", key);
        };
    }, [open]);
    /** Only a mouse hovers: a finger's pointerenter is the start of its tap. */
    const mouse = (then) => (e) => {
        if (e.pointerType === "mouse")
            then();
    };
    return { open, show, hide, click, mouse, root, bubble };
}
