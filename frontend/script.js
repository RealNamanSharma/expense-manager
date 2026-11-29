
const API_URL = "";

const form = document.getElementById("expense-form");
const expenseList = document.getElementById("expense-list");
const totalAmountSpan = document.getElementById("total-amount");


async function loadExpenses() {
    const response = await fetch(`${API_URL}/expenses`);
    const expenses = await response.json();

    expenseList.innerHTML = "";

    expenses.forEach(exp => {
        const li = document.createElement("li");
        li.textContent = `#${exp[0]} | ${exp[1]} - ₹${exp[2]} (${exp[3]}) on ${exp[4]} `;

        // Create a Delete button for each item
        const delBtn = document.createElement("button");
        delBtn.textContent = "Delete";
        delBtn.onclick = () => deleteExpense(exp[0]);

        li.appendChild(delBtn);
        expenseList.appendChild(li);
    });


    const totalRes = await fetch(`${API_URL}/expenses/total_expense`);
    const totalData = await totalRes.json();
    totalAmountSpan.textContent = totalData.total_expense;
}


form.addEventListener("submit", async (event) => {

    event.preventDefault();

    const newExpense = {
        id: Number(document.getElementById("exp_id").value),
        title: document.getElementById("exp_title").value,
        amount: Number(document.getElementById("exp_amount").value),
        category: document.getElementById("category").value,
        expense_date: document.getElementById("date").value
    };


    await fetch(`${API_URL}/expenses`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json" 
        },
        body: JSON.stringify(newExpense)
    });

    form.reset();    
    loadExpenses();  
});


async function deleteExpense(id) {
    await fetch(`${API_URL}/expenses/${id}`, {
        method: "DELETE"
    });
    loadExpenses(); 
}


const updateForm = document.getElementById("update-form");

updateForm.addEventListener("submit", async (event) => {
    event.preventDefault(); // Stop page reload

    const idToUpdate = Number(document.getElementById("upd_id").value);


    const updatedExpense = {
        id: idToUpdate,
        title: document.getElementById("upd_title").value,
        amount: Number(document.getElementById("upd_amount").value),
        category: document.getElementById("upd_category").value,
        expense_date: document.getElementById("upd_date").value
    };


    const response = await fetch(`${API_URL}/expenses/${idToUpdate}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(updatedExpense)
    });

    const result = await response.json();


    if (result.message) {
        alert(result.message);
    } else {
        updateForm.reset(); 
        loadExpenses();     
    }
});


loadExpenses();