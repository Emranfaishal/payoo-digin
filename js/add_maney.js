document.getElementById('add-money-login')
    .addEventListener('click', function () {
        console.log('tome ke click kor me');
        // 1
        const bankTk = getById("add-money-beak");
        // console.log(beckAcconet);
        if (bankTk == "Select back") {
            alert('pleas select a bank');
            return;
        }
        // 2
        const acc = getById("add-money-Number");
        if (acc.length != 11) {
            alert('pleas add to number');
            return;
        }
        // 3
        const amount = getById("add-money-amount");
        const newBalance = getBalance() + Number(amount);
        console.log(newBalance);
        // 4
        const pin = getById("add-money-pin");
        if (pin == '1234') {
            // alert('add money to me');
            // alert(`add money success from ${bankTk} at ${new Date()}`)
            setBalance(newBalance);

            // 1
            const history = document.getElementById('history');
            // 2
            const newHistory = document.createElement('div');
            // 3
            newHistory.innerHTML = `
            <div class="history-card p-5 bg-base-100 ">
                  Add money success from ${bankTk},acc-no ${amount} at ${new Date()}      
            </div>
            `;
            // 4
            history.append(newHistory);
        } else {
            alert('Invalid pin');
            return;
        }
    });