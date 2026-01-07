const mainTitle = document.getElementById('main-title');
mainTitle.textContent = 'Original Title';

const description = document.getElementById('description');
description.textContent = 'This is the original description.';

const textContent = document.getElementById('content');
textContent.textContent = 'Original paragraph in the content div.';

const imageElement = document.getElementById('image');
const itemList = document.getElementById('item-list');
imageElement.src = 'original.jpg';
imageElement.alt = 'Original Image';

const changeContentButton = document.getElementById('change-content');

const changeAttributesButton = document.getElementById('change-attributes');

const addListItemButton = document.getElementById('add-item');

const modifyListItemButton = document.getElementById('modify-item');

const removeListItemButton = document.getElementById('remove-item');

const clearItemsButton = document.getElementById('clear-items');

changeContentButton.addEventListener('click', () => {
    mainTitle.textContent = 'Updated Title';
    description.textContent = 'This is the updated description.';
    textContent.textContent = 'Updated paragraph in the content div.';
});

changeAttributesButton.addEventListener('click', () => {
    imageElement.src = 'updated.jpg';
    imageElement.alt = 'Updated Image';
});

addListItemButton.addEventListener('click', () => {
    const newItem = document.createElement('li');
    newItem.textContent = `Item ${itemList.children.length + 1}`;
    itemList.appendChild(newItem);
});

modifyListItemButton.addEventListener('click', () => {
    if (itemList.lastElementChild) {
        itemList.lastElementChild.textContent = 'Modified ' + itemList.lastElementChild.textContent;
    }
});

removeListItemButton.addEventListener('click', () => {
    if (itemList.lastElementChild) {
        itemList.removeChild(itemList.lastElementChild);
    }
});

clearItemsButton.addEventListener('click', () => {
    itemList.innerHTML = '';
});