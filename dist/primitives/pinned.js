/* In the installed app iOS sometimes keeps drawing the pinned bars where they
   were before the page moved under them, until the next scroll: the bottom
   bar was left floating in the middle of the screen (2026-12-30). A scroll of
   a pixel and back, once the page is still, puts them right. */
const WAIT = 300;
const STILL = 200; // since the last scroll: a nudge during one stops it dead
let timer = 0;
let lastScroll = 0;
let touching = false;
let listening = false;
// What brings the keyboard up. A ticked checkbox keeps the focus and doesn't.
const TYPES = "textarea, [contenteditable]:not([contenteditable='false']), input:not([type='checkbox'], [type='radio'], [type='range'], [type='button'], [type='submit'])";
const typing = () => document.activeElement?.matches?.(TYPES) ?? false;
function listen() {
    if (listening)
        return;
    listening = true;
    const touch = (event) => { touching = event.touches.length > 0; };
    window.addEventListener("scroll", () => { lastScroll = Date.now(); }, { passive: true });
    for (const name of ["touchstart", "touchend", "touchcancel"])
        window.addEventListener(name, touch, { passive: true });
}
function nudge() {
    // A finger down, a page still gliding or a keyboard up: wait it out.
    if (touching || typing() || Date.now() - lastScroll < STILL) {
        timer = window.setTimeout(nudge, STILL);
        return;
    }
    const root = document.documentElement;
    const x = window.scrollX, y = window.scrollY;
    const put = (top) => window.scrollTo({ left: x, top, behavior: "instant" });
    // A page shorter than the screen can't scroll: give it two pixels to do it in.
    const short = root.scrollHeight <= window.innerHeight + 1;
    const before = root.style.minHeight;
    if (short)
        root.style.minHeight = `${window.innerHeight + 2}px`;
    // At the very foot there is no pixel further down to go.
    const to = !short && y + window.innerHeight >= root.scrollHeight - 1 ? y - 1 : y + 1;
    put(to);
    requestAnimationFrame(() => {
        // Moved since, by a thumb or by Back finding its place: leave it there.
        if (Math.abs(window.scrollY - to) < 1)
            put(y);
        if (short)
            root.style.minHeight = before;
    });
}
/** Call after moving the page by hand, or swapping what is on it. Calls close together make one nudge. */
export function settlePinned() {
    if (typeof window === "undefined" || !("ontouchstart" in window))
        return;
    listen();
    window.clearTimeout(timer);
    timer = window.setTimeout(nudge, WAIT);
}
/** Settle the bars whenever the page gets longer or shorter. Returns the undo. */
export function watchPageHeight() {
    if (typeof ResizeObserver === "undefined" || !("ontouchstart" in window))
        return;
    listen();
    let height = document.body.offsetHeight;
    const observer = new ResizeObserver(() => {
        const now = document.body.offsetHeight;
        if (now === height)
            return;
        height = now;
        settlePinned();
    });
    observer.observe(document.body);
    return () => observer.disconnect();
}
