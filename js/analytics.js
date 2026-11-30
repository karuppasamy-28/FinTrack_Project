// Get transactions from LocalStorage

const transactions = JSON.parse(localStorage.getItem("transactions")) || [];


// Get HTML elements

const totalSpendingElement = document.getElementById("total-spending");
const highestSpendingElement = document.getElementById("highest-spending");
const averageMonthlySpendingElement = document.getElementById("average-monthly-spending");
const analyticsMonthElement = document.getElementById("analytics-month");
const analyticsCategories = document.getElementById("analytics-categories");


// Store only Expense transactions

const expenseTransactions =transactions.filter(function(transaction) {
            return transaction.type === "Expense";
});


// Calculate Total Spending

let totalSpending = 0;

expenseTransactions.forEach(function(transaction) {

    totalSpending = totalSpending + transaction.amount;

});


// Display Total Spending

totalSpendingElement.textContent = "₹" + totalSpending;


// Calculate spending by category
let categorySpending = {};

expenseTransactions.forEach(function(transaction) {

    const category = transaction.category;


    if (categorySpending[category] === undefined) {

        categorySpending[category] = 0;

    }


    categorySpending[category] =
        categorySpending[category] + transaction.amount;

});


// Find Highest Spending Category

let highestCategory = "-";

let highestAmount = 0;


for (let category in categorySpending) {

    if (
        categorySpending[category] >
        highestAmount
    ) {

        highestAmount = categorySpending[category];

        highestCategory = category;

    }

}


// Display Highest Spending
highestSpendingElement.textContent = highestCategory;


// Calculate Average Monthly Spending

let months = [];


expenseTransactions.forEach(function(transaction) {

    const month = transaction.date.substring(0, 7);


    if (!months.includes(month)) {

        months.push(month);

    }

});


let averageMonthlySpending = 0;


if (months.length > 0) {

    averageMonthlySpending = totalSpending / months.length;

}


// Display Average Monthly Spending

averageMonthlySpendingElement.textContent = "₹" + averageMonthlySpending.toFixed(0);


// Display current/latest month

if (expenseTransactions.length > 0) {

    const latestTransaction =
        expenseTransactions[expenseTransactions.length - 1];


    const date =
        new Date(latestTransaction.date);


    const monthName =
        date.toLocaleDateString("en-IN", {
            month: "long",
            year: "numeric"
        });


    analyticsMonthElement.textContent =
        monthName;

} else {

    analyticsMonthElement.textContent =
        "No Data";

}


// Create Category Analysis

for (let category in categorySpending) {

    const amount =
        categorySpending[category];


    // Calculate percentage

    let percentage =
        (amount / totalSpending) * 100;


    // Create category container

    const categoryDiv =
        document.createElement("div");


    categoryDiv.className =
        "analytics-category";


    categoryDiv.innerHTML = `

        <div class="analytics-category-header">

            <span>
                ${category}
            </span>

            <strong>
                ₹${amount}
            </strong>

        </div>


        <div class="analytics-bar">

            <div
                class="analytics-bar-fill"
                style="width: ${percentage}%"
            >
            </div>

        </div>


        <p>
            ${percentage.toFixed(0)}% of total spending
        </p>

    `;


    analyticsCategories.appendChild(
        categoryDiv
    );

}