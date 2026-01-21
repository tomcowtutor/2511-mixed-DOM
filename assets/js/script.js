// create reference to the elements
const textInputBox = document.querySelector('#textInputBox');
const addToListButton = document.querySelector('#addToListButton');
const myList = document.querySelector('#myList');

// add event listeners
addToListButton.addEventListener('click', addToList);
textInputBox.addEventListener('keypress', addToList);

function addToList(e) {
    // check for enter key or button click
    if (e.keyCode === 13 || e.target === addToListButton) {
        console.log("addToList function triggered");
        if (textInputBox.value) {
            const newListElement = document.createElement('li');
            newListElement.addEventListener('click', removeFromList);

            newListElement.innerHTML = textInputBox.value + "<button onclick='removeFromList'>Delete</button>";

            textInputBox.value = '';

            myList.appendChild(newListElement);

            textInputBox.focus();
        }
    }
}

function removeFromList(e) {
    if (confirm('Are you sure?')) {
        const listItem = e.target.parentNode;
        listItem.parentNode.removeChild(listItem);
    }

    textInputBox.focus();
}