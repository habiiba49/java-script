//1
let x = "123";
let y = Number(x);
console.log(x + 7);

//2 
function checkValue(value) {
if (!value) {
return "Invalid";
}
return value;
}
console.log(checkValue(0)); 

//3 
for (let i = 1; i <= 10; i++) {
if (i % 2 === 0) {
continue;
}
console.log(i);
}

//4 
let numbers = [1, 2, 3, 4, 5];
let evenNumbers = numbers.filter(num => num % 2 === 0);
console.log(evenNumbers); 

//5 اراجعها تاني
let arr1 = [1, 2, 3];
let arr2 = [4, 5, 6];
let merged = [...arr1, ...arr2];
console.log(merged); 

//6 
function getDay(day) {
    switch (day) {
        case 1:
            return "Sunday";
        case 2:
            return "Monday";
        case 3:
            return "Tuesday";
        case 4:
            return "Wednesday";
        case 5:
            return "Thursday";
        case 6:
            return "Friday";
        case 7:
            return "Saturday";
        default:
            return "Invalid day";
    }
}
    console.log(getDay(2));

//7 
let words = ["a", "ab", "abc"];
let lengths = words.map(word => word.length);
console.log(lengths);

//8 
function checkNumber(num) {
if (num % 3 === 0 && num % 5 === 0) {
console.log ("Divisible by both")
}
else
console.log ("Not divisible by both");
}
console.log(checkNumber(15));
 

//9 
let num = 5  ; 
const square = num * num;
console.log(square);

// 10 
const person = {
name: "John",
age: 25
};
function getInfo(person) {
    console.log(person.name + "is "+ person.age + "years old ")
}
getInfo(person); 

//11
function sum(a, b) {
    return a + b;
}
console.log(sum(5, 3)); 


//12 
function getSuccess() {
    return new Promise(function(resolve) {
        setTimeout(function() {
            resolve("Success");
        }, 3000);
    });
}

//13 
function findLargest(numbers) {
    return Math.max(...numbers);
}
console.log(findLargest([1, 3, 7, 2, 4]));

//14 
function getKeys(obj) {
    return Object.keys(obj);
}
console.log(getKeys({ name: "John", age: 30 }));

//15 
function splitWords(str) {
    return str.trim().split(/\s+/);
}
console.log(splitWords("The quick brown fox"));






//part 2 


 

