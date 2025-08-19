// This file contains the JavaScript code that adds interactivity to the webpage.

document.addEventListener('DOMContentLoaded', () => {
    const button = document.getElementById('interactive-button');
    const output = document.getElementById('output');

    button.addEventListener('click', () => {
        output.textContent = 'Button was clicked!';
    });
});