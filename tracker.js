document.addEventListener('DOMContentLoaded', function() {
    const input = document.getElementById('input-task');
    const list = document.getElementById('listOfTasks');
    const submitButton = document.getElementById('submit');

    submitButton.addEventListener('click', (e) => {
        e.preventDefault();
        const txt = input.value.trim();

        if (txt !== '') {
            const newListItem = document.createElement('li');
            newListItem.textContent = txt;

            newListItem.addEventListener('click', () => newListItem.classList.toggle('completed'))

            list.appendChild(newListItem);
            input.value = '';
        }
    });
});