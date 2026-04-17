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
        questions.forEach(question => {
            const row = createRowForTbody(this.tbody);
            createTextTableCell(question.question, row);
            createTextTableCell(question.answer1, row);
            createTextTableCell(question.answer2, row);
            createTextTableCell(question.answer3, row);
            createTextTableCell(question.answer4, row);
            createTextTableCell(question.rightAnswer, row);
            createEditTableCell(row);
        });
    }
}


export { Table };
