import { createDiv, createButton } from './gomszab.js';
import { ViewElement, ListViewElement, addView } from './view.js';
import { QuestionManager } from './question.js';
import data from './data.json' with { type: 'json' };

class NavigationBar {

    constructor(viewContainer) {
        this.viewContainer = viewContainer;
        this.buttonbar = createDiv({ classList: ['buttonbar'] });
        this.buttons = [];
        this.currentView = null;
    }

    addView(label, viewElement) {
        const button = createButton({ parent: this.buttonbar, label });
        button.addEventListener('click', () => {
            this.navigateTo(viewElement);
            this.setActive(button);
        });
        this.buttons.push(button);
    }

    navigateTo(viewElement) {
        this.viewContainer.innerHTML = '';
        this.viewContainer.appendChild(viewElement.div);
        this.currentView = viewElement;
    }

    setActive(activeButton) {
        this.buttons.forEach(button => button.classList.remove('active'));
        activeButton.classList.add('active');
    }
}

const questionManager = new QuestionManager();
questionManager.loadFromData(data.questions);

const listView = new ListViewElement(questionManager, data.tableHeader);

const navbar = createDiv({ id: 'navbar' });
document.body.appendChild(navbar);
const viewContainer = createDiv();
document.body.appendChild(viewContainer);

const navigationBar = new NavigationBar(viewContainer);
navbar.appendChild(navigationBar.buttonbar);
navigationBar.addView('Lista', listView);
navigationBar.addView('Hozzáadás', addView);

navigationBar.navigateTo(listView);
navigationBar.setActive(navigationBar.buttons[0]);


export { NavigationBar };
