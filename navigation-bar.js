import { createDiv, createButton } from './gomszab.js';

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
        if (typeof viewElement.navigate === 'function') {
            viewElement.navigate();
        }
        this.currentView = viewElement;
    }

    setActive(activeButton) {
        this.buttons.forEach(button => button.classList.remove('active'));
        activeButton.classList.add('active');
    }
}


export { NavigationBar };
