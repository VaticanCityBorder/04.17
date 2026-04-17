import { createDiv, createButton } from './gomszab.js';

class ImportExport {
    constructor(id, manager) {
        this.manager = manager;
        this.resultDiv = createDiv({ id });
    }

    createExport() {
        const button = createButton({ parent: this.resultDiv, label: 'Exportálás' });
        button.addEventListener('click', () => {
            const content = this.manager.getExportContent();
            const blob = new Blob([content], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = 'questions.json';
            link.click();
            URL.revokeObjectURL(url);
        });
        return button;
    }

    createImport() {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = '.json';
        input.addEventListener('change', event => {
            const file = event.target.files?.[0];
            if (!file) {
                return;
            }
            const reader = new FileReader();
            reader.onload = () => {
                try {
                    const data = JSON.parse(reader.result);
                    this.manager.addElementList(data.questions || []);
                } catch (error) {
                    this.resultDiv.innerText = 'Import hiba';
                }
            };
            reader.readAsText(file);
        });
        this.resultDiv.appendChild(input);
        return input;
    }
}


export { ImportExport };
