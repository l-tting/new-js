let number =  Number(prompt("Enter a random number"))

//writing a program that checks whether a number is even or odd
if (number %2 == 0){
    console.log("Even value")
}else{
    console.log("Odd value")
}

//write a program that takes 3 user inputs of 3 numbers , compares them and returns the largest of them

let num1 = Number(prompt(" Enter num1 "))
let num2 = Number(prompt(" Enter num2 "))
let num3 = Number(prompt(" Enter num3 "))


if (num1 > num2 && num1 > num3 ){
    console.log(`${num1} is the largest`)
}else if( num2 > num1 && num2 > num3){
    console.log(`${num2} is the largest`)
}else{
    console.log(`${num3} is the largest`)
}


