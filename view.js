import { createDiv } from './gomszab.js';
import { Table } from './table.js';

class ViewElement {

    constructor() {
        this.div = createDiv();
    }
}

class ListViewElement extends ViewElement {

    constructor(questionManager, tableHeader) {
        super();
        this.questionManager = questionManager;
        this.table = new Table(tableHeader, this.div);
        this.render();
    }

    render() {
        this.table.render(this.questionManager.getQuestions());
    }
}

const addView = new ViewElement();
addView.div.innerText = 'Kérdés hozzáadása';


export { ViewElement, ListViewElement, addView };
