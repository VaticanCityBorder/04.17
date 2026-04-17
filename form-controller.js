class FormController {
    constructor(formInputList, manager) {
        this.formInputList = formInputList;
        this.manager = manager;
        this.form = document.createElement('form');
    }

    createElement() {
        return this.formInputList.reduce((question, field) => {
            question[field.name] = field.value;
            return question;
        }, {});
    }
}


export { FormController };