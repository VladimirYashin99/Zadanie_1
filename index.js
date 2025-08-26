import "./index.css";
import logo_JS from './assets/JS_IMG.png';

console.log('Hello World!')


const text = document.createElement('h1')
text.textContent = 'I love JavaScript'

const JS_IMAGE = document.createElement('img')
JS_IMAGE.src = logo_JS

document.querySelector('body').append(text, JS_IMAGE)
