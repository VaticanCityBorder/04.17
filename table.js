import { createTable, createRowForTbody, createTextTableCell, createEditTableCell } from './gomszab.js';

class Table {

    constructor(headerList, parent) {
        this.headerList = headerList;
        this.parent = parent;
        this.tbody = null;
    }

    render(questions) {
        this.parent.innerHTML = '';
        this.tbody = createTable(this.headerList, this.parent);
        for (const q of questions) {
            const row = createRowForTbody(this.tbody);
            createTextTableCell(q.question, row);
            createTextTableCell(q.answer1, row);
            createTextTableCell(q.answer2, row);
            createTextTableCell(q.answer3, row);
            createTextTableCell(q.answer4, row);
            createTextTableCell(q.rightAnswer, row);
            createEditTableCell(row);
        }
    }
}


export { Table };
