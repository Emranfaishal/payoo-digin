document.getElementById('Pay-Bill-login')
    .addEventListener('click', function () {
        const bankTk = getById("Pay-Bill-Bank");
        if (bankTk == "Select back") {
            alert('pleas select a bank');
            return;
        }
        const acc = getById("Pay-Bill-Number");
        if (acc.length != 11) {
            alert('pleas add to number');
            return;
        }
        const amount = getById("Pay-Bill-amount");
        const newBalance = getBalance() - Number(amount);
        if (newBalance < 0) {
            alert('Invalid Amount');
            return;
        }
        const pin = getById("pay-pin");
        if (pin == '1234') {
            setBalance(newBalance);
        } else {
            alert('Invalid pin');
            return;
        }
    });