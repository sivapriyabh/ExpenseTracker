

const incomeAmount = document.getElementById("incomeAmount");
const expenseAmount = document.getElementById("expenseAmount");
const balanceAmount = document.getElementById("balanceAmount");
const incomeCard = document.getElementById("incomeCard");
const spentCard = document.getElementById("spentCard");
const totalExpense = document.getElementById("totalExpense");
const balanceProgress = document.getElementById("balanceProgress");
const balancePercent = document.getElementById("balancePercent");

const transactionTable = document.getElementById("transactionTable");

const categoryList = document.getElementById("categoryList");

const sortBtn = document.getElementById("sortBtn");
const filterBtn = document.getElementById("filterBtn");
const exportBtn = document.getElementById("exportBtn");


const todayDate = document.getElementById("todayDate");
const viewSelect = document.getElementById("viewSelect");
const chartView = document.getElementById("chartView");

let expenseChart;




const expenseModal = document.getElementById("expenseModal");

const openExpenseModal =
    document.getElementById("openExpenseModal");

const closeModal =
    document.getElementById("closeModal");

const cancelBtn =
    document.getElementById("cancelBtn");



const amount =
    document.getElementById("amount");

const category =
    document.getElementById("category");

const description =
    document.getElementById("description");

const expenseDate =
    document.getElementById("expenseDate");

const addExpense =
    document.getElementById("addExpense");




const incomeModal =
    document.getElementById("incomeModal");

const openIncomeModal =
    document.getElementById("openIncomeModal");

const closeIncomeModal =
    document.getElementById("closeIncomeModal");

const cancelIncomeBtn =
    document.getElementById("cancelIncomeBtn");



const incomeAmountInput =
    document.getElementById("incomeAmountInput");

const incomeCategory =
    document.getElementById("incomeCategory");

const incomeDate =
    document.getElementById("incomeDate");

const addIncome =
    document.getElementById("addIncome");




let incomes =
    JSON.parse(localStorage.getItem("incomes")) || [];

let expenses =
    JSON.parse(localStorage.getItem("expenses")) || [];




function saveData() {

    localStorage.setItem(
        "incomes",
        JSON.stringify(incomes)
    );

    localStorage.setItem(
        "expenses",
        JSON.stringify(expenses)
    );

}


function formatMoney(value) {

    return "$" + Number(value).toLocaleString(
        undefined,
        {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }
    );

}



function clearExpenseForm() {

    amount.value = "";
    description.value = "";
    category.selectedIndex = 0;
    expenseDate.value = "";

}

function clearIncomeForm() {

    incomeAmountInput.value = "";
    incomeCategory.selectedIndex = 0;
    incomeDate.value = "";

}



openExpenseModal.addEventListener("click", function () {

    expenseModal.classList.add("active");

});

closeModal.addEventListener("click", function () {

    expenseModal.classList.remove("active");

});

cancelBtn.addEventListener("click", function () {

    expenseModal.classList.remove("active");

});




openIncomeModal.addEventListener("click", function () {

    incomeModal.classList.add("active");

});

closeIncomeModal.addEventListener("click", function () {

    incomeModal.classList.remove("active");

});

cancelIncomeBtn.addEventListener("click", function () {

    incomeModal.classList.remove("active");

});


window.addEventListener("click", function (e) {

    if (e.target === expenseModal) {

        expenseModal.classList.remove("active");

    }

    if (e.target === incomeModal) {

        incomeModal.classList.remove("active");

    }

});


const today = new Date().toISOString().split("T")[0];

todayDate.value = today;

expenseDate.value = today;

incomeDate.value = today;



addIncome.addEventListener("click", function () {

    const amountValue = Number(incomeAmountInput.value);

    const categoryValue = incomeCategory.value;

    const dateValue = incomeDate.value;

    if (amountValue <= 0) {

        alert("Please enter a valid income amount.");

        return;

    }

    if (dateValue === "") {

        alert("Please select a date.");

        return;

    }

   
    const income = {

        id: Date.now(),

        type: "Income",

        amount: amountValue,

        category: categoryValue,

        description: categoryValue,

        date: dateValue

    };

   
    incomes.push(income);

    saveData();

   
    updateDashboard();

    renderTransactions();

    renderCategorySummary();

    createChart();

    clearIncomeForm();

  
    incomeModal.classList.remove("active");

});





addExpense.addEventListener("click", function () {

    const amountValue = Number(amount.value);

    const categoryValue = category.value;

    const descriptionValue = description.value.trim();

    const dateValue = expenseDate.value;

  
    if (amountValue <= 0) {

        alert("Please enter a valid expense amount.");

        return;

    }

    if (descriptionValue === "") {

        alert("Please enter description.");

        return;

    }

    if (dateValue === "") {

        alert("Please select a date.");

        return;

    }


    const expense = {

        id: Date.now(),

        type: "Expense",

        amount: amountValue,

        category: categoryValue,

        description: descriptionValue,

        date: dateValue

    };

    
    expenses.push(expense);

    saveData();


    updateDashboard();

    renderTransactions();

    renderCategorySummary();

    createChart();

    clearExpenseForm();

  
    expenseModal.classList.remove("active");

});





function getTotalIncome() {

    let total = 0;

    incomes.forEach(function (item) {

        total += item.amount;

    });

    return total;

}




function getTotalExpense() {

    let total = 0;

    expenses.forEach(function (item) {

        total += item.amount;

    });

    return total;

}



function getBalance() {

    return getTotalIncome() - getTotalExpense();

}




function updateDashboard() {

    const totalIncome = getTotalIncome();

    const totalExpenseValue = getTotalExpense();

    const balance = getBalance();

    incomeAmount.textContent =
        formatMoney(totalIncome);

    expenseAmount.textContent =
        formatMoney(totalExpenseValue);

    balanceAmount.textContent =
        formatMoney(balance);

    incomeCard.textContent =
        formatMoney(totalIncome);

    spentCard.textContent =
        formatMoney(totalExpenseValue);

    totalExpense.textContent =
        formatMoney(totalExpenseValue);


   

    let percent = 100;

    if (totalIncome > 0) {

        percent = (balance / totalIncome) * 100;

        if (percent < 0) {

            percent = 0;

        }

        if (percent > 100) {

            percent = 100;

        }

    }

    balanceProgress.style.width = percent + "%";

    balancePercent.textContent =
        percent.toFixed(0) + "% Balance Remaining";

}




function getAllTransactions() {

    let allTransactions = [];

    incomes.forEach(function (item) {

        allTransactions.push(item);

    });

    expenses.forEach(function (item) {

        allTransactions.push(item);

    });

    allTransactions.sort(function (a, b) {

        return new Date(b.date) - new Date(a.date);

    });

    return allTransactions;

}





function renderTransactions() {

    transactionTable.innerHTML = "";

    const transactions = getAllTransactions();

    if (transactions.length === 0) {

        transactionTable.innerHTML = `
            <tr>
                <td colspan="6" style="text-align:center;">
                    No Transactions Found
                </td>
            </tr>
        `;

        return;

    }

    transactions.forEach(function(item){

        const row = document.createElement("tr");

        row.innerHTML = `

            <td>${item.date}</td>

            <td>${item.category}</td>

            <td>${item.description}</td>

            <td>${formatMoney(item.amount)}</td>

            <td>

                <span class="status ${item.type==="Income" ? "success":"danger"}">

                    ${item.type}

                </span>

            </td>

            <td>

                <button
                    class="delete-btn"
                    onclick="deleteTransaction(${item.id},'${item.type}')">

                    Delete

                </button>

            </td>

        `;

        transactionTable.appendChild(row);

    });

}





function deleteTransaction(id,type){

    if(type==="Income"){

        incomes = incomes.filter(function(item){

            return item.id !== id;

        });

    }

    else{

        expenses = expenses.filter(function(item){

            return item.id !== id;

        });

    }

    saveData();

    updateDashboard();

    renderTransactions();

    renderCategorySummary();

    createChart();

}


function renderCategorySummary(){

    categoryList.innerHTML="";

    if(expenses.length===0){

        categoryList.innerHTML=`

            <div class="empty">

                No Expense Data

            </div>

        `;

        return;

    }

    const categories={};

    expenses.forEach(function(item){

        if(categories[item.category]){

            categories[item.category]+=item.amount;

        }

        else{

            categories[item.category]=item.amount;

        }

    });

    const total=getTotalExpense();


    for(const name in categories){

        const amount=categories[name];

        const percent=((amount/total)*100).toFixed(0);

        const color=getCategoryColor(name);

        const div=document.createElement("div");

        div.className="category-item";

        div.innerHTML=`

            <div style="width:100%;">

                <div class="category-top">

                    <div class="category-name">

                        <div
                            class="dot"
                            style="background:${color};">
                        </div>

                        ${name}

                    </div>

                    <div class="category-value">

                        ${formatMoney(amount)}

                        <span class="percent">

                            ${percent}%

                        </span>

                    </div>

                </div>

                <div class="bar">

                    <div
                        class="fill"
                        style="
                            width:${percent}%;
                            background:${color};
                        ">

                    </div>

                </div>

            </div>

        `;

        categoryList.appendChild(div);

    }

}


function getCategoryColor(category){

    switch(category){

        case "Food & Health":
            return "#ff7043";

        case "Entertainment":
            return "#ffca28";

        case "Shopping":
            return "#42a5f5";

        case "Investment":
            return "#16c784";

        case "Transport":
            return "#ab47bc";

        case "Utilities":
            return "#26c6da";

        default:
            return "#9e9e9e";

    }

}


function createChart() {

    const canvas = document.getElementById("expenseChart");

    if (expenseChart) {

        expenseChart.destroy();

    }

    const chartType = chartView.value;

    let labels = [];

    let incomeData = [];

    let expenseData = [];


  

    if (chartType === "Monthly") {

        labels = [
            "Jan", "Feb", "Mar", "Apr",
            "May", "Jun", "Jul", "Aug",
            "Sep", "Oct", "Nov", "Dec"
        ];

        incomeData = new Array(12).fill(0);

        expenseData = new Array(12).fill(0);

        incomes.forEach(function (item) {

            const month = new Date(item.date).getMonth();

            incomeData[month] += item.amount;

        });

        expenses.forEach(function (item) {

            const month = new Date(item.date).getMonth();

            expenseData[month] += item.amount;

        });

    }




    else {

        const currentYear = new Date().getFullYear();

        for (let i = 4; i >= 0; i--) {

            const year = currentYear - i;

            labels.push(year);

            incomeData.push(0);

            expenseData.push(0);

        }

        incomes.forEach(function (item) {

            const year = new Date(item.date).getFullYear();

            const index = labels.indexOf(year);

            if (index !== -1) {

                incomeData[index] += item.amount;

            }

        });

        expenses.forEach(function (item) {

            const year = new Date(item.date).getFullYear();

            const index = labels.indexOf(year);

            if (index !== -1) {

                expenseData[index] += item.amount;

            }

        });

    }


    
    expenseChart = new Chart(canvas, {

        type: "bar",

        data: {

            labels: labels,

            datasets: [

                {

                    label: "Income",

                    data: incomeData,

                    backgroundColor: "#16c784",

                    borderRadius: 8

                },

                {

                    label: "Expense",

                    data: expenseData,

                    backgroundColor: "#ff7043",

                    borderRadius: 8

                }

            ]

        },

        options: {

            responsive: true,

            maintainAspectRatio: false,

            plugins: {

                legend: {

                    position: "top"

                }

            },

            scales: {

                y: {

                    beginAtZero: true

                }

            }

        }

    });

}





chartView.addEventListener("change", function () {

    createChart();

});





let sortNewest = true;

sortBtn.addEventListener("click", function () {

    sortNewest = !sortNewest;

    let list = getAllTransactions();

    list.sort(function (a, b) {

        if (sortNewest) {

            return new Date(b.date) - new Date(a.date);

        }

        return new Date(a.date) - new Date(b.date);

    });

    displayTransactions(list);

});




let currentFilter = "All";

filterBtn.addEventListener("click", function () {

    if (currentFilter === "All") {

        currentFilter = "Income";

    }

    else if (currentFilter === "Income") {

        currentFilter = "Expense";

    }

    else {

        currentFilter = "All";

    }

    let list = getAllTransactions();

    if (currentFilter !== "All") {

        list = list.filter(function (item) {

            return item.type === currentFilter;

        });

    }

    displayTransactions(list);

});




todayDate.addEventListener("change", function () {

    let list = getAllTransactions();

    if (todayDate.value !== "") {

        list = list.filter(function (item) {

            return item.date === todayDate.value;

        });

    }

    displayTransactions(list);

});




function displayTransactions(list) {

    transactionTable.innerHTML = "";

    if (list.length === 0) {

        transactionTable.innerHTML = `

            <tr>

                <td colspan="6" style="text-align:center">

                    No Transactions

                </td>

            </tr>

        `;

        return;

    }

    list.forEach(function (item) {

        const row = document.createElement("tr");

        row.innerHTML = `

            <td>${item.date}</td>

            <td>${item.category}</td>

            <td>${item.description}</td>

            <td>${formatMoney(item.amount)}</td>

            <td>

                <span class="status ${item.type === "Income" ? "success" : "danger"}">

                    ${item.type}

                </span>

            </td>

            <td>

                <button
                    class="delete-btn"
                    onclick="deleteTransaction(${item.id},'${item.type}')">

                    Delete

                </button>

            </td>

        `;

        transactionTable.appendChild(row);

    });

}



exportBtn.addEventListener("click", function () {

    let csv = "Date,Type,Category,Description,Amount\n";

    getAllTransactions().forEach(function (item) {

        csv +=
            item.date + "," +
            item.type + "," +
            item.category + "," +
            item.description + "," +
            item.amount + "\n";

    });

    const blob = new Blob([csv], {

        type: "text/csv"

    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;

    link.download = "transactions.csv";

    link.click();

    URL.revokeObjectURL(url);

});




viewSelect.addEventListener("change", function () {

    console.log("View:", viewSelect.value);

});




updateDashboard();

renderTransactions();

renderCategorySummary();

createChart();