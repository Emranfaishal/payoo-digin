document.getElementById("Bonus-login")
    .addEventListener('click', function () {
        // console.log('Bonus-login click');
        const pin = getById("Bonus-pin");
        if (pin == 'ph12') {
            const value = getBalance() + 10;
            setBalance(value);
        } else {
            const value = getBalance()-0.5;
            setBalance(value);
        }
    });