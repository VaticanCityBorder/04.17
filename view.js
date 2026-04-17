import { ViewElement } from './view-element.js';
import { ListViewElement } from './list-view.js';

const addView = new ViewElement('add');
addView.div.innerText = 'Kérdés hozzáadása';


export { ViewElement, ListViewElement, addView };
