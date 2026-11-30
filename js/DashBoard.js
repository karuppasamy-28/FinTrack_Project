                                     // DashBoard
// "Give me the transactions saved in LocalStorage." converts the saved string back into a JavaScript array."If there is no saved data, use an empty array."
const dashboardTransactions = JSON.parse(localStorage.getItem("transactions")) || [];

//
let totalIncome = 0;
dashboardTransactions.forEach(function(transaction) {
    if (transaction.type === "Income") {
        totalIncome = totalIncome + transaction.amount;
    }

});
let totalExpenses = 0;

dashboardTransactions.forEach(function(transaction) {

    if (transaction.type === "Expense") {

        totalExpenses =
            totalExpenses + transaction.amount;

    }

});

let currentBalance = totalIncome - totalExpenses;

const totalIncomeElement =
    document.getElementById("total-income");

const totalExpensesElement =
    document.getElementById("total-expenses");

const currentBalanceElement =
    document.getElementById("current-balance");

if (
    totalIncomeElement &&
    totalExpensesElement &&
    currentBalanceElement
) {

    totalIncomeElement.textContent =
        "₹" + totalIncome;

    totalExpensesElement.textContent =
        "₹" + totalExpenses;

    currentBalanceElement.textContent =
        "₹" + currentBalance;
}
