// Задание 1:
for (let privet = 0; privet < 2; privet++) {
    console.log("Привет");
}

// Задание 2:
for (let a = 1; a <= 5; a++) {
    console.log(a);
}

// Задание 3:
for (let b = 7; b <= 22; b++) {
    console.log(b);
}

// Задание 4:
const obj = {
    "Коля": '200',
    "Вася": '300',
    "Петя": '400'
}

for (const key in obj) {
    console.log(`${key} - ${obj[key]} долларов`);
} 

// Задание 5:
let n = 1000;
let sum = 0;

while (n>=50) {
    n/=2;
    console.log(n);
    sum++; 
}

console.log (`Количество циклов: ${sum}`);

// Задание 5:
let friday = 5;

let allDay = 31;

for (let day = friday; day <= allDay; day += 7) {
    console.log(`Сегодня пятница, ${day}-е число. Необходимо подготовить отчет.`);
}