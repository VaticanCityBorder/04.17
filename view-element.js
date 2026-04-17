import { createDiv } from './gomszab.js';

class ViewElement {
    constructor(id) {
        this._id = id;
        this._div = createDiv();
        this._activateCallback = null;
        if (id) {
            this._div.id = id;
        }
    }

    appendTo(parent) {
        parent.appendChild(this._div);
    }

    navigate() {
        if (typeof this._activateCallback === 'function') {
            this._activateCallback();
        }
    }

    get id() {
        return this._id;
    }

    get div() {
        return this._div;
    }

    set activateCallback(value) {
        this._activateCallback = value;
    }
}


export { ViewElement };
