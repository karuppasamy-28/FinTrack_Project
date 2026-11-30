let transactions = [];
let editingTransactionId = null;
const savedTransactions = localStorage.getItem("transactions");
if (savedTransactions !== null) {
      transactions = JSON.parse(savedTransactions);
}

// Get elements
const addTransactionBtn = document.getElementById("add-transaction-btn");

const transactionTableBody = document.getElementById("transaction-table-body");

// RENDER TRANSACTIONS
function renderTransactions() {

    // Clear old table rows
    transactionTableBody.innerHTML = "";

    transactions.forEach(function(transaction) {
        // TYPE HANDLING
        let typeHTML;

        if (transaction.type === "Income") {

            typeHTML = `
                <span class="income-badge">
                    Income
                </span>
            `;

        } else {

            typeHTML = `
                <span class="expense-badge">
                    Expense
                </span>
            `;
        }
        // AMOUNT HANDLING

        let amountHTML;

        if (transaction.type === "Income") {

            amountHTML = `
                <span class="income-amount">
                    +₹${transaction.amount}
                </span>
            `;

        } else {

            amountHTML = `
                <span class="expense-amount">
                    -₹${transaction.amount}
                </span>
            `;
        }
        // DATE FORMATTING
        const formattedDate = new Date(transaction.date);

        const dateText =
            formattedDate.toLocaleDateString("en-IN", {
                day: "2-digit",
                month: "short",
                year: "numeric"
            });

        // CREATE TABLE ROW
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${dateText}</td>
            <td>${typeHTML}</td>
            <td>${transaction.category}</td>
            <td>${transaction.description}</td>
            <td>${amountHTML}</td>
            <td>
                <button class="table-edit-btn">
                    Edit
                </button>

                <button class="table-delete-btn">
                    Delete
                </button>
            </td>
        `;


        // Add row to table
        transactionTableBody.appendChild(row);

        // EDIT BUTTON

        const editBtn =
            row.querySelector(".table-edit-btn");


        editBtn.addEventListener("click", function() {

            // Store the ID of the transaction being edited
            editingTransactionId = transaction.id;


            // Put existing transaction data , back into the input fields

            document.getElementById("transaction-type").value = transaction.type;
            document.getElementById("transaction-amount").value = transaction.amount;
            document.getElementById("transaction-category").value = transaction.category;
            document.getElementById("transaction-date").value = transaction.date;
            document.getElementById("payment-method").value = transaction.paymentMethod;
            document.getElementById("transaction-description").value = transaction.description;
            // Change button text
            addTransactionBtn.textContent = "Update Transaction";

        });
        // DELETE BUTTON
        const deleteBtn = row.querySelector(".table-delete-btn");


        deleteBtn.addEventListener("click", function() {

            // Find the transaction index
            const index = transactions.findIndex(function(item) {
                   return item.id === transaction.id;
            });


            // Remove one transaction
            transactions.splice(index, 1);

            localStorage.setItem("transactions",JSON.stringify(transactions));


            // Refresh the table
            renderTransactions();

        });

    });
}

if (addTransactionBtn) {
// ADD / UPDATE TRANSACTION
addTransactionBtn.addEventListener("click", function() {
    // GET INPUT VALUES

    const transactionType = document.getElementById("transaction-type").value;
    const transactionAmount = Number(document.getElementById("transaction-amount").value);
    const transactionCategory = document.getElementById("transaction-category").value;
    const transactionDate = document.getElementById("transaction-date").value;
    const paymentMethod = document.getElementById("payment-method").value;
    const transactionDescription = document.getElementById("transaction-description").value;
    // VALIDATION

    if (
        transactionType === "" ||
        transactionAmount <= 0 ||
        transactionCategory === "" ||
        transactionDate === "" ||
        paymentMethod === "" ||
        transactionDescription === ""
    ) {

        alert("Please fill all transaction details.");

        return;
    }
    // EDIT MODE
    if (editingTransactionId !== null) {


        // Find the transaction
        const transaction = transactions.find(function(item) {
            return item.id === editingTransactionId;
        });


        // Update transaction details

        transaction.type = transactionType;
        transaction.amount = transactionAmount;
        transaction.category = transactionCategory;
        transaction.date = transactionDate;
        transaction.paymentMethod = paymentMethod;
        transaction.description = transactionDescription;

        // Save updated transaction
        localStorage.setItem("transactions",JSON.stringify(transactions));


        // Exit edit mode
        editingTransactionId = null;


        // Refresh table
        renderTransactions();

        // Change button back
        addTransactionBtn.textContent = "Add Transaction";

    }

    // ADD MODE

    else {


        // Create new transaction

        const transaction = {

            id: Date.now(),
            type: transactionType,
            amount: transactionAmount,
            category: transactionCategory,
            date: transactionDate,
            paymentMethod: paymentMethod,
            description: transactionDescription

        };


        // Add transaction to array
        transactions.push(transaction);
        localStorage.setItem("transactions",JSON.stringify(transactions));



        // Display transaction
        renderTransactions();

    }
    // CLEAR INPUT FIELDS
    document.getElementById("transaction-type").value = "";
    document.getElementById("transaction-amount").value = "";
    document.getElementById("transaction-category").value = "";
    document.getElementById("transaction-date").value = "";
    document.getElementById("payment-method").value = "";
    document.getElementById("transaction-description").value = "";

});

}








