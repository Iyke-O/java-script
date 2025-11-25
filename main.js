
// Count Characters: Create a function that counts the number of characters in a string.//

function countCharacters(str) {
    return str.length;
}
console.log(countCharacters("David is a good instructor")); 


// Reverse a String: Write a function that reverses a given string.//

function reverseString(str) {
    return str.split("").reverse().join("");
}
let text = "David is a good instructor";
let reversed = reverseString(text);
console.log(reversed)


// Capitalize Words: Implement a function that capitalizes the first letter of each word in a sentence.//
function capitalizeWords(sentence) {
    return sentence
        .split(" ")
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
}
let sentence = "David is a good instructor";
let capSentence = capitalizeWords(sentence);
console.log(capSentence);


// Find Maximum and Minimum: Write functions to find the maximum and minimum values in an array of numbers.//

function findMax(arr) {
    return Math.max(...arr);
}

function findMin(arr) {
    return Math.min(...arr);
}

let numbers = [3, 5, 1, 8, -2, 7];
console.log("Maximum:", findMax(numbers)); 
console.log("Minimum:", findMin(numbers));

// Sum of Array: Create a function that calculates the sum of all elements in an array.//   

function sumOfArray(arr) {
    return arr.reduce((sum, num) => sum + num, 0);
}
let nums = [3, 5, 69, 8, 27, 1];
console.log("Sum of Array:", sumOfArray(nums));

// Filter Array: Implement a function that filters out elements from an array based on a given condition.//

function filterArray(arr, condition) {
    return arr.filter(condition);
}

let mixedNumbers = [3, 5, 12, 8, 27, 1, 14];
let evenNumbers = filterArray(mixedNumbers, num => num % 2 === 0);
console.log("Even Numbers:", evenNumbers);

// Prime Number Check: Create a function to check if a number is prime or not.//

function isPrime(num) {
    if (num <= 1) return false;
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) return false;
    }
    return true;
}

let numberToCheck = 29;
console.log(`${numberToCheck} is prime:`, isPrime(numberToCheck));  

// Factorial: Write a function to calculate the factorial of a given number.//

function factorial(n) {
    if (n === 0 || n === 1) return 1;
    return n * factorial(n - 1);
}

let factNumber = 7;
console.log(`Factorial of ${factNumber}:`, factorial(factNumber));

// Fibonacci Sequence: Write a function that generates the Fibonacci sequence up to a specified number of terms.//

function fibonacciSequence(terms) {
    let sequence = [];
    for (let i = 0; i < terms; i++) {
        if (i === 0) {
            sequence.push(0);
        } else if (i === 1) {
            sequence.push(1);
        } else {
            sequence.push(sequence[i - 1] + sequence[i - 2]);
        }
    }
    return sequence;
}

let fibTerms = 10;
console.log("Fibonacci Sequence:", fibonacciSequence(fibTerms));
