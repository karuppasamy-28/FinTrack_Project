// ========================================
// GET DATA FROM LOCALSTORAGE
// ========================================


// Get transactions

const transactions =
    JSON.parse(localStorage.getItem("transactions")) || [];


// Get budgets

const budgets =
    JSON.parse(localStorage.getItem("budgets")) || [];


// Get savings goals

const goals =
    JSON.parse(localStorage.getItem("goals")) || [];



// ========================================
// GET HTML ELEMENTS
// ========================================


const healthScoreElement = document.getElementById("health-score");
const healthStatusElement = document.getElementById("health-status");
const healthScoreFill = document.getElementById("health-score-fill");
const healthMessageElement = document.getElementById("health-message");
const savingsRateElement = document.getElementById("savings-rate");
const budgetControlElement = document.getElementById("budget-control");
const expenseControlElement = document.getElementById("expense-control");
const savingsGoalsElement = document.getElementById("savings-goals");
const recommendationList = document.getElementById("recommendation-list");



// ========================================
// HELPER FUNCTION
// ========================================


// Keeps a value between 0 and 100

function limitPercentage(value) {

    if (value < 0) {
        return 0;
    }

    if (value > 100) {
        return 100;
    }

    return value;

}



// ========================================
// CALCULATE TOTAL INCOME
// ========================================


let totalIncome = 0 ;
transactions.forEach(function(transaction) {

    if (transaction.type === "Income") {

        totalIncome = totalIncome + transaction.amount;

    }

});



// ========================================
// CALCULATE TOTAL EXPENSE
// ========================================


let totalExpense = 0;


transactions.forEach(function(transaction) {

    if (transaction.type === "Expense") {

        totalExpense =
            totalExpense + transaction.amount;

    }

});



// ========================================
// 1. SAVINGS RATE
// ========================================


let savingsRate = 0;
if (totalIncome > 0) {

    savingsRate = ((totalIncome - totalExpense) / totalIncome) * 100;

}


savingsRate = limitPercentage(savingsRate);



// ========================================
// 2. BUDGET CONTROL
// ========================================


let totalBudget = 0;
budgets.forEach(function(budget) {
     totalBudget = totalBudget + budget.amount;

});


let budgetControl = 0;
if (totalBudget > 0) {
    budgetControl = (1 - (totalExpense / totalBudget)) * 100;

}


budgetControl = limitPercentage(budgetControl);



// ========================================
// 3. EXPENSE CONTROL
// ========================================


let expenseControl = 0;
if (totalIncome > 0) {

    expenseControl =(1 - (totalExpense / totalIncome)) * 100;

}
expenseControl = limitPercentage(expenseControl);



// ========================================
// 4. SAVINGS GOAL PROGRESS
// ========================================


let savingsGoalsProgress = 0;


if (goals.length > 0) {

    let totalGoalPercentage = 0;


    goals.forEach(function(goal) {

        let goalPercentage =
            (goal.savedAmount / goal.targetAmount) * 100;


        goalPercentage =
            limitPercentage(goalPercentage);


        totalGoalPercentage =
            totalGoalPercentage + goalPercentage;

    });


    savingsGoalsProgress =
        totalGoalPercentage / goals.length;

}


savingsGoalsProgress =
    limitPercentage(savingsGoalsProgress);



// ========================================
// CALCULATE FINAL HEALTH SCORE
// ========================================


// Each factor has a weight:
//
// Savings Rate       → 30%
// Budget Control     → 25%
// Expense Control    → 20%
// Savings Goals      → 25%


let healthScore =
    (savingsRate * 0.30) +
    (budgetControl * 0.25) +
    (expenseControl * 0.20) +
    (savingsGoalsProgress * 0.25);


healthScore =
    Math.round(healthScore);


healthScore =
    limitPercentage(healthScore);



// ========================================
// HEALTH STATUS
// ========================================


let healthStatus = "";

let healthMessage = "";


if (healthScore >= 80) {

    healthStatus =
        "Excellent";

    healthMessage =
        "Your financial habits are very healthy. Keep maintaining them.";

}
else if (healthScore >= 60) {

    healthStatus =
        "Good";

    healthMessage =
        "Your financial habits are on the right track.";

}
else if (healthScore >= 40) {

    healthStatus =
        "Fair";

    healthMessage =
        "Your finances are manageable, but there is room for improvement.";

}
else {

    healthStatus =
        "Needs Improvement";

    healthMessage =
        "Try to reduce unnecessary expenses and improve your savings.";

}



// ========================================
// DISPLAY HEALTH SCORE
// ========================================


healthScoreElement.textContent =
    healthScore;


healthStatusElement.textContent =
    healthStatus;


healthScoreFill.style.width =
    healthScore + "%";


healthMessageElement.textContent =
    healthMessage;



// ========================================
// DISPLAY HEALTH FACTORS
// ========================================


savingsRateElement.textContent =
    savingsRate.toFixed(0) + "%";


budgetControlElement.textContent =
    budgetControl.toFixed(0) + "%";


expenseControlElement.textContent =
    expenseControl.toFixed(0) + "%";


savingsGoalsElement.textContent =
    savingsGoalsProgress.toFixed(0) + "%";



// ========================================
// RECOMMENDATIONS
// ========================================


// Clear old recommendations

recommendationList.innerHTML = "";



// Savings recommendation

if (savingsRate < 20) {

    const recommendation =
        document.createElement("div");

    recommendation.className =
        "recommendation-item";

    recommendation.textContent =
        "💰 Try to increase your savings by reducing unnecessary expenses.";

    recommendationList.appendChild(
        recommendation
    );

}
else {

    const recommendation =
        document.createElement("div");

    recommendation.className =
        "recommendation-item";

    recommendation.textContent =
        "💰 You are maintaining a healthy savings rate. Keep it up!";

    recommendationList.appendChild(
        recommendation
    );

}



// Budget recommendation

if (budgetControl < 20) {

    const recommendation =
        document.createElement("div");

    recommendation.className =
        "recommendation-item";

    recommendation.textContent =
        "📊 Your spending is close to or above your budget. Review your expenses.";

    recommendationList.appendChild(
        recommendation
    );

}
else if (budgets.length === 0) {

    const recommendation =
        document.createElement("div");

    recommendation.className =
        "recommendation-item";

    recommendation.textContent =
        "📊 Create category budgets to better control your monthly spending.";

    recommendationList.appendChild(
        recommendation
    );

}
else {

    const recommendation =
        document.createElement("div");

    recommendation.className =
        "recommendation-item";

    recommendation.textContent =
        "📊 Your spending is currently under your total budget.";

    recommendationList.appendChild(
        recommendation
    );

}



// Savings goals recommendation

if (goals.length === 0) {

    const recommendation =
        document.createElement("div");

    recommendation.className =
        "recommendation-item";

    recommendation.textContent =
        "🎯 Create a savings goal to start planning for your future expenses.";

    recommendationList.appendChild(
        recommendation
    );

}
else if (savingsGoalsProgress < 50) {

    const recommendation =
        document.createElement("div");

    recommendation.className =
        "recommendation-item";

    recommendation.textContent =
        "🎯 Continue contributing regularly to your savings goals.";

    recommendationList.appendChild(
        recommendation
    );

}
else {

    const recommendation =
        document.createElement("div");

    recommendation.className =
        "recommendation-item";

    recommendation.textContent =
        "🎯 You are making good progress toward your savings goals.";

    recommendationList.appendChild(
        recommendation
    );

}



// Expense recommendation

if (totalIncome > 0 && totalExpense > totalIncome * 0.8) {

    const recommendation =
        document.createElement("div");

    recommendation.className =
        "recommendation-item";

    recommendation.textContent =
        "💸 Your expenses are using a large portion of your income. Consider reducing unnecessary spending.";

    recommendationList.appendChild(
        recommendation
    );

}
else {

    const recommendation =
        document.createElement("div");

    recommendation.className =
        "recommendation-item";

    recommendation.textContent =
        "💸 Your expenses are reasonably controlled compared with your income.";

    recommendationList.appendChild(
        recommendation
    );

}