                                                       // Budget
// Stores all budgets
let budgets = [];


// Get saved budgets from LocalStorage

const savedBudgets = localStorage.getItem("budgets");

if (savedBudgets !== null) {

    budgets = JSON.parse(savedBudgets);

}


// Get HTML elements

const addBudgetBtn =document.getElementById("add-budget-btn");

const budgetCategory = document.getElementById("budget-category");

const budgetAmount =
    document.getElementById("budget-amount");

const budgetCards =
    document.getElementById("budget-cards");

const totalBudgetElement =
    document.getElementById("total-budget");

const totalSpentElement =
    document.getElementById("total-spent");

const remainingBudgetElement =
    document.getElementById("remaining-budget");

const budgetUsageElement =
    document.getElementById("budget-usage");


// Used when editing

let editingBudgetId = null;


// Display all budgets

function renderBudgets() {

    // Clear old cards
    budgetCards.innerHTML = "";

    // Get transactions
    const transactions =JSON.parse(localStorage.getItem("transactions")) || [];

    // Total Budget
    let totalBudget = 0;


    // Total Spent
    let totalSpent = 0;


    // Calculate total spent
    transactions.forEach(function(transaction) {

        if (transaction.type === "Expense") {

            totalSpent = totalSpent + transaction.amount;

        }

    });


    // Create budget cards

    budgets.forEach(function(budget) {


        // Add budget amount to total

        totalBudget =
            totalBudget + budget.amount;


        // Calculate spending for this category

        let spentAmount = 0;


        transactions.forEach(function(transaction) {

            if (
                transaction.type === "Expense" &&
                transaction.category.toLowerCase() ===
                budget.category.toLowerCase()
            ) {

                spentAmount = spentAmount + transaction.amount;

            }

        });


        // Remaining amount

        let remainingAmount = budget.amount - spentAmount;


        // Percentage

        let percentage = (spentAmount / budget.amount) * 100;


        // Prevent percentage above 100

        if (percentage > 100) {

            percentage = 100;

        }


        // Prevent negative percentage

        if (percentage < 0) {

            percentage = 0;

        }


        // Warning message

        let warningMessage = "";


        if (spentAmount > budget.amount) {

            warningMessage =
                "⚠️ Budget exceeded!";

        }

        else if (spentAmount >= budget.amount * 0.8) {

            warningMessage =
                "⚠️ You are close to your budget limit.";

        }

        else {

            warningMessage =
                "You are within your budget.";

        }


        // Create card

        const card = document.createElement("div");
        card.className ="budget-card";


        card.innerHTML = `

            <div class="budget-card-header">

                <h3>
                    ${budget.category}
                </h3>

                <span>
                    ₹${budget.amount}
                </span>

            </div>


            <div class="budget-card-info">

                <p>Spent</p>

                <strong>
                    ₹${spentAmount}
                </strong>

            </div>


            <div class="budget-card-info">

                <p>Remaining</p>

                <strong>
                    ₹${remainingAmount}
                </strong>

            </div>


            <div class="budget-progress-info">

                <span>
                    Budget Used
                </span>

                <span>
                    ${percentage.toFixed(0)}%
                </span>

            </div>


            <div class="progress-bar">

                <div
                    class="progress-fill"
                    style="width: ${percentage}%"
                >
                </div>

            </div>


            <p style="margin-top: 12px; color: #64748b;">
                ${warningMessage}
            </p>


            <div class="budget-card-actions">

                <button
                    type="button"
                    class="edit-budget-btn"
                >
                    Edit
                </button>

                <button
                    type="button"
                    class="delete-budget-btn"
                >
                    Delete
                </button>

            </div>

        `;


        budgetCards.appendChild(card);


        // Edit button

        const editBtn = card.querySelector(".edit-budget-btn");


        editBtn.addEventListener("click",function() {

                editingBudgetId = budget.id;

                budgetCategory.value = budget.category;

                budgetAmount.value = budget.amount;

                addBudgetBtn.textContent = "Update Budget";

            }
        );


        // Delete button

        const deleteBtn = card.querySelector(".delete-budget-btn");


        deleteBtn.addEventListener("click",function() {

                const index = budgets.findIndex(function(item) {
                         return item.id === budget.id;

                        }
                    );


                if (index !== -1) {

                    budgets.splice(index, 1);

                }


                localStorage.setItem("budgets",JSON.stringify(budgets));
                renderBudgets();

            }
        );

    });


    // Remaining Budget

    const remainingBudget = totalBudget - totalSpent;


    // Budget Usage

    let budgetUsage = 0;


    if (totalBudget > 0) {

        budgetUsage =
            (totalSpent / totalBudget) * 100;

    }


    // Display summary

    totalBudgetElement.textContent = "₹" + totalBudget;

    totalSpentElement.textContent = "₹" + totalSpent;

    remainingBudgetElement.textContent = "₹" + remainingBudget;

    budgetUsageElement.textContent = budgetUsage.toFixed(0) + "%";

}


// Add / Update Budget
addBudgetBtn.addEventListener("click",function() {

        // Get values
        const category = budgetCategory.value;
        const amount =  Number(budgetAmount.value);


        // Validation
        if (category === "" ||amount <= 0) {

            alert(
                "Please select a category and enter a valid amount."
            );

            return;

        }


        // Edit existing budget

        if (editingBudgetId !== null) {


            const budget =budgets.find(function(item) {
                return item.id === editingBudgetId;

            }
                );


            budget.category = category;
            budget.amount = amount;


            localStorage.setItem("budgets",JSON.stringify(budgets));
            editingBudgetId  = null;
            addBudgetBtn.textContent = "Add Budget";

        }


        // Add new budget

        else {
            const budget = {

                id: Date.now(),

                category: category,

                amount: amount

            };


            budgets.push(budget);
            localStorage.setItem("budgets",JSON.stringify(budgets));

        }


        // Clear form

        budgetCategory.value = "";
        budgetAmount.value = "";


        // Refresh page data

        renderBudgets();

    }
);


// Display budgets when page opens

renderBudgets();