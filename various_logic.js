function multiply(a, b, c) {
  return a * b * c;
}

const convertToSeconds = function (minutes) {
  return minutes * 60;
};

function fahrenheitToCelsius(fahrenheit) {
  return (fahrenheit - 32) * (5 / 9);
}

function reverseString(str) {
  return str.split("").reverse().join("");
}

function countVowels(str) {
  const matches = str.match(/[aeiou]/gi);
  return matches ? matches.length : 0;
}

function isPrime(num) {
  if (num < 2) return false;
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false;
  }
  return true;
}

console.log("Multiply");
console.log(multiply(5, 10, 7));

console.log("\nConverted to Seconds");
console.log(convertToSeconds(5));

console.log("\nFahrenheit to Celsius");
console.log(fahrenheitToCelsius(68));

console.log("\nReverse String");
console.log(reverseString("Maiesha"));

console.log("\nCount Vowels");
console.log(countVowels("Moohan"));

console.log("\nIs Prime");
console.log(isPrime(2));
console.log(isPrime(4));
console.log(isPrime(17));
console.log(isPrime(25));
console.log(isPrime(29));
console.log(isPrime(1));
