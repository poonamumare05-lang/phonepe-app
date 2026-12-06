
let balance = 5000;

function login() {
    let name = document.getElementById("username").value;

    if (name.trim() === "") {
        alert("Please enter your name");
        return;
    }

    document.querySelector("header p").innerText =
        "Welcome, " + name;

    document.getElementById("loginBox").style.display = "none";

    alert("Login successful!");
}

function addMoney() {
    let amount = Number(prompt("Enter amount to add:"));

    if (!Number.isFinite(amount) || amount <= 0) {
        alert("Enter a valid amount");
        return;
    }

    balance += amount;
    updateBalance();

    addTransaction("Money Added", amount);
}

function sendMoney() {
    let mobile = prompt("Enter mobile number:");

    if (!mobile || !/^\d{10}$/.test(mobile)) {
        alert("Enter a valid 10 digit mobile number");
        return;
    }

    let amount = Number(prompt("Enter amount:"));

    if (!Number.isFinite(amount) || amount <= 0) {
        alert("Enter a valid amount");
        return;
    }

    if (amount > balance) {
        alert("Insufficient balance");
        return;
    }

    balance -= amount;
    updateBalance();

    addTransaction("Sent to " + mobile, amount);

    alert("Demo transfer successful!");
}

function payment(type) {
    let amount = Number(prompt("Enter " + type + " amount:"));

    if (!Number.isFinite(amount) || amount <= 0) {
        alert("Enter a valid amount");
        return;
    }

    if (amount > balance) {
        alert("Insufficient balance");
        return;
    }

    balance -= amount;
    updateBalance();

    addTransaction(type, amount);

    alert("Demo payment successful!");
}

function scanPay() {
    alert("QR Scanner is a demo feature. No real QR payment is supported.");
}

function updateBalance() {
    document.getElementById("balance").innerText =
        balance.toLocaleString("en-IN");
}

function addTransaction(name, amount) {
    let transactions = document.getElementById("transactions");

    let item = document.createElement("div");
    item.className = "transaction";

    let title = document.createElement("span");
    title.textContent = name;

    let value = document.createElement("strong");
    value.textContent = "₹" + amount.toLocaleString("en-IN");

    item.append(title, value);

    transactions.prepend(item);

    let empty = transactions.querySelector(".empty");
    if (empty) empty.remove();
}

function showProfile() {
    alert("PhonePe Demo User Profile");
}

function showMessage(message) {
    alert(message);
}

function goHome() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}
