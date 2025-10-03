//Sum of Array Elements
let array =[2, 5, 8, 10];
let sum = 0;

for (let i = 0; i < array.length; i++) {
    sum += array[i];
}

console.log("Array:", array);
console.log("The sum of array:",sum );
 
//Count Odd and Even Numbers in an Array 
let arr = [1,2,3,4,5,6];
let evenCount = 0;
let oddCount = 0;

for (let i = 0; i < arr.length; i++) {
  if (arr[i] % 2 === 0) {
    evenCount++;
  } else {
    oddCount++;
  }
}
console.log("Array: " , arr);
console.log("Total Even numbers: " + evenCount);
console.log("Total Odd numbers: " + oddCount);

//Capitalize First Letter of Each Word
let string = "welcome to the land of javascript";
let words = string.split(" ");

for (let i = 0; i < words.length; i++) {
  words[i] = words[i].charAt(0).toUpperCase() + words[i].slice(1).toLowerCase();
}

let result = words.join(" ");

console.log("Original String: " + string);
console.log("Capitalized String: " + result);