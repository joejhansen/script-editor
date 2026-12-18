import { Notes } from "./Notes.js";
import { NotesTable } from "./NotesTable.js";
import { newNoteImageEl, ScenePropertiesEl, ScriptNoteTemplate } from "./ScriptConversion.js";
import { getChildElementIndex } from "./ScriptSettings.js";
// import styles from "./index.css" with {type: "css" };

/** @typedef {{Page:string; Scene:string; Color: string; Content: string; DateModified: string; DateTime: string; Type: string; [key:string]:string}} ScriptNote */
/** @typedef {{Page:string; Scene:string; Content: string; DateModified:string; DateTime:string; [key:string]:string}} Comment*/
/** @typedef {{Page:string; Scene:string; Content: string; DateModified:string; DateTime:string; [key:string]:string}} Bookmark */
/** @typedef {{Page:string; Scene:string; Content: string; DateModified:string; DateTime:string; [key:string]:string}} Beat */
/** @typedef {{Page:string; Scene:string; Content: string; DateModified:string; DateTime:string; [key:string]:string}} StructurePoint */
/** @typedef {{Page:string; Scene:string; Effect: string; Content:string; DateModified:string; DateTime:string; [key:string]:string}} Sfx */
/** @typedef {{Page:string; Scene:string; Effect: string; Content:string; DateModified:string; DateTime:string; [key:string]:string}} Vfx */
/** @typedef {{Scenes: string; Content: string; DateModified:string; DateTime:string; Owner:string, Insurance: string, [key:string]:string}} Prop */

export class AddNotePopover extends HTMLElement {
    // static styles = styles;
    static templateId = "template-add-note"; // subclass sets this, or override templateId
    /**@type {Object.<string,Object.<string, boolean>} */
    static TypeFields = {
        ScriptNotes: {
            Page: false,
            Color: false,
            DateTime: false,
            Type: true,
        },
        Comments: {
            Page: false,
            DateTime: false,
        },
        Bookmarks: {
            Page: false,
            DateTime: false,
        },
        Beats: {
            Page: false,
            DateTime: false,
        },
        StructurePoints: {
            Page: false,
            DateTime: false,
        },
        Sfx: {
            Page: false,
            Effect: true,
            DateTime: false,
        },
        Vfx: {
            Page: false,
            Effect: true,
            DateTime: false,
        },
        Props: {
            Scenes: false,
            DateTime: false,
            Owner: true,
            Insurance: true,
        },

    }
    connectedCallback() {
        if (this.shadowRoot) return;

        const root = this.attachShadow({ mode: 'open' });
        // root.adoptedStyleSheets = [this.constructor.styles].filter(Boolean);

        const tpl = this.constructor.template
            ?? document.getElementById(this.constructor.templateId);
        if (!tpl) throw new Error(`No template for <${this.localName}>`);

        root.append(tpl.content.cloneNode(true));
        this.init?.(root);
    }
    /**
     * @param {ShadowRoot} root 
     */
    init(root) {
        root.querySelector("#cancel-add-note").addEventListener("click", (e) => this.hide())
        root.querySelector("#close-add-note").addEventListener("click", (e) => this.hide())
    }
    /**
     * @param {number} pageNum 
     * @param {string} [noteType="ScriptNotes"]  
     * @returns 
     */
    changeNoteType(pageNum, noteType = "ScriptNotes") {
        if (!AddNotePopover.TypeFields[noteType]) {
            console.warn(`${noteType} is not a valid note type.`);
            return false;
        }
        const table = this.shadowRoot.querySelector("table")
        table.innerHTML = "";
        for (const field in AddNotePopover.TypeFields[noteType]) {
            const newRow = document.createElement("tr")
            const th = document.createElement("th")
            th.scope = "row"
            th.textContent = field;
            const td = document.createElement("td")
            td.dataset.bind = field
            if (field === "DateTime") {
                const newDate = Date.now()
                td.dataset.dateTime = newDate;
                td.textContent = new Date(newDate).toLocaleString();
            } else if (field === "Page") {
                td.textContent = pageNum;
            } else {
            }
            if (AddNotePopover.TypeFields[noteType][field]) {
                td.contentEditable = true;
            }
            newRow.appendChild(th)
            newRow.appendChild(td)
            table.appendChild(newRow)
        }
        return true;
    }
    /**
     * @param {HTMLElement} attachToEl 
     * @param {Notes} notes 
     * @param {string} [noteType="ScriptNotes"] 
     */
    show(attachToEl, notes, noteType = "ScriptNotes") {
        if (!AddNotePopover.TypeFields[noteType]) {
            console.warn(`${noteType} is not a valid note type.`);
            return false;
        }
        const NoteTypeSelect = this.shadowRoot.querySelector("#note-type-select");
        let thisPage = attachToEl;
        while (!thisPage.classList.contains("page")) thisPage = thisPage.parentElement
        const pageNum = getChildElementIndex(thisPage) + 1;
        this.shadowRoot.querySelector("#note-type-select").value = noteType
        this.changeNoteType(pageNum, noteType)
        NoteTypeSelect.addEventListener("change", (e) => this.changeNoteType(pageNum, NoteTypeSelect.value))
        this.shadowRoot.querySelector("#confirm-add-note").addEventListener("click", (e) => this.submit(attachToEl, notes, NoteTypeSelect.value))
        this.shadowRoot.querySelector("#add-note-popover").showPopover()
    }
    hide() {
        this.shadowRoot.querySelector("table").innerHTML = "";
        this.shadowRoot.querySelector("#add-body").value = "";
        this.shadowRoot.querySelector("#add-note-popover").hidePopover();
    }
    /**
     * @param {HTMLElement} attachToEl 
     * @param {Notes} notes 
     * @param {string}
     */
    submit(attachToEl, notes, noteType) {
        const data = {};
        for (const dataRow of this.shadowRoot.querySelector("table").children) {
            const td = dataRow.querySelector("td")

            data[td.dataset.bind] = td.textContent
        }
        data["Content"] = this.shadowRoot.querySelector("#add-body").value
        const newUUID = notes.addNote(attachToEl, data, this.shadowRoot.querySelector("#note-type-select").value)
        /** @type {NotesTable} */
        const notesTable = document.querySelector("notes-table")
        notesTable.addNoteRow(newUUID, data, noteType, notes)
        attachToEl.dataset.noteID = newUUID
        attachToEl.style.anchorName = "--" + newUUID
        ScenePropertiesEl.appendChild(newNoteImageEl(notes, newUUID, ScriptNoteTemplate))

        this.hide()

    }
    cancel() {
        this.hide();
    }


}
customElements.define('add-note-popover', AddNotePopover);