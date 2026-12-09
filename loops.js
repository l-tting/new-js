//using a loop output numbers from 1 to 10

for(let i = 1; i <= 10; i++){
     console.log(i)
}
// i -> represents a single value in the range 1 to 10 


// use a js for loop to output numbers from 180 to 110 

for(let i = 180; i >= 110 ; i--){
    console.log(i)
}


// use a js for loop to output odd numbers from 25 to 50 

for(let i = 25; i <= 50;i++){
     if(i%2 != 0){
        console.log(i)
     }
}

//looping through arrays
let fruits = ['mango','apple','banana','peach']
console.log(fruits[0])
console.log(fruits[1])
console.log(fruits[2])
console.log(fruits[3])


for(let i = 0; i <= 3; i++){
    console.log(fruits[i])
} 


//using the array below append even numbers in a new array called even
let numbers = [102,33,21,20,2,4,77,30,22] 
// 1. loop through the array - i represents index 
// 2. if statement to check whether number is even
// 3. how do i add elements to an array -> at the start(unshift()) -> at the end(push())

let even = []

for(let i = 0 ; i < numbers.length ; i++){
    if( numbers[i] %2 === 0){
         even.push(numbers[i])
    }
}


console.log(even) //6) [102, 20, 2, 4, 30, 22]

// length = 8
// last index = 7 => last index = length - 1



for(let i = 1; i <= 5; i++){
     console.log(i)
}

1
2
3
4
5

for(let i = 1; i <= 5; i++){
     for(let j = 2; j <= 4; j++){
         for(let k = 3; k <=5 ; k++){
              console.log(i,j,k)
         }
     }
}

1,2,3
1,2,4
1,2,5
1,3,3
1,3,4
1,3,5



