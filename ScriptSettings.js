/**
 * @typedef {Object} PageSettings
 * @property {number} Height
 * @property {number} Width
 * @property {number} TopMargin
 * @property {number} RightMargin
 * @property {number} BottomMargin
 * @property {number} LeftMargin
 */

/**
 * @typedef {Object} ElementSetting
 * @property {string} Type
 * @property {number} AdornmentStyle
 * @property {string} Background
 * @property {string} Color
 * @property {string} Font
 * @property {number} RevisionID
 * @property {string} Size
 * @property {string} Style
 * @property {string} Alignment
 * @property {number} FirstIndent
 * @property {string} Leading
 * @property {number} LeftIndent
 * @property {number} RightIndent
 * @property {number} SpaceBefore
 * @property {number} Spacing
 * @property {boolean} StartsNewPage
 * @property {string} PaginateAs
 * @property {string} ReturnKey
 * @property {string} Shortcut
 * @property {boolean} CanHide
 * @property {number} Level
 */

/**
 * @typedef {Object} ElementSettings
 * @property {ElementSetting} general
 * @property {ElementSetting} sceneheading
 * @property {ElementSetting} action
 * @property {ElementSetting} character
 * @property {ElementSetting} parenthetical
 * @property {ElementSetting} dialogue
 * @property {ElementSetting} transition
 * @property {ElementSetting} shot
 * @property {ElementSetting} sequence
 * @property {ElementSetting} newact
 * @property {ElementSetting} endofact
 * @property {ElementSetting} castlist
 */

/**
 * Either put these as position: absolute with rest of document or keep them to the side so as not to fuck with pagination
 * Show up as a editable tooltip.
 * would make navigator simpler with seperate list
 * but i wouldn't have to fuck with IDs if i just put it in flow
 * @typedef {Object} ScriptNote
 * @property {string} Color
 * @property {string} DateModified
 * @property {string} DateTime
 * @property {string} Name
 * @property {string} Type
 */

/**
 * @typedef {Object} SceneProperties
 * @property {string} Length
 * @property {string} Page
 * @property {string} Title
 */


export const DEFAULT_PAGE_WIDTH_INCHES = 8.5
export const DEFAULT_PAGE_HEIGHT_INCHES = 11
export const DEFAULT_TOP_MARGIN_INCHES = 1
export const DEFAULT_RIGHT_MARGIN_INCHES = 1
export const DEFAULT_BOTTOM_MARGIN_INCHES = 1
export const DEFAULT_LEFT_MARGIN_INCHES = 1.5
export const DEFAULT_FONT_SIZE_POINTS = 12;
export const DEFAULT_FONT_SIZE_PIXELS = 16;
export const PIXELS_PER_INCH = 96
export const DEFAULT_PAGE_HEIGHT_PIXELS = DEFAULT_PAGE_HEIGHT_INCHES * PIXELS_PER_INCH;
export const DEFAULT_PAGE_WIDTH_PIXELS = DEFAULT_PAGE_WIDTH_INCHES * PIXELS_PER_INCH
export const POINTS_PER_INCH = 72;
export const VALID_FDX_TYPES = [
    "Scene Heading",
    "Action",
    "Character",
    "Dialogue",
    "Parenthetical",
    "Transition",
    "Shot",
    "Sequence",
    "New Act",
    "End of Act",
    "Cast List",
    "Summary",
    "General",
    "Outline 1",
    "Outline 2",
    "Outline 3",
    "Note",
];
export const ALL_CAPS_ELEMENTS = ["SCENEHEADING", "CHARACTER", "SHOT", "TRANSITION", "NEWACT", "ENDOFACT"]
export const TOP_PADDING_MAP = {
    SCENEHEADING: 32,
    ACTION: 16,
    CHARACTER: 16,
    DIALOGUE: 0,
    PARENTHETICAL: 0,
    TRANSITION: 16,
    SHOT: 32,
    SEQUENCE: 0,
    NEWACT: 16,
    ENDOFACT: 32,
    CASTLIST: 0,
    SUMMARY: 0,
    GENERAL: 0,
    OUTLINE1: 0,
    OUTLINE2: 0,
    OUTLINE3: 0,
    NOTE: 0,
    CONTINUED: 0,
    TITLETEXT: 0,
}
export const HTML_TAG_NAMES = [
    "sceneheading",
    "action",
    "character",
    "dialogue",
    "parenthetical",
    "transition",
    "shot",
    "sequence",
    "newact",
    "endofact",
    "castlist",
    "summary",
    "general",
    "outline1",
    "outline2",
    "outline3",
    "note",
    "continued",
    "titletext"
]
export const EXTENSION_REGEX = /\(([\w\.\-'])*\)?$/i
export const DEFAULT_EXTENSIONS = new Set([
    "(V.O.)",
    "(O.S.)",
    "(O.C.)",
    "(CONT'D)",
    "(SUBTITLE)",
    "(TEXT)",
    "(pre-lap)",
]);
export const SCENE_INTRO_REGEX = /^(\w{1,3}|i\/{1,2})(?!.)/i
export const DEFAULT_SCENE_INTROS = new Set(["INT.", "EXT.", "I/E."]);
export const TIME_OF_DAY_REGEX = /-\s(?:\w* *)+$/i
export const DEFAULT_TIMES_OF_DAY = new Set([
    "DAY",
    "NIGHT",
    "AFTERNOON",
    "MORNING",
    "EVENING",
    "LATER",
    "MOMENTS LATER",
    "CONTINUOUS",
    "THE NEXT DAY",
    "MAGIC HOUR",
    "DAWN",
    "DUSK",
    "SAME",
    "SAME TIME",
]);
export const DEFAULT_TRANSITIONS = new Set([
    "CUT TO:",
    "FADE IN:",
    "FADE OUT.",
    "FADE TO:",
    "DISSOLVE TO:",
    "BACK TO:",
    "MATCH CUT TO:",
    "JUMP CUT TO:",
    "FADE TO BLACK.",
    "SMASH CUT TO:",
    "CUT TO BLACK.",
    "TIME CUT:",
]);
export const AUTOCOMPLETE_TAGS = ["sceneheading", "character", "transition"]
export const NOTE_ELEMENTS = ["SCRIPTNOTE", "SCENEPROPERTIES"]

/**
 * @param {string} tagStr 
 * @returns {string}
 */
export function tagToFDXType(tagStr) {
    return VALID_FDX_TYPES.at(HTML_TAG_NAMES.indexOf(tagStr.toLowerCase()))
}

/**
 * 
 * @param {Document} doc
 * @param {Settings} settings
 * @returns {PageSettings} 
 */
export function LoadPageSettings(doc) {
    /** @type {PageSettings} */
    let res = {};
    const PageLayoutEl = doc.getElementsByTagName("PageLayout")[0]
    res.TopMargin = PageLayoutEl.getAttribute("TopMargin")
    res.BottomMargin = PageLayoutEl.getAttribute("BottomMargin")
    res.LeftMargin = POINTS_PER_INCH * 1.5;
    res.RightMargin = POINTS_PER_INCH;

    const PageSizeEl = PageLayoutEl.getElementsByTagName("PageSize")[0]
    res.Height = PageSizeEl.getAttribute("Height")
    res.Width = PageSizeEl.getAttribute("Width")
    // settings.PageSettings = res;
    return res;
}

/**
 * @param {Document} doc 
 * @returns {ElementSettings}
 */
export function LoadElSettings(doc) {
    /** @type {ElementSettings} */
    let res = {};
    let settings = doc.getElementsByTagName("ElementSettings")
    for (let setting of settings) {
        res[setting.getAttribute("Type").replace(/\s/g, "").toLowerCase()] = LoadElSetting(setting)
    }
    return res;
}
/**
 * @param {Element} el
 * @returns {ElementSetting} 
 */
function LoadElSetting(el) {
    let FontSpec = el.getElementsByTagName("FontSpec")[0]
    let ParagraphSpec = el.getElementsByTagName("ParagraphSpec")[0]
    let Behavior = el.getElementsByTagName("Behavior")[0]
    let Outline = el.getElementsByTagName("Outline")[0]
    return {
        Type: el.getAttribute("Type") || "Unknown",

        AdornmentStyle: parseInt(FontSpec.getAttribute("AdornmentStyle")) || 0,
        Background: FontSpec.getAttribute("Background") || "#FFFFFFFFFFFF",
        Color: FontSpec.getAttribute("Color") || "#000000000000",
        Font: FontSpec.getAttribute("Font") || "Courier New",
        RevisionID: parseInt(FontSpec.getAttribute("RevisionID")) || 0,
        Size: parseInt(FontSpec.getAttribute("Size")) || 12,
        Style: FontSpec.getAttribute("Style") || "",

        Alignment: ParagraphSpec.getAttribute("Alignment") || "Left",
        FirstIndent: parseFloat(ParagraphSpec.getAttribute("FirstIndent")) || "0",
        Leading: ParagraphSpec.getAttribute("Leading") || "Regular",
        LeftIndent: parseFloat(ParagraphSpec.getAttribute("LeftIndent")) || 1.5,
        RightIndent: parseFloat(ParagraphSpec.getAttribute("RightIndent")) || 7.5,
        SpaceBefore: parseInt(ParagraphSpec.getAttribute("SpaceBefore")) || 0,
        Spacing: parseInt(ParagraphSpec.getAttribute("Spacing")),
        StartsNewPage: ParagraphSpec.getAttribute("StartsNewPage") === "Yes" ? true : false,

        PaginateAs: Behavior.getAttribute("PaginateAs") || "Unknown",
        ReturnKey: Behavior.getAttribute("ReturnKey") || "Unknown",
        Shortcut: Behavior.getAttribute("Shortcut") || NaN,

        CanHide: Outline ? Outline.getAttribute("CanHide") === "Yes" ? true : false : false,
        Level: Outline ? parseInt(Outline.getAttribute("Level")) || 1 : 1
    };
}
/**
 * @param {HTMLElement} child 
 * @param {HTMLElement} parent 
 * @returns {number}
 */
export function getChildElementIndex(child) {
    if (child.parentElement === null) return -1
    return Array.from(child.parentElement.children).indexOf(child)

}
export class Settings {
    /**
     * @param {ElementSettings} scriptSettings 
     * @param {PageSettings} pageSettings 
     * @param {string} watermark 
     * @param {ElementSettings} defaultScriptSettings 
     * @param {PageSettings} defaultPageSettings 
     */
    constructor(
        scriptSettings = {},
        pageSettings = {},
        watermark = "",
        defaultScriptSettings = {},
        defaultPageSettings = {}
    ) {
        /** @type {ElementSettings} */
        this.ScriptSettings = scriptSettings
        /** @type {PageSettings} */
        this.PageSettings = pageSettings
        /** @type {string} */
        this.Watermark = watermark
        /** @type {ElementSettings} */
        this.DefaultScriptSettings = defaultScriptSettings
        /** @type {PageSettings} */
        this.DefaultPageSettings = defaultPageSettings
    }
}