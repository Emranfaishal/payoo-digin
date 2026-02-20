// // console.log('tomer name mama js');
// console.log('tomer name mama js');

// index ja
document.getElementById('login-bnt')
    .addEventListener('click', function () {
        // console.log('click to bnt');
        // 1
        const inputNumber = document.getElementById('input-number');
        const contactNumber = inputNumber.value;
        // console.log(contactNumber);

        // 2
        const inputPassword = document.getElementById('input-password');
        const rightPassword = inputPassword.value;
        // console.log(rightPassword);

        // 3
        if (contactNumber == '01745002857' && rightPassword == '1234') {
            // alert('right log');
            window.location.assign("./home.html");
        } else {
            alert('failed login');
            return;
        }
    });