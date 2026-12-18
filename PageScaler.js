import { DEFAULT_BOTTOM_MARGIN_INCHES, DEFAULT_PAGE_HEIGHT_INCHES, DEFAULT_PAGE_HEIGHT_PIXELS, DEFAULT_PAGE_WIDTH_PIXELS, DEFAULT_TOP_MARGIN_INCHES, PIXELS_PER_INCH } from "./ScriptSettings.js";

export function scalePage(e) {
    const root = document.querySelector(":root");
    root.style.setProperty("--page-scale", getCurrentScale())
}
export function forceScale(scale){
    const root = document.querySelector(":root");
    root.style.setProperty("--page-scale", scale)
}
export function getCurrentScale() {
    return Math.min(1, window.outerWidth / DEFAULT_PAGE_WIDTH_PIXELS)
}
export function getEffectivePageHeight(){
    return DEFAULT_PAGE_HEIGHT_PIXELS * getCurrentScale();
}
export function getEffectiveInnerPageHeight(){
    return (DEFAULT_PAGE_HEIGHT_INCHES - DEFAULT_BOTTOM_MARGIN_INCHES - DEFAULT_TOP_MARGIN_INCHES) * PIXELS_PER_INCH * getCurrentScale();
}