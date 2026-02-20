document.getElementById("Transfer-Money-login")
    .addEventListener('click', function () {
        const transferMoney = getById("Transfer-Money-Number");
        if (transferMoney.length != 11) {
            alert('Invalid agent number transfer');
            return;
        }
        const transferMoneyAmount = getById("Transfer-Money-amount");
        const newBalance = getBalance() - Number(transferMoneyAmount);
        if (newBalance < 0) {
            alert('Invalid Amount');
            return;
        }
        const pin = getById("Transfer-pin");
        if (pin === '1234') {
            setBalance(newBalance);
        }
        else {
            alert('invalid pin');
            return;
        }
    });