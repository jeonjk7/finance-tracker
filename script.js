let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

// INITIAL LOAD
updateUI();
generateChart();

// ADD TRANSACTION
function addTransaction() {
    let desc = document.getElementById("desc").value;
    let amount = document.getElementById("amount").value;
    let type = document.getElementById("type").value;
    let date = document.getElementById("date").value;

    if (!desc || !amount || !date) {
        alert("Please fill all fields!");
        return;
    }

    transactions.push({
        desc,
        amount: Number(amount),
        type,
        date
    });

    saveAndReload();
}

// DELETE
function deleteTransaction(index) {
    transactions.splice(index, 1);
    saveAndReload();
}

// EDIT
function editTransaction(index) {
    let t = transactions[index];

    document.getElementById("desc").value = t.desc;
    document.getElementById("amount").value = t.amount;
    document.getElementById("type").value = t.type;
    document.getElementById("date").value = t.date;

    transactions.splice(index, 1);
    saveAndReload();
}

// SAVE + RELOAD UI
function saveAndReload() {
    localStorage.setItem("transactions", JSON.stringify(transactions));
    updateUI();
    generateChart();
}

// UPDATE UI
function updateUI() {
    let list = document.getElementById("list");
    list.innerHTML = "";

    let balance = 0;

    transactions.forEach((t, index) => {
        let li = document.createElement("li");

        li.innerHTML = `
            <span class="${t.type}">
                ${t.desc} - ₹${t.amount} <br>
                <small>${t.date}</small>
            </span>

            <span>
                <button onclick="editTransaction(${index})">✏️</button>
                <button onclick="deleteTransaction(${index})">❌</button>
            </span>
        `;

        if (t.type === "income") balance += t.amount;
        else balance -= t.amount;

        list.appendChild(li);
    });

    document.getElementById("balance").textContent = balance;
}

// PIE CHART
let chart;

function generateChart() {
    let income = 0, expense = 0;

    transactions.forEach(t => {
        if (t.type === "income") income += t.amount;
        else expense += t.amount;
    });

    let ctx = document.getElementById("summaryChart").getContext("2d");

    if (chart) chart.destroy();

    chart = new Chart(ctx, {
        type: "pie",
        data: {
            labels: ["Income", "Expense"],
            datasets: [{
                data: [income, expense],
            }]
        }
    });
}

// DARK MODE
document.getElementById("themeBtn").onclick = () => {
    document.body.classList.toggle("dark");
};