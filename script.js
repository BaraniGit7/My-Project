// Get references to the HTML elements
const itemInput = document.getElementById('itemInput');
const addItemBtn = document.getElementById('addItemBtn');
const itemList = document.getElementById('itemList');

// Add an event listener to the button
addItemBtn.addEventListener('click', function() {
    // Get the value from the input field
    const newItemText = itemInput.value.trim(); // .trim() removes leading/trailing whitespace

    // Check if the input is not empty
    if (newItemText !== '') {
        // Create a new list item (<li>)
        const newListItem = document.createElement('li');

        // Set the text content of the list item
        newListItem.textContent = newItemText;

        const deleteButton=document.createElement("button");
        

        // Append the new list item to the unordered list
        itemList.appendChild(newListItem);

        // Clear the input field after adding the item
        itemInput.value = '';
    } else {
        alert('Please enter an item before adding.');
    }
});