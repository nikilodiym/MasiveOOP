/*let arr = [1, 2, 3, 4, 5];
arr.slice(1, 3); // [2, 3]

let arr2 = [1, 2, 3, 4, 5];
arr2.slice(3, 4); // ['2', '3']

let str = "banana, apple, orange";
let fruits = str.replace(",", " ")

let str2 = "banana, apple, orange";
fruits2.sort(); // ['apple', 'banana', 'orange']
let str3 = [20, 5, 10, 1];
numb.sort(); // [1, 5, 10, 20]
console.log(str3);



let students = [
    { name: "Alice", age: 22 },
    { name: "Bob", age: 20 },
    { name: "Charlie", age: 23 }
]

students.sort((a, b) => a.age - b.age);
console.log(students);




const numbers = [1, 2, 3];
const doubled = numbers.map(num => num * num);
console.log(doubled); // [1, 4, 9]



const matrix = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
]
console.log(matrix[1][0]); // 5 */




/*let numbers = [8, 15, 20, 1, 9];
let sum = 0;
for (let i = 0; i < numbers.length; i++) {
    sum += numbers[i];
}
console.log("SUM:", sum);


//_________________________

function getEvenNumbers(array) {
    return array.filter(num => num % 2 === 0);
}

const numbers2 = [8, 15, 20, 1, 9];
const evenNumbers = getEvenNumbers(numbers2);
console.log("Even Numbers:", evenNumbers); 


//_________________________

function getExpensiveProducts(products) {
    return products
        .filter(product => product.price > 100)
        .map(product => product.name);
}

const products = [
    {name : "Laptop", price: 1200},
    {name : "Mouse", price: 25},
    {name : "Keyboard", price: 75},
    {name : "Monitor", price: 300}
];

const expensiveProducts = getExpensiveProducts(products);
console.log("Expensive Products:", expensiveProducts); */


//_________________________

/*const text = 'hello js';
console.log("Length:", text.length);
console.log("Uppercase:", text.toUpperCase());
console.log("Without spaces:", text.replace(/\s+/g, ''));
console.log("Includes 'js':", text.includes('js'));

//_________________________
const words = "jAVAsript";
console.log(words.slice(10, 4));
console.log(words.substring(10, 4)); 


//_________________________
const text2 = "Hello World";
console.log(text.indexOf('JS')); */



/*const fruitsString = "Яблуко, банан, слива";
const fruitsArray = fruitsString.split(", ");
console.log(fruitsArray);
 

const wordsArray = ["я", "вчу", "JS"];
const wordsString = wordsArray.join(" ");
console.log(wordsString); 


const text = "ECMAScript";
const startsWithECMA = text.startsWith("ECMA");
console.log("Starts with 'ECMA':", startsWithECMA); 
const endsWithScript = text.endsWith("Script");
console.log("Ends with 'Script':", endsWithScript);


const text2 = " ";
const isEmptyAfterTrim = text2.trim() === "";
console.log("Is empty after trim:", isEmptyAfterTrim); */


const date = new Date(2012, 1, 20, 3, 12); 
console.log(date); 