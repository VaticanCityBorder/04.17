import { ViewElement } from './view-element.js';
import { Table } from './table.js';

class ListViewElement extends ViewElement {
    constructor(questionManager, tableHeader) {
        super('list');
        this.questionManager = questionManager;
        this.table = new Table(tableHeader, this.div);
        this.render();
    }

    render() {
        this.table.render(this.questionManager.getQuestions());
    }

    navigate() {
        super.navigate();
        this.render();
    }
}


export { ListViewElement };
