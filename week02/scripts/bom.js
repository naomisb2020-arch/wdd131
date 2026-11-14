const input = document.querySelector('#favchap');
const button = document.querySelector('button');
const list = document.querySelector('#list');

button.addEventListener('click', function() {
    const chapterName = input.value.trim();

    if (chapterName !== '') {
        
        if (list.children.length >= 10) {
            alert('¡Ya has alcanzado el límite de 10 capítulos favoritos!');
            input.value = '';
            return;
        }

        let isDuplicate = false;
        const existingChapters = list.querySelectorAll('li');
        existingChapters.forEach(item => {
            
            if (item.firstChild.textContent.trim().toLowerCase() === chapterName.toLowerCase()) {
                isDuplicate = true;
            }
        });

        if (isDuplicate) {
            alert('Este capítulo ya está en tu lista.');
            input.focus();
            return;
        }

        const li = document.createElement('li');
        const deleteButton = document.createElement('button');

        li.textContent = chapterName;
        deleteButton.textContent = '❌';
        deleteButton.setAttribute('aria-label', `Remove ${chapterName}`);

        deleteButton.addEventListener('click', function() {
            list.removeChild(li);
            input.focus();
        });

        li.append(deleteButton);
        list.append(li);

        input.value = '';
        input.focus();
    } else {
        input.focus();
    }
});