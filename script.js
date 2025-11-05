// alert("Salom World!");

// const { a } = require("./a");

// O'zgaruvchilarni e'lon qilish 

// let ism = "Ali";
// console.log(ism);

// ism = "Vali";
// console.log(ism);

// const yosh = 25;
// console.log(yosh);

// yosh = 30; 


// const person = {
//     yosh: 25
// }
// console.log(person.yosh);

// yosh = 30;
// console.log(yosh);


// eski usul

// console.log(age);
// var age = 30;

// console.log(name);
// let name = "John";




//1-misol 


// const z = 1 
// const x = 3 ** 3

// console.log(z);
// console.log(x);


// 2-misol

// const r1 = 3 
// const r2 = 7
// const r3 = 1


// const x = Math.PI * r1 ** 2
// const y = Math.PI * r2 ** 2
// const z = Math.PI * r3 ** 2
// const e = x.toFixed(2)
// console.log(e);
// console.log(y);
// console.log(z);

// const r1 = 0
// const r2 = 19
// const r3 = 2

// const p = Math.PI * r1 ** 2
// const k = Math.PI * r2 ** 2
// const l = Math.PI * r3 ** 2
// const m = p.toFixed(2)
// console.log(m);
// console.log(k);
// console.log(l);


// 3-misol

// const S = 8;
// const h = 5;
// const a = 2 * S / h;
// const b = a.toFixed(2);
// console.log(b);

// 4-misol


// const r = 2;
// const S = 4 * Math.PI * r * r;
// const t = S.toFixed(2);
// console.log(t);


// 5-misol

// const a = 6;
// const b = 6;
// const c = 9;

// const p = (a + b + c) / 2;
// const s = p.toFixed(2);
// console.log(s);

// 6-misol

// const r = 8;
// const h = 9;

// const s = 2 * Math.PI * r * (r + h);
// const t = s.toFixed(2);
// console.log(t);

// ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

// 1-misol

// const n = 4;
// const y = (n * (n + 1)) / 2;
// const h = y.toFixed(2);
// console.log(h);

// natija : 10


// 2-misol

// const m = 6;
// const g = 9.8;

// const P = m * g;
// const t = P.toFixed(2);
// console.log(t);

// natija : 58.8

// 3-misol

// const m = 8;
// const a = 2;  

// const f = m * a;
// const y = f.toFixed(2);
// console.log(y); 

// natija : 16

// 4-misol

// const U = 8; 
// const R = 7; 

// const i = U / R;
// const t = i.toFixed(2); 
// console.log(t);

// natija : 1.14

// 5-misol

// const R1 = 1;
// const R2 = 7;
// const R3 = 3;

// const r = 1 / (1 / R1 + 1 / R2 + 1 / R3);
// const y = r.toFixed(2);
// console.log(y);

// natija : 0.68

// -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

// Malumot turlari
// Oddiy malumot turlari

// 1. Number
// 2. String
                // 1   /  0
//            rost / yolg'on 
// 3. Boolean true / false
// 4. Null
// 5. Underfined

// const num = 7
// console.log( typeof num);

// const str = 'Ra\'no'
// console.log( str);

// const a = 5
// const b = 7
// const c = a < b
// console.log(c);

// let d
// console.log(d);

// Object -> Ko'mpleks malumot turlari
// Object
// Array
// Function
// Error

// const person = {
//     firstname: 'Asad', 
//     age: 32, 
//     email: 'asad@gmail.com', 
//     hobbies: { 
//         game: 'fudbol', 
//         merrid: true 
//         }
//     }
// console.log(person.hobbies.merrid);

// Array - Massiv
//              0,      1,       2,       3
// const color = ['red', 'green', 'blue', 'black']
// console.log(color);

// // Element qo'shish va o'chirish
// color.push(true)    // oxiriga qo'shadi
// console.log(color);

// color.unshift(9)    // boshiga qo'shadi
// console.log(color);

// color.pop()     // oxiridan o'chiradi
// console.log(color);

// color.shift()   // boshidan o'chiradi
// console.log(color);

// color.slice(1,2)
// console.log(color);

// let a = 9
// let b = 'Hello'

// let c = a + b
// console.log(c);

// const color = ['red', 'green', 'blue', 'black']
// const num = [1, 4, 6, 9]

// const a = num.concat(color)
// console.log(a);

// const matrix = [
//     [1, 3, 4],
//     [2, 5, 1],
//     [8, 6, 9]
// ]
// console.log(matrix[0][2]);

// ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
 
// Foydalanuvchi bilan ishlash

// alert("Salom Dunyo!"); // Malumot berish oynasi
//  const age = confirm("18 yoshdan katamisiz?");  // true yoki false qaytaradi
//  console.log(age);
 
// const ism = prompt("Ismingiz nima?");  // foydalanuvchidan malumot olish
// console.log(ism);

// const age = prompt("Yoshingiz nechida?");
// console.log(age);
// console.log(typeof age);

// Interpolatsiya 

// const ism = "Mirjakhon";
// const yosh = 18;

// console.log(`My name is ${ism} and I am ${yosh} years old.`);

// const i = prompt("yoshingizni kiriting:");
// const k = prompt('ismingizni kiriting:');

// console.log(`Salom! Mening yoshim ${i} yoshdaman. Mening ismim ${k}.`);

// const a = +prompt("Narxi qancha?");
// const b = +prompt("Narxi qancha?");
// const d = +prompt("Narxi qancha?");


// console.log(`Siz ${a} '+' ${b} '+' ${d} bo'ldi.`);


// console.log(`x + y`);       // qo'shish
// console.log(`x - y`);      // ayirish
// console.log(`x * y`);     // ko'paytirish
// console.log(`x / y`);    // bo'lish
// console.log(`x % y`);   // qoldiqni topish
// console.log(`x ** y`); // darajaga ko'tarish
// console.log(`x < y`);

// Increment (o'stirish) va Decrement (kamaytirish)

// Postfix
// x++ // 1ga oshiradi
// x-- // 1ga kamaytiradi
// console.log(x);
// console.log(y);

// Prefix
// ++x // 1ga oshiradi
// --x // 1ga kamaytiradi
// console.log(x);
// console.log(y);

// && va operatori * 
// || yoki operatori +

// const isMerrid = true;
// const hasChildren = false;

// console.log(isMerrid && hasChildren); // false
// console.log(isMerrid || hasChildren); // true

// -------------------------------------------------------------------------------------------------------------------------------------------------

// Shartli operatorlar

// if - agarda
// else - aks holda
// elif - yokida

// if (shart) {
//      qiymati
// }

// svetofor misol

// svetofor = "red" stop
// svetofor = "yellow" ready
// svetofor = "green" go

// const trafficLight = "green";

// if (trafficLight === "red") {
//     console.log("Stop");
// } else if (trafficLight === "yellow") {
//     console.log("Ready");
// } else if (trafficLight === "green") {
//     console.log("Go");
// }

// const age = +prompt('how old are you?', '');

// if (age <= 18) {
//     console.log('You are young');
// } else {
//     console.log('You are old');
// }

// Agar 12 dan kichik bo'lsa tekin 13 yoshdan katta bo'lsa 10$ 19 yoshdan katta bo'lsa 20$ 66 yoshdan katta bo'lsa tekin

const age = +prompt('Yoshingiz nechida?', '');
if (age < 12) {
    console.log('Sizga kirish tekin');
} else {
    if (age >= 13 && age <= 18) {
        console.log('Sizdan 10$ olamiz');
    } else if (age >= 19 && age <= 66) {
        console.log('Sizdan 20$ olamiz');
    } else {
        console.log('Sizga kirish tekin');
    }
}