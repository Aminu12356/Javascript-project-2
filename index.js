
//this is String Manipulation Functions

//this function is to Reverse a String
function reverseString(str) {
    return str.split('').reverse().join('');
}

console.log(reverseString("hello"));

//this function is to Counts the number of Characters in string
function countCharacters(str) {
    return str.length;
}

console.log(countCharacters("my name is Aminu Audu"));

//this function is to Capitalize Words
function firstLetterUpperCase(name) {
  const username = name.charAt(0).toUpperCase();
  const othername = name.slice(1);
  return username + othername;
}

console.log(firstLetterUpperCase("Aminu"));


// ====================================
// Array Functions
// ========================================================

//this function is to Find the Maximum
function findMax(arr) {
    return Math.max(...arr);
}

console.log(findMax([10, 5, 20, 8])); // 20

// Find Minimum
function findMin(arr) {
    return Math.min(...arr);
}

console.log(findMin([10, 5, 20, 8])); // 5

// Sum of Array
function sumArray(arr) {
    return arr.reduce((sum, num) => sum + num, 0);
}

console.log(sumArray([1, 2, 3, 4, 5])); // 15

// Filter Array (Example: keep even numbers)
function filterArray(arr) {
    return arr.filter(num => num % 2 === 0);
}

console.log(filterArray([1, 2, 3, 4, 5, 6])); // [2, 4, 6]


// =====================
// Mathematical Functions
// =====================

// Factorial
function factorial(n) {
    if (n === 0 || n === 1) {
        return 1;
    }

    let result = 1;

    for (let i = 2; i <= n; i++) {
        result *= i;
    }

    return result;
}

console.log(factorial(5)); // 120

// Prime Number Check
function isPrime(num) {
    if (num <= 1) {
        return false;
    }

    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) {
            return false;
        }
    }

    return true;
}

console.log(isPrime(7)); // true
console.log(isPrime(10)); // false

// Fibonacci Sequence
function fibonacci(n) {
    let sequence = [0, 1];

    for (let i = 2; i < n; i++) {
        sequence.push(sequence[i - 1] + sequence[i - 2]);
    }

    return sequence.slice(0, n);
}

console.log(fibonacci(10));
// [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]