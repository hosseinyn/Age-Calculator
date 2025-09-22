const birthday = document.getElementById('birthday');
const output = document.getElementById('output');

function calculate() {
    let date = new Date();
    let year = date.getFullYear();
    let month = date.getMonth() + 1;
    let day = date.getDate();
    let hours = date.getHours();
    let minutes = date.getMinutes();
    let seconds = date.getSeconds();

    let birthdayValue = birthday.value.split('-');
    let birthdayYear = parseInt(birthdayValue[0]);
    let birthdayMonth = parseInt(birthdayValue[1]);
    let birthdayDay = parseInt(birthdayValue[2]);

    let resultYear = year - birthdayYear;
    let resultMonth = month - birthdayMonth;
    let resultDay = day - birthdayDay;

    if (resultDay < 0) {
        resultMonth--;
        let daysInLastMonth = new Date(year, month - 1, 0).getDate();
        resultDay = daysInLastMonth + resultDay;
    }
    if (resultMonth < 0) {
        resultYear--;
        resultMonth = 12 + resultMonth;
    }

    let result = resultYear + ' Years & ' + resultMonth + ' Months & ' + resultDay + ' Days & ' + hours + ' Hours & ' + minutes + ' Minutes & ' + seconds + ' Seconds Old :)';

    if (isNaN(birthdayYear) || isNaN(birthdayMonth) || isNaN(birthdayDay)) {
        output.value = 'Please Enter Birthday :)';
    } else {
        output.classList.add('big');
        output.value = result;
    }
}
