// Задание 1:
let password = 'пароль';

let enterPassword = prompt('Введите пароль');

alert(enterPassword === password ? "Пароль введен верно" : "Пароль введен неправильно");

// Задание 2:

let c = 8;

if (c > 0 && c < 10) {
    alert('Верно');
} else {
    alert('Неверно');
}

// Задание 3:
let d = 150;
let e = 50;

if (d > 100 || e > 100) {
    alert('Верно');
} else {
    alert('Неверно');
}

// Задание 4:
let a = '2';
let b = '3';

alert(Number(a) + Number(b));

// Задание 5:
let monthNumber = 12;

switch (monthNumber) {
    case 12:
    case 1:
    case 2:
        alert('Зима');
        break;
    case 3:
    case 4:
    case 5:
        alert('Весна');
        break;

    case 6:
    case 7:
    case 8:
        alert('Лето');
        break;

    case 9:
    case 10:
    case 11:
        alert('Осень');
        break;

    default:
        alert('Некорректный номер месяца');
}
