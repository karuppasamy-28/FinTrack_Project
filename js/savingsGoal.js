// Stores all savings goals
let goals = [];
// Get saved goals from LocalStorage
const savedGoals = localStorage.getItem("goals");

if (savedGoals !== null) {
    goals = JSON.parse(savedGoals);
}


// Get HTML elements

const addGoalBtn = document.getElementById("add-goal-btn");
const goalName = document.getElementById("goal-name");
const targetAmount = document.getElementById("target-amount");
const savedAmount = document.getElementById("saved-amount");
const goalDeadline = document.getElementById("goal-deadline");
const goalCards = document.querySelector(".goal-cards");


// Used when editing a goal

let editingGoalId = null;


// Display all goals

function renderGoals() {

    // Clear old cards

    goalCards.innerHTML = "";


    // Create cards

    goals.forEach(function(goal) {


        // Calculate remaining amount

        let remainingAmount = goal.targetAmount - goal.savedAmount;


        // Calculate progress percentage

        let percentage = (goal.savedAmount / goal.targetAmount) * 100;


        // Prevent percentage above 100

        if (percentage > 100) {

            percentage = 100;

        }


        // Prevent negative percentage

        if (percentage < 0) {

            percentage = 0;

        }


        // Create card

        const card = document.createElement("div");
        card.className = "goal-card";


        card.innerHTML = `

            <div class="goal-card-header">

                <h3>
                    ${goal.name}
                </h3>

                <span>
                    ₹${goal.targetAmount}
                </span>

            </div>


            <div class="goal-details">

                <div>

                    <p>Saved</p>

                    <strong>
                        ₹${goal.savedAmount}
                    </strong>

                </div>


                <div>

                    <p>Remaining</p>

                    <strong>
                        ₹${remainingAmount}
                    </strong>

                </div>

            </div>


            <div class="goal-progress-info">

                <span>
                    Progress
                </span>

                <span>
                    ${percentage.toFixed(0)}%
                </span>

            </div>


            <div class="goal-progress-bar">

                <div
                    class="goal-progress-fill"
                    style="width: ${percentage}%"
                >
                </div>

            </div>


            <p class="goal-deadline">

                Target Date:
                ${goal.deadline}

            </p>


            <div class="goal-actions">

                <button
                    type="button"
                    class="goal-edit-btn"
                >
                    Edit
                </button>

                <button
                    type="button"
                    class="goal-delete-btn"
                >
                    Delete
                </button>

            </div>

        `;


        // Add card to page

        goalCards.appendChild(card);


        // Edit button

        const editBtn = card.querySelector(".goal-edit-btn");


        editBtn.addEventListener("click",function() {

                editingGoalId = goal.id;
                goalName.value = goal.name;
                targetAmount.value = goal.targetAmount;
                savedAmount.value = goal.savedAmount;
                goalDeadline.value  = goal.deadline;
                addGoalBtn.textContent = "Update Goal";

            }
        );


        // Delete button

        const deleteBtn =
            card.querySelector(".goal-delete-btn");


        deleteBtn.addEventListener("click",function() {


                const index =goals.findIndex(function(item) {
                           return item.id === goal.id;

                        }
                    );


                if (index !== -1) {

                    goals.splice(index, 1);

                }


                // Save updated goals

                localStorage.setItem("goals",JSON.stringify(goals));


                // Refresh cards
                renderGoals();

            }
        );

    });

}


// Add / Update Goal

addGoalBtn.addEventListener("click",function() {


        // Get values from inputs
        const name = goalName.value.trim();
        const target = Number(targetAmount.value);
        const saved = Number(savedAmount.value);
        const deadline = goalDeadline.value;


        // Validation

        if (name === "" || target <= 0 || saved < 0 || deadline === "") {

            alert(
                "Please enter valid goal details."
            );

            return;

        }


        // Saved amount cannot be greater
        // than target amount

        if (saved > target) {

            alert(
                "Current savings cannot be greater than the target amount."
            );

            return;

        }


        // EDIT existing goal

        if (editingGoalId !== null) {
                const goal =goals.find(function(item) {

                        return item.id === editingGoalId;

                    }
                );


            goal.name = name;
            goal.targetAmount =target;
            goal.savedAmount = saved;
            goal.deadline = deadline;


            // Save updated goal

            localStorage.setItem("goals",JSON.stringify(goals));


            // Exit edit mode

            editingGoalId = null;


            addGoalBtn.textContent = "Add Goal";

        }


        // ADD new goal

        else {


            const goal = {

                id: Date.now(),

                name: name,

                targetAmount: target,

                savedAmount: saved,

                deadline: deadline

            };


            // Add goal to array

            goals.push(goal);


            // Save to LocalStorage

            localStorage.setItem("goals",JSON.stringify(goals));

        }


        // Clear form

        goalName.value ="";
        targetAmount.value ="";
        savedAmount.value ="";
        goalDeadline.value ="";


        // Display updated goals

        renderGoals();

    }
);


// Display goals when page opens

renderGoals();