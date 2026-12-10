













let x = 5;
let y = 10;
console.log(x + y)

let num = 12

function test_scope(){
    console.log(num)
}

test_scope() //12



function sum_numbers() {
  let x = 5;
  let y = 10;
  console.log(x + y);
}

sum_numbers()

let a = 1
let b = 2
console.log(a + b)

let c = 2
let d = 4
console.log(c + d)

function sum_values(x, y) {
    return x + y
   
}

let sum1 =sum_values(1, 2);
let sum2 =sum_values(2, 3);
console.log(sum1)
console.log(sum2)


///write a function that checks whether any number is even or odd



function checkEven(number) {
    let result
  if (number % 2 == 0) {
    result = "Even"
  } else {
    result = "Odd"
  }
  return result
}


let even1 = checkEven(10)
let even2 = checkEven(12)
console.log(even1)
console.log(even2)

// Write a program that prompts the user to enter the base and height of a triangle and returns its area. 

let base = Number(prompt("Enter base"))
let height = Number(prompt("Enter height"))

function calculateArea(base, height){
    return 0.5 * base * height
}

let area1 = calculateArea(base, height)
console.log(area1)