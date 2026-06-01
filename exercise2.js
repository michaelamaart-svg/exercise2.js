function sum(n) {
    // Check if n is a number
    if (typeof n !== "number" || n !== parseInt(n)) {
        return "The value passed is not a number";
    }

    let total = 0;

    for (let i = 0; i <= n; i++) {
        total += i;
    }

    return total;
}

console.log(sum(7));    
console.log(sum(15.5));  
console.log(sum(-3)); 

function factorial(n) {
    if (typeof n !== "number" || n !== parseInt(n) || n < 0) {
        return "The value passed is not a non-negative integer";
    }

    let result = 1;

    for (let i = 1; i <= n; i++) {
        result *= i;
    }
    return result;

}  

console.log(factorial(5));
console.log(factorial(0));
console.log(factorial(-2));

function funkyMath(a, b, c, d) {

    if (arguments.length === 2) {
        return a - b;
    }

    if (arguments.length === 3) {
        return a + b + c;
    }

    if (arguments.length === 4) {
        return (a + b) / (c + d);
    }

    return "Invalid number of arguments";
}

console.log(funkyMath(15, 10));      
console.log(funkyMath(8, 5, 1));    
console.log(funkyMath(10, 5, 3, 4)); 

const numbers = [1, 2, 33, 45, 6, 44];

let len = numbers.length;
let i = 0;

let evenNumbers = [];
let oddNumbers = [];

for (; i < len; ) {
  if (numbers[i] % 2 === 0) {
    evenNumbers.push(numbers[i]);
  } else {
    oddNumbers.push(numbers[i]);
  }

  i++;
}

console.log("Even:", evenNumbers);
console.log("Odd:", oddNumbers);

const me = {
    firstName: "Justine",
    lastName: "Davidson",
    age: 25,
    favouriteColour: "Pink",
    dreamCar: "Ferrari"
};

console.log(me);

me.favouriteFood = "Pizza";

console.log(me);

delete me.age;

console.log(me);



