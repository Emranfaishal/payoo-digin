document.getElementById('login-monet')
    .addEventListener('click', function () {
        // 1
        const caseOutNumber = getById('caseOut-Number');
        if (caseOutNumber.length !== 11) {
            alert('Invalid agent number');
            return;
        }
        // 2
        const caseOut = getById('caseOut-amount');
        // 3
        const balance = getBalance();
        const newBalance = balance - Number(caseOut);
        if (newBalance < 0) {
            alert('Invalid Amount');
            return;
        }
        // 5
        const pin = getById('caseout-pin');
        if (pin === '1234') {
            // alert('caseOut total tk');
            setBalance(newBalance);
            // 1
            const history = document.getElementById('history');
            // 2
            const newHistory = document.createElement('div');
            // 3
            newHistory.innerHTML = `
            <div class="history-card p-5 bg-base-100 ">
                case out ${caseOutNumber} taka money success from ${caseOutNumber},acc-no ${balance } at ${new Date()}      
            </div>
            `;
            // 4
            history.append(newHistory);
        }
        else {
            alert('invalid pin');
            return;
        }
    });
// herd js

// console.log('tomer ke js');
// document.getElementById('login-monet')
//     .addEventListener('click', function () {

//         // 1
//         const caseOutNumberInput = document.getElementById("caseOut-Number");
//         const caseOutNumber = caseOutNumberInput.value;
//         // console.log(caseOutNumber);
//         if (caseOutNumber.length !== 11) {
//             alert('Invalid agent number');
//             return;
//         }
//         // 2
//         const caseOutAmountNumber = document.getElementById('caseOut-amount');
//         const caseOut = caseOutAmountNumber.value;
//         // console.log(caseOut);

//         // 3
//         const totalTk = document.getElementById('balance');
//         const tk = totalTk.innerText;
//         // console.log(tk);

//         // 4
//         const newBalance = Number(tk) - Number(caseOut);
//         if (newBalance < 0) {
//             alert('Invalid Amount');
//             return;
//         }
//         // console.log('total take', newBalance);

//         // 5
//         const pinNumber = document.getElementById('caseout-pin');
//         const pin = pinNumber.value;
//         if (pin === '1234') {
//             alert('caseOut total tk');
//             // console.log('newbalance', newBalance);
//             totalTk.innerText = newBalance;
//         }
//         else {
//             alert('invalid pin');
//             return;
//         }
//     });

// esje js

// function getById(id) {
//     const input = document.getElementById(id);
//     const output = input.value;
//     return output;
// }
// function getBalance() {
//     const getBalanceNumber = document.getElementById('balance');
//     const tk = getBalanceNumber.innerText;
//     return Number(tk);
// }
// document.getElementById('login-monet')
//     .addEventListener('click', function () {
//         // 1
//         const caseOutNumber = getById('caseOut-Number');
//         if (caseOutNumber.length !== 11) {
//             alert('Invalid agent number');
//             return;
//         }
//         // 2
//         const caseOut = getById('caseOut-amount');
//         // 3
//         // const totalTk = document.getElementById('balance');
//         // const tk = totalTk.innerText;
//         // 4
//         // const newBalance = Number(tk) - Number(caseOut);
//         const balance = getBalance();
//         const newBalance = balance - Number(caseOut);
//         if (newBalance < 0) {
//             alert('Invalid Amount');
//             return;
//         }
//         // 5
//         const pin = getById('caseout-pin');
//         if (pin === '1234') {
//             alert('caseOut total tk');
//             document.getElementById("balance").innerText = newBalance;
//         }
//         else {
//             alert('invalid pin');
//             return;
//         }
//     });
