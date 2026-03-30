const API = "http://localhost:8080/api/accounts";

function createAccount() {
    const name = document.getElementById("name").value;
    const balance = document.getElementById("balance").value;

    fetch(API, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            name: name,
            balance: balance
        })
    }).then(() => loadAccounts());
}

function loadAccounts() {
    fetch(API)
        .then(res => res.json())
        .then(data => {
            const list = document.getElementById("accounts");
            list.innerHTML = "";

            data.forEach(acc => {
                const li = document.createElement("li");

                li.innerHTML = `
                    <b>${acc.name}</b> - ₹${acc.balance}
                    <br>
                    <button onclick="deposit(${acc.id})">Deposit</button>
                    <button onclick="withdraw(${acc.id})">Withdraw</button>
                    <button onclick="transfer(${acc.id})">Transfer</button>
                `;

                list.appendChild(li);
            });
        });
}

function deposit(id) {
    const amount = prompt("Enter deposit amount:");
    fetch(`${API}/deposit/${id}?amount=${amount}`, {
        method: "PUT"
    }).then(() => loadAccounts());
}

function withdraw(id) {
    const amount = prompt("Enter withdraw amount:");
    fetch(`${API}/withdraw/${id}?amount=${amount}`, {
        method: "PUT"
    }).then(() => loadAccounts());
}

function transfer(fromId) {
    const toId = prompt("Enter receiver account ID:");
    const amount = prompt("Enter amount:");

    fetch(`${API}/transfer?fromId=${fromId}&toId=${toId}&amount=${amount}`, {
        method: "PUT"
    }).then(res => res.text())
      .then(msg => {
          alert(msg);
          loadAccounts();
      });
}

loadAccounts();