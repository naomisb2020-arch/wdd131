const hamButton = document.querySelector('#menu');
const navigation = document.querySelector('.navigation');

hamButton.addEventListener('click', () => {
    navigation.classList.toggle('open');
    hamButton.classList.toggle('open');
});


const yearSpan = document.querySelector('#currentyear');
const lastModifiedParagraph = document.querySelector('#lastModified');

const today = new Date();
yearSpan.textContent = today.getFullYear();
lastModifiedParagraph.textContent = `Last Modification: ${document.lastModified}`;