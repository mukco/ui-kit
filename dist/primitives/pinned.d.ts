/** Call after moving the page by hand, or swapping what is on it. Calls close together make one nudge. */
export declare function settlePinned(): void;
/** Settle the bars whenever the page gets longer or shorter. Returns the undo. */
export declare function watchPageHeight(): (() => void) | undefined;
