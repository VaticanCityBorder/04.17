class Question {
    constructor(question, answer1, answer2, answer3, answer4, rightAnswer) {
        this.question = question;
        this.answer1 = answer1;
        this.answer2 = answer2;
        this.answer3 = answer3;
        this.answer4 = answer4;
        this.rightAnswer = rightAnswer;
    }
}

class QuestionManager {
    constructor(questions = []) {
        this.questions = [];
        this._renderCallback = null;
        this._addStatusCallback = null;
        this._importResultCallback = null;
        if (questions.length) {
            this.addElementList(questions);
        }
    }

    getAllElement() {
        if (typeof this._renderCallback === 'function') {
            this._renderCallback(this.questions);
        }
        return this.questions;
    }

    set renderCallback(value) {
        this._renderCallback = value;
    }

    set addStatusCallback(value) {
        this._addStatusCallback = value;
    }

    set importResultCallback(value) {
        this._importResultCallback = value;
    }

    createQuestion(questionType) {
        return new Question(
            questionType.question,
            questionType.answer1,
            questionType.answer2,
            questionType.answer3,
            questionType.answer4,
            questionType.rightAnswer
        );
    }

    addElement(questionType) {
        const question = this.createQuestion(questionType);
        this.questions.push(question);
        if (typeof this._addStatusCallback === 'function') {
            this._addStatusCallback('Kérdés hozzáadva');
        }
        if (typeof this._renderCallback === 'function') {
            this._renderCallback(this.questions);
        }
        return question;
    }

    addElementList(questionList) {
        questionList.forEach(questionType => {
            this.questions.push(this.createQuestion(questionType));
        });
        if (typeof this._importResultCallback === 'function') {
            this._importResultCallback(`${questionList.length} kérdés importálva`);
        }
        if (typeof this._renderCallback === 'function') {
            this._renderCallback(this.questions);
        }
    }

    getExportContent() {
        return JSON.stringify({ questions: this.questions }, null, 2);
    }

    removeQuestion(index) {
        this.questions.splice(index, 1);
    }

    getQuestions() {
        return this.questions;
    }

    getQuestion(index) {
        return this.questions[index];
    }

    updateQuestion(index, question) {
        this.questions[index] = question;
    }
}


export { Question, QuestionManager };
