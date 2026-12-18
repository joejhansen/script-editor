import { NotesTable } from "./NotesTable.js";
import { getSceneLength, numAsClosestFraction } from "./Pagination.js";
import { newNoteImageEl, ScenePropertiesEl, ScenePropertyTemplate } from "./ScriptConversion.js";
import { getChildElementIndex } from "./ScriptSettings.js";
import { State } from "./State.js";
import { getCharactersInScene } from "./UX.js"

/** @typedef {{Characters: string; Length: string; Page: string; Title: string; Content: string; [key: string]: string}} SceneProperty*/
/** @typedef {{Scenes: string; Content: string; [key: string]: string}} Character */
/** @typedef {{Color: string; Content: string; DateModified: string; DateTime: string; Type: string; [key: string]: string}} ScriptNote */
/** @typedef {{Page: string; Scene: string; Content: string; DateModified: string; DateTime: string; [key: string]: string}} Comment*/
/** @typedef {{Page: string; Scene: string; Content: string; DateModified: string; DateTime: string; [key: string]: string}} Bookmark */
/** @typedef {{Page: string; Scene: string; Content: string; DateModified: string; DateTime: string; [key: string]: string}} Beat */
/** @typedef {{Page: string; Scene: string; Content: string; DateModified: string; DateTime: string; [key: string]: string}} StructurePoint */
/** @typedef {{Page: string; Scene: string; Effect: string; Content: string; DateModified: string; DateTime: string; [key: string]: string}} Sfx */
/** @typedef {{Page: string; Scene: string; Effect: string; Content: string; DateModified: string; DateTime: string; [key: string]: string}} Vfx */
/** @typedef {{Scenes: string; Content: string; DateModified: string; DateTime: string; [key: string]: string}} Prop */

/** @typedef {{Name: string; Address: string; Owner: string; Manager: string; Insurance: string: Contact: string; Scout: string; [key: string]: string}} Location */
/** @typedef {{Brand: string; Model: string; Serial: string; Owner: string; Insurance: string; [key: string]: string}} Equipment*/
/** @typedef {{Name: string; Role: string; Scenes: string; Pages: string; Agent: string; Manager: string; Rate: string; [key: string]: string}} Talent*/
/** @typedef {{Name: string; Role: string; Department: string; Rate: string; [key: string]: string}} Crew*/


/**
 * Individual note groups as seen above.
 */
export class NoteMenu {
    static ImageURLNote = "img/material-icons/ink_pen_64dp_E3E3E3_FILL0_wght100_GRAD0_opsz48.svg";

    /**
     * @param {string} [noteType="Note"] 
     * @param {Object.<string,Object.<string,string>>} data 
     * @param {HTMLTableElement | null} [table=null] 
     */
    constructor(noteType = "Note", data = {}, table = null) {
        /**@type {string} */
        this.NoteType = noteType;
        /** @type {Object.<string,Object.<string,string>>} */
        this.Data = data;
        /** @type {HTMLTableElement} */
        this.Table = table;
        this.LastCategory = "";
    }
    /**
     * @param {string} id 
     * @param {string} cat 
     * @param {string} data 
     */
    updateNoteContent(id, cat, data) {
        this.Data[id][cat] = data;
    }
    updateNoteIDField(id, field, data) {
        this.Data[id][field] = data
    }
    updateNoteTable(id, data, table) {

    }
    /**
     * @param {string} oldKey 
     * @param {string} newKey 
     * @returns 
     */
    updateNoteCat(oldKey, newKey) {
        if (oldKey === newKey) return;
        for (const note of Object.entries(data)) {
            if (!note[oldKey]) continue;
            note[newKey] = note[oldKey]
            delete note[oldKey]
        }
    }
    /**
     * @param {string} id 
     * @param {Object.<string,string>} data 
     */
    updateNote(id, data) {
        for (const key in data) {
            this.Data[id][key] = data[key]
        }
    }
    /**
     * @param {Object.<string,string>} [data={}] 
     * @param {`${string}-${string}-${string}-${string}-${string}`} [id=window.crypto.randomUUID()] 
     */
    newNote(data = {}, id = window.crypto.randomUUID()) {
        this.Data[id] = data;
        return id;
    }
    tryNewNote(data = {}, id = window.crypto.randomUUID()) {
        if (this.Data[id]) return null;
        else return this.newNote(data, id)
    }
    /**
     * @param {string} id 
     */
    deleteNote(id) {
        delete this.Data[id];
    }
    /**
     * @param {FocusEvent} e 
     */
    handleHeaderFocusIn(e) {
        e.stopPropagation()
        const cell = e.target
        if (cell.tagName === "TH") {
            this.LastCategory = e.target.textContent;
        }
    }
    /**
     * @param {FocusEvent} e 
     */
    handleCellFocusOut(e) {
        e.stopPropagation()
        /** @type {HTMLTableCellElement} */
        const cell = e.target;
        if (cell.tagName === "TD") {
            this.updateNoteContent(cell.parentElement.dataset.id, this.Table.children[cell.cellIndex].textContent, cell.textContent)
        } else if (cell.tagName === "TH") {
            this.updateNoteCat(this.LastCategory, e.target.textContent)
        }
    }
    /**
     * @param {string} id 
     * @returns {HTMLElement | null}
     */
    makeNoteTooltip(id) {
        if (!this.Data[id]) return null;
        return NoteMenu.makeNoteTooltipStatic(id, this.Data[id], this)
    }
    /**
     * @param {string} id
     * @param {string} noteType 
     * @param {Object.<string,string>} noteObj 
     * @param {NoteMenu} noteMenu 
     * @param {(el:HTMLElement) => void} close 
     * @returns {Node}
     */
    static makeNoteTooltipStatic(id, noteType, noteObj, noteMenu, close) {
        /** @type {Node} */
        const NewNotePopover = document.importNode(document.getElementById("template-note-popover").content, true).firstElementChild
        NewNotePopover.querySelector("#note-popover-title").textContent = noteType
        const NoteFields = NewNotePopover.querySelector("table")

        for (const note in noteObj) {
            if (note === "Content") {
                NewNotePopover.querySelector("#note-body").textContent = noteObj[note]
                continue
            }
            const newRow = document.createElement("tr")
            const newHeading = document.createElement("th")
            newHeading.getAttribute("scope", "row")
            newHeading.textContent = note;
            const newData = document.createElement("td")
            newData.dataset.bind = note
            newData.textContent = note === "DateModified" || note === "DateTime" ? new Date(noteObj[note]).toLocaleString() : noteObj[note]
            newRow.appendChild(newHeading)
            newRow.appendChild(newData)
            NoteFields.appendChild(newRow)
        }
        // const close = (e) => {
        //     NewNotePopover.removeChild()
        // }
        NewNotePopover.querySelector(".close-note-btn").addEventListener("click", (e) => close(NewNotePopover))
        NewNotePopover.querySelector(".cancel-note-btn").addEventListener("click", (e) => close(NewNotePopover))
        NewNotePopover.querySelector(".save-note-btn").addEventListener("click", (e) => {
            noteMenu.updateNoteIDField(id, "Content", NewNotePopover.querySelector("#note-body").value)
            document.querySelector("notes-table").updateNoteRow(id, noteObj, noteType, noteMenu)
            close(NewNotePopover)
        })
        NewNotePopover.querySelector(".delete-note-btn").addEventListener("click", (e) => {
            noteMenu.deleteNote(id)
            document.querySelector("notes-table").deleteNoteRow(id)
            close(NewNotePopover)
        })
        return NewNotePopover
    }
    /**
     * @param {string} id 
     * @param {HTMLElement} wrapper 
     * @returns {boolean}
     */
    renderNoteTooltip(id, wrapper) {
        const newTooltip = this.makeNoteTooltip(id)
        if (!newTooltip) return false;
        const maybeLast = wrapper.querySelector("#" + id)
        if (maybeLast) wrapper.removeChild(maybeLast);
        wrapper.appendChild(newTooltip);
        return true;
    }
    /**
     * @param {Object.<string,Object.<string,string>>} data 
     * @returns {NoteMenu}
     */
    static fromSave(noteType, data) {
        return new NoteMenu(noteType, data)
    }

    /** 
     * @param {string} id 
     * @param {Notes} notes 
     * @returns {HTMLElement} 
     */
    newNoteElement(id, notes) {
        const singular = this.NoteType.replace(" ", "").toLowerCase();
        const plural = this.NoteType === "Scene Property" ? "sceneproperties" : singular + "s";
        const singularEl = document.createElement(singular)
        const imgEl = document.createElement("img");
        imgEl.src = NoteMenu.ImageURLNote;
        singularEl.appendChild(imgEl)
        singularEl.style.positionAnchor = "--" + id
        singularEl.style.top = `anchor(--${id} top)`
        singularEl.style.right = `anchor(--${id} right)`
        singularEl.querySelector("img").addEventListener("click", (e) => notes.toggleNotePopover(e))
        singularEl.dataset.noteID = id
        singularEl.id = id
        let pluralContainer = document.querySelector(plural)
        if (!pluralContainer) {
            pluralContainer = document.createElement(plural)
            document.querySelector("notes").appendChild(pluralContainer)
        }
        pluralContainer.appendChild(singularEl)
        return singularEl
    }
    /**
     * 
     * @param {string} id 
     * @param {string} field 
     * @param {string} data 
     */
    updateNoteField(id, field, data) {
        if (this.Data[id]) {
            console.warn(`Note of type ${this.NoteType} with ID ${id} does not exist`)
            return false;
        }
        this.Data[id][field] = data;
        return true;
    }

}

export class Notes {
    static KeysToStrings = {
        SceneProps: "Scene Property",
        ScriptNotes: "Script Note",
        Comments: "Comment",
        Beats: "Beat",
        StructurePoints: "Structure Point",
        Bookmarks: "Bookmark",
        Sfx: "SFX",
        Vfx: "VFX",
        Props: "Prop",
        Characters: "Character",
        Locations: "Location",
        Talent: "Talent",
        Crew: "Crew",
        Equipment: "Equipment"
    }
    /**
     * Each type of notes category is a record of UUIDs with a sort-of-standard note \ed.
     * @param {NoteMenu} [sceneProps=new NoteMenu("Scene Property")] 
     * @param {NoteMenu} [scriptNotes=new NoteMenu("Script Note")] 
     * @param {NoteMenu} [comments=new NoteMenu("Comment")] 
     * @param {NoteMenu} [beats=new NoteMenu("Beat")] 
     * @param {NoteMenu} [structurePoints=new NoteMenu("Structure Point")] 
     * @param {NoteMenu} [bookmarks=new NoteMenu("Bookmark")] 
     * @param {NoteMenu} [sfx=new NoteMenu("SFX")] 
     * @param {NoteMenu} [vfx=new NoteMenu("VFX")] 
     * @param {NoteMenu} [props=new NoteMenu("Prop")] 
     * @param {NoteMenu} [characters=new NoteMenu("Characters")] 
     * @param {NoteMenu} [locations=new NoteMenu("Locations")] 
     * @param {NoteMenu} [talent=new NoteMenu("Talent")] 
     * @param {NoteMenu} [crew=new NoteMenu("Crew")] 
     * @param {NoteMenu} [equipment=new NoteMenu("Equipment")] 
     */
    constructor(
        sceneProps = new NoteMenu("Scene Property"),
        scriptNotes = new NoteMenu("Script Note"),
        comments = new NoteMenu("Comment"),
        beats = new NoteMenu("Beat"),
        structurePoints = new NoteMenu("Structure Point"),
        bookmarks = new NoteMenu("Bookmark"),
        sfx = new NoteMenu("SFX"),
        vfx = new NoteMenu("VFX"),
        props = new NoteMenu("Prop"),
        characters = new NoteMenu("Characters"),
        locations = new NoteMenu("Locations"),
        talent = new NoteMenu("Talent"),
        crew = new NoteMenu("Crew"),
        equipment = new NoteMenu("Equipment")
    ) {
        /** @type {NoteMenu} */ this.ScriptNotes = scriptNotes;
        /** @type {NoteMenu} */ this.SceneProps = sceneProps;
        /** @type {NoteMenu} */ this.Comments = comments;
        /** @type {NoteMenu} */ this.Bookmarks = bookmarks;
        /** @type {NoteMenu} */ this.Beats = beats;
        /** @type {NoteMenu} */ this.StructurePoints = structurePoints;
        /** @type {NoteMenu} */ this.Characters = characters;
        /** @type {NoteMenu} */ this.Sfx = sfx;
        /** @type {NoteMenu} */ this.Vfx = vfx;
        /** @type {NoteMenu} */ this.Props = props;
        /** @type {NoteMenu} */ this.Locations = locations
        /** @type {NoteMenu} */ this.Talent = talent
        /** @type {NoteMenu} */ this.Crew = crew
        /** @type {NoteMenu} */ this.Equipment = equipment
        /** @type {HTMLElement | null} */ this.LastNoteOpened = null;
    }
    loadNotes(scenePropertiesEl, scriptNoteEl) {
        const ScriptNoteTemplate = scriptNoteEl.getElementsByTagName("template")[0].content.querySelector("scriptnote")
        const ScenePropertyTemplate = scenePropertiesEl.getElementsByTagName("template")[0].content.querySelector("sceneproperty")
        for (const noteID in this.SceneProps.Data) {
            /**@type {HTMLElement} */
            const NewSceneProperty = document.importNode(ScenePropertyTemplate, true)
            NewSceneProperty.style.positionAnchor = "--" + noteID
            NewSceneProperty.style.top = `anchor(--${noteID} top)`
            NewSceneProperty.style.right = `anchor(--${noteID} right)`
            NewSceneProperty.dataset.noteID = noteID
            NewSceneProperty.id = noteID
            scenePropertiesEl.appendChild(NewSceneProperty)
        }
        for (const note in this.ScriptNotes.Data) {
            /**@type {HTMLElement} */
            const NewScriptNote = document.importNode(ScriptNoteTemplate, true)
            NewScriptNote.style.positionAnchor = "--" + note
            NewScriptNote.style.top = `anchor(--${note} top)`
            NewScriptNote.style.right = `anchor(--${note} right)`
            NewScriptNote.dataset.noteID = note
            NewScriptNote.id = note
            scriptNoteEl.appendChild(NewScriptNote)
        }
    }
    /**
     * @param {string} id
     * @returns {[string, Object.<string,string>, NoteMenu]} 
     */
    getNote(id) {
        for (const noteMenu of Object.keys(this)) {
            if (this[noteMenu].Data[id]) return [this[noteMenu].NoteType, this[noteMenu].Data[id], this[noteMenu]]
        }
        console.warn(`Note ID ${id} not found.`)
        return {};
    }
    /**
     * @param {string} id 
     * @returns {HTMLElement | null}
     */
    getNoteTooltip(id) {
        const [thisNoteType, thisNote, noteMenu] = this.getNote(id)
        return NoteMenu.makeNoteTooltipStatic(id, thisNoteType, thisNote, noteMenu)
    }
    /**
     * @param {Object.<string,Object.<string,Object.<string,string>>>} data 
     * @returns {Notes}
     */
    static fromSave(data) {
        let newNotes = new Notes();
        for (const noteMenu of Object.keys(newNotes)) {
            if (data[noteMenu]) newNotes[noteMenu] = NoteMenu.fromSave(Notes.KeysToStrings[noteMenu], data[noteMenu].Data)
        }
        return newNotes
    }
    /**
     * @param {string} id 
     * @param {Object.<string,string>} data 
     * @returns {boolean}
     */
    updateNote(id, data) {
        for (const noteMenu of Object.keys(this)) {
            if (this[noteMenu].Data[id]) this[noteMenu].Data[id] = data
            return true;
        }
        return false
    }
    /**
     * @param {HTMLElement} el 
     * @param {Object.<string,string>} data 
     * @param {string} noteType 
     * @returns {string}
     */
    addNote(el, data, noteType) {
        /** @type {NoteMenu} */
        const noteMenu = this[noteType]
        const newUUID = noteMenu.newNote(data)
        el.id = newUUID;

        return newUUID
    }
    /**
     * @param {Event} e 
     * @returns 
     */
    toggleNotePopover(e) {
        e.preventDefault();
        e.stopPropagation()
        /** @type {HTMLElement} */
        this.LastNoteOpened?.remove();
        this.LastNoteOpened = null;
        const someEl = e.target.parentElement
        if (this.LastNoteOpened?.parentElement === someEl) return
        // if (lastNoteOpened) lastNoteOpened.removeChild(lastNoteOpened.lastElementChild)
        const close = (el) => { this.LastNoteOpened = null; el.remove() }
        const [thisNoteType, thisNote, noteMenu] = this.getNote(someEl.dataset.noteID)
        const newNote = NoteMenu.makeNoteTooltipStatic(someEl.dataset.noteID, thisNoteType, thisNote, noteMenu, close)
        this.LastNoteOpened = newNote;
        someEl.appendChild(newNote)
    }
    /**
     * @param {HTMLElement} sceneHeadingEl 
     * @returns {string}
     */
    getOrCreateNewScenePropertyID(sceneHeadingEl) {
        if (!sceneHeadingEl.dataset.noteID) {
            sceneHeadingEl.dataset.noteID = this.SceneProps.newNote()
            sceneHeadingEl.style.anchorName = "--" + sceneHeadingEl.dataset.noteID
            ScenePropertiesEl.appendChild(newNoteImageEl(this, sceneHeadingEl.dataset.noteID, ScenePropertyTemplate))

        }
        return sceneHeadingEl.dataset.noteID
    }

    /**
     * 
     * @param {HTMLElement} sceneHeadingEl 
     * @returns {{Length: string; Page: number; Characters: string; Title: string}}
     */
    computeSceneProperties(sceneHeadingEl) {
        const length = numAsClosestFraction(getSceneLength(sceneHeadingEl), 8);
        return {
            Length: (length.whole > 0 ? length.whole : "") + (length.numerator ? " " + length.numerator + "/" + length.denominator : ""),
            Page: getChildElementIndex(sceneHeadingEl.parentElement) + 1,
            Characters: Array.from(getCharactersInScene(sceneHeadingEl)).join(', '),
        }
    }

    /**
     * @param {HTMLElement} sceneHeadingEl 
     */
    updateOrCreateSceneProperty(sceneHeadingEl) {
        let scenePropID = this.getOrCreateNewScenePropertyID(sceneHeadingEl);
        this.SceneProps.updateNote(scenePropID, this.computeSceneProperties(sceneHeadingEl));
        document.querySelector("notes-table").updateNoteRow(scenePropID, this, "Scene Property", this.SceneProps)

    }
}
