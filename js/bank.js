// function ---1
function getById(id) {
    const input = document.getElementById(id);
    const output = input.value;
    return output;
}
// function----2
function getBalance() {
    const getBalanceNumber = document.getElementById('balance');
    const tk = getBalanceNumber.innerText;
    return Number(tk);
}
// function ---3
function setBalance(value) {
    const balance = document.getElementById('balance');
    balance.innerText = value;
}
// function ---4
function showOnly(id) {
    const addMoney = document.getElementById("add-money");
    const caseOut = document.getElementById("caseOut");
    const TransferMoney = document.getElementById("Transfer-Money");
    const Bonus = document.getElementById("Bonus-coupon");
    const PayBill = document.getElementById("Pay-Bill");
    const history = document.getElementById("history");
    addMoney.classList.add("hidden");
    caseOut.classList.add("hidden");
    TransferMoney.classList.add("hidden");
    Bonus.classList.add("hidden");
    PayBill.classList.add("hidden");
    history.classList.add("hidden");
    const selected = document.getElementById(id);
    selected.classList.remove("hidden");
}