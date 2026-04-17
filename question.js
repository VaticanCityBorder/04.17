export class Question {
  constructor(question, answer1, answer2, answer3, answer4, rightAnswer) {
    this.question = question;
    this.answer1 = answer1;
    this.answer2 = answer2;
    this.answer3 = answer3;
    this.answer4 = answer4;
    this.rightAnswer = rightAnswer;
  }
}

export class QuestionManager {
  constructor() {
    this.questions = [];
  }

  addQuestion(question) {
    this.questions.push(question);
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

  loadFromData(questionsData) {
    this.questions = questionsData.map(q => 
      new Question(q.question, q.answer1, q.answer2, q.answer3, q.answer4, q.rightAnswer)
    );
  }
}