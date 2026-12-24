import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useTipOpen } from "./useTipOpen";
/** A small "?" that reveals help text on hover or keyboard focus. */
export function HelpTip({ children }) {
    const { open, show, hide, click, mouse, root } = useTipOpen();
    return (_jsxs("span", { ref: root, className: "ui-helptip", children: [_jsx("button", { type: "button", "aria-label": "Help", className: "ui-helptip-btn", onPointerEnter: mouse(show), onPointerLeave: mouse(hide), onFocus: () => show(), onBlur: () => hide(), onClick: () => click(), children: "?" }), (open || undefined) && _jsx("span", { className: "ui-helptip-bubble", children: children })] }));
}
