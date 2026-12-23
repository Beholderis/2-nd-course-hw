// Задание 1:

const min = (a, b) => (a < b) ? a : b;

console.log(min(8, 4));
console.log(min(6, 6));

// Задание 2:

const isOdd = (n) => (n % 2 === 0) ? 'Число четное' : 'Число нечетное';

console.log(isOdd(8));
console.log(isOdd(11));

// Задание 3:

function square(num) {
    console.log(num ** 2);
}

const up = (number) => number ** 2;

square(4);
console.log(up(5));

// Задание 4:

function age() {
    let age = +prompt('Сколько тебе лет?');

    if (age < 0) {
        alert('Вы ввели неправильное значение');
    } else if (age >= 0 && age <= 12) {
        alert('Привет, друг!');
    } else if (age >= 13) {
        alert('Добро пожаловать!');
    } else {
        alert('Вы ввели неправильное значение');
    }
}

age();

// Задание 5:

function calc(a, b) {
    if (isNaN(a) || isNaN(b)) {
        return 'Одно или оба значения не являются числом';
    } else {
        return a * b;
    }
}

console.log(calc(4, 8));

// Задание 6:

function getNumber() {

    let input = prompt('Введите число');
    let digit = Number(input);

    if (isNaN(digit)) {
        return 'Переданный параметр не является числом';
    } else {
        return `${digit} в кубе равняется ${digit ** 3}`;
    }
}

console.log(getNumber());

// Задание 7:

function getArea() {
    return 2 * Math.PI * this.radius ** 2;
}

function getPerimeter() {
    return 2 * Math.PI * this.radius;
}

const circle1 = {
    radius: 10,
    methodGetArea: getArea,
    methodGetPerimeter: getPerimeter,
}

const circle2 = {
    radius: 20,
    methodGetArea: getArea,
    methodGetPerimeter: getPerimeter,
}

console.log (circle1.methodGetArea());
console.log (circle2.methodGetPerimeter());