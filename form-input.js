import { createDiv } from './gomszab.js';

class FormInput {
    constructor(id, name, labelContent, parent) {
        this._name = name;
        this.errorDiv = createDiv({ parent });
        const label = document.createElement('label');
        label.innerText = labelContent;
        label.htmlFor = id;
        parent.appendChild(label);
        this.input = document.createElement('input');
        this.input.type = 'text';
        this.input.id = id;
        this.input.name = name;
        parent.appendChild(this.input);
    }

    validate() {
        const value = this.input.value.trim();
        const isValid = value.length > 0;
        this.errorDiv.innerText = isValid ? '' : 'Kötelező mező';
        return isValid;
    }

    get name() {
        return this._name;
    }

    get value() {
        return this.input.value;
    }
}


export { FormInput };