import { createContext, createElement, useContext } from "react";
const IDENTITY = {
    photoUrl: () => "",
    logoUrl: () => "",
};
export function configureSports(identity) {
    Object.assign(IDENTITY, identity);
}
export function sportsIdentity() {
    return IDENTITY;
}
const Section = createContext(null);
/**
 * One part of a page about another sport than the rest. An app with several
 * (an NBA card beside an NFL one) wraps each part; everything inside links,
 * draws logos and looks names up by `identity`, whatever configureSports said.
 * Give it a stable object, made once outside render, and a whole one: it
 * replaces the app's rather than adding to it, so without its own `link` its
 * links reload the page.
 */
export function SportsSection({ identity, children }) {
    return createElement(Section.Provider, { value: identity }, children);
}
/** The identity where this component is: its section's, else the app's. */
export function useSportsIdentity() {
    return useContext(Section) ?? IDENTITY;
}
