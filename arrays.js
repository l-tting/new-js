let arr = [1,2,3,"four","five",false]

console.log(arr[3]) //four 
console.log(arr.at(0)) //1
console.log(arr.at(-1)) //false

console.log(arr) //(6) [1, 2, 3, 'four', 'five', false]

console.log(arr.length) //6

console.log(arr.slice(3,5)) //(2) ['four', 'five']

console.log(arr.includes("six")) //false
console.log(arr.includes(1)) //true 

console.log(arr.reverse()) //(6) [false, 'five', 'four', 3, 2, 1]


arr.push(7,8)
console.log(arr) //(8) [false, 'five', 'four', 3, 2, 1, 7, 8]

arr.unshift("Mango","Apple")
console.log(arr) //10) ['Mango', 'Apple', false, 'five', 'four', 3, 2, 1, 7, 8]


arr.pop()
console.log(arr) //(9) ['Mango', 'Apple', false, 'five', 'four', 3, 2, 1, 7]

arr.shift()
console.log(arr) // (8) ['Apple', false, 'five', 'four', 3, 2, 1, 7]

//remove items without replacement
arr.splice(1,2)
console.log(arr) //6) ['Apple', 'four', 3, 2, 1, 7] 

//remove items with replacement
arr.splice(4,2,"100","200")
console.log(arr)//(6) ['Apple', 'four', 3, 2, '100', '200']

//adding items without removal
arr.splice(2,0,true,false)
console.log(arr) //(8) ['Apple', 'four', true, false, 3, 2, '100', '200']

let nested = [1,2,[3,4,5],6]
console.log(nested[2][1]) //4
