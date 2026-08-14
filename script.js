// Get elements from HTML

const groceryForm = document.getElementById("groceryForm");

const itemName = document.getElementById("itemName");

const category = document.getElementById("category");

const quantity = document.getElementById("quantity");

const price = document.getElementById("price");

const groceryTable = document.getElementById("groceryTable");

const grandTotal = document.getElementById("grandTotal");

const search = document.getElementById("search");

const clearAll = document.getElementById("clearAll");


// Get saved items from localStorage

let groceries =
    JSON.parse(localStorage.getItem("groceries")) || [];


// Add grocery item

groceryForm.addEventListener("submit", function(event) {

    event.preventDefault();


    const item = {

        id: Date.now(),

        name: itemName.value,

        category: category.value,

        quantity: Number(quantity.value),

        price: Number(price.value),

        purchased: false

    };


    groceries.push(item);


    saveData();

    displayGroceries();

    groceryForm.reset();

});


// Display groceries

function displayGroceries() {

    groceryTable.innerHTML = "";


    const searchText =
        search.value.toLowerCase();


    const filteredGroceries =
        groceries.filter(function(item) {

            return item.name
                .toLowerCase()
                .includes(searchText);

        });


    filteredGroceries.forEach(function(item) {

        const total =
            item.quantity * item.price;


        const row =
            document.createElement("tr");


        if (item.purchased) {

            row.classList.add("purchased");

        }


        row.innerHTML = `

            <td>${item.name}</td>

            <td>${item.category}</td>

            <td>${item.quantity}</td>

            <td>
                SLE ${item.price.toFixed(2)}
            </td>

            <td>
                SLE ${total.toFixed(2)}
            </td>

            <td>

                ${
                    item.purchased
                    ? "✅ Purchased"
                    : "⏳ Not Purchased"
                }

            </td>

            <td>

                <button
                    class="purchase-btn"
                    onclick="togglePurchased(${item.id})">

                    ${
                        item.purchased
                        ? "Undo"
                        : "Buy"
                    }

                </button>


                <button
                    class="edit-btn"
                    onclick="editItem(${item.id})">

                    Edit

                </button>


                <button
                    class="delete-btn"
                    onclick="deleteItem(${item.id})">

                    Delete

                </button>

            </td>

        `;


        groceryTable.appendChild(row);

    });


    calculateGrandTotal();

}


// Calculate Grand Total

function calculateGrandTotal() {

    let total = 0;


    groceries.forEach(function(item) {

        total +=
            item.quantity * item.price;

    });


    grandTotal.textContent =
        "SLE " + total.toFixed(2);

}


// Delete item

function deleteItem(id) {

    if (!confirm("Delete this grocery item?")) {

        return;

    }


    groceries =
        groceries.filter(function(item) {

            return item.id !== id;

        });


    saveData();

    displayGroceries();

}


// Edit item

function editItem(id) {

    const item =
        groceries.find(function(item) {

            return item.id === id;

        });


    const newName =
        prompt("Enter food item:", item.name);


    if (!newName) {

        return;

    }


    const newQuantity =
        prompt("Enter quantity:", item.quantity);


    const newPrice =
        prompt("Enter unit price:", item.price);


    item.name = newName;

    item.quantity = Number(newQuantity);

    item.price = Number(newPrice);


    saveData();

    displayGroceries();

}


// Mark as purchased

function togglePurchased(id) {

    const item =
        groceries.find(function(item) {

            return item.id === id;

        });


    item.purchased =
        !item.purchased;


    saveData();

    displayGroceries();

}


// Search

search.addEventListener("input", function() {

    displayGroceries();

});


// Clear all items

clearAll.addEventListener("click", function() {

    if (groceries.length === 0) {

        alert("There are no items to clear.");

        return;

    }


    if (
        confirm("Are you sure you want to clear all items?")
    ) {

        groceries = [];

        saveData();

        displayGroceries();

    }

});


// Save data

function saveData() {

    localStorage.setItem(
        "groceries",
        JSON.stringify(groceries)
    );

}


// Display items when page opens

displayGroceries();