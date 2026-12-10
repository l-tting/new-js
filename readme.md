*INTRODUCTION TO JS*
--> JAVASCRIPT is a high level programming language used to create dynamic applications -> runs in the 
browser

HTML -> skeleton structure of a web page
CSS -> styling
JS -> user interactivity

*JS has 2 core functions*
1. User interactivity 
---> Allowing  users to interact with web applications
--> e.g. scroll,hover , copy, paste,cut,zoom ,typing, clicking, submitting forms
2. Reactivity 
---> Automatic loading of data without requiring a manual refresh 

*where do we write JS?*
1. Internal JS 
   Could be in the head section or body section (right above the closing body tag)
2. External JS
   -> a separate JS and HTML file linked through a script with an src attribute 


*Variables* 
-> A named container used to hold / store values

*Variable naming rules* 
1. A variable can only contain letters ,numbers ,underscores and dollar signs
2. A variable can only start with letters, underscores or $
3. Variable names cannot be reserved key words
4. Uppercase and lowercase mean different variables

*How to declare a variable in JS*
1. Using let keyword
  -> Used when a value assigned to a variable can be reassigned
2. Using const keyword
  -> used to declare variables whose values are constants
3. Using var keyword
  -> works just like let but is outdated : used in older versions of browsers 
  -> was replaced by let -> it is depracated


*Data Types in JS*
-> We have 3 primitive data types in JS:
1. string
  -> A sequence of alphanumeric char(s) enclosed in single / double quotes 
    "James" , 'John'
2. number
  -> represents both whole numbers(int) and floating point numbers(float)
3. Boolean
  -> represents Truth values : true and false 


*How to output in JS*
   -> use *console.log()* -> equivalent of print() in Python
   -> outputs in the console window of your browser
*How to check for data types in JS*
   -> use typeof() -> equivalent of type() in Python


*String Operations*
1. Accessing char(s) in a string -> use indexing (IN JS we dont have -ve based indexing)
2. Determining length / no of char(s) in a string   - length
3. Concatenation of strings  -> joining two or more strings together 
    -> use "+" or use concat() method
4. slice -> extracting a portion of a string -> uses indexing
    slice(start,end) -> ending point isnt included
5.Template Literals -> a way to embed variables in strings -> equivalent of f-string in Python -> uses backticks
6. Uppercase and Lowercase -> toUpperCase() & toLowerCase()
7. Split -> splits string chars using a specified separator into substrings and places the substrings in an array 
8. trim() -> used to remove whitespaces from a string -> equivalent of strip() in Python
     -> trimStart() or trimLeft()
     -> trimEnd() or trimRight()



*JS Operators*
1. Arithmetic Operators -> used for numeric operations
     +, -, / , * , 
     ** -> exponent / power --> 2 ** 4 -> 2 ^4 = 16
      %
     ++ : increment operator :increase by 1
      -- : decrement operator :decrease by 1

2. Logical Operators  -> used for logical operations -> popular with conditional statements
   -> logical and ( && ) : only true if all are true
   -> logical or ( || ) : true if at least one is true
   -> logical not ( ! ) : negates a boolean value

3. Assignment Operators -> used to assign values to a variable 
    = : default assignment operator 
    += : add then assign 
    -= , /=, **=, %=

4. Comparison Operators -> used to compare two or more values 
    == : loose equality : checks for value only and ignores type -> allows for type coercion
    === : strict equality : checks for both value and type : doesnt allow for type coercion 
    =! : loose inequality
    ==! : strict inequality

true -> false

*type conversion*
-> explicit conversion of data from one type to another -> done by the programmer
*type coercion*
-> implicit / automatic conversion of data from type to another -> done by the language 

+ --> can be used for both adding numbers or concatting strings (overloading)




TASK

 1.includes() 2.replace() 3.startsWith() 4.endsWith() 5.indexOf()
 6.Task on slide 56


 *CONDITIONAL STATEMENTS*
-> Allow us to build programs that make decisions based on input and predefined factors
-> The decision maker of programming
-> Types : 
  1. If statement
  2. Ternary Operator

  *syntax of if statements*

if(condition){
  //what happens if condition is met
}else{
   // what happens if condition is not met
}


*multiple conditions*
if (condition 1){
   //what happens if condition 1 is met
}else if (condition 2){
   // what happens if condition 2 is met
}else{
   // what happens if all conditions are not met
}
*JS defines blocks using {}*

*user input*
-> JS enables / allows user input using a function called prompt() 
-> equivalent of input() in Python
-> Data from user input is always a string 


*digit string* -> a string made up of numeric values only 
*nested if* -> an if within an if

-> nested if && typeof

if -> type ---> nested if (for value-which one is large )


*TASK*
 -> All questions on slide 69. 



 *DATA STRUCTURES IN JS* 
 --> Inbuilt structures / collections that allow us to hold / store more than one data or value 
 --> We have 2 collections in JS:
 1. Arrays
 2. Objects

*Arrays* 
-> Ordered data collection used to store more than one value 
-> It is the equivalent of a Python list except for one difference 
*Properties of arrays*
1. They can hold more than one value of any data type
2. They are ordered - items can be accessed via indexing 
3. They are mutable -> can be changed
4. JS arrays dont support -ve based indexing by default unless when using at() method

*Array methods*
1. Create an array -> []
2. Accessing items in an array 
     -> default indexing 
     -> at() : can be used for both zero based and -ve based indexing
3. Length : no of items in an array
4. Slice : extracting a subarray from an array
      -> slice(start,end) 
5. includes() -> checks whether an item exists in an array or not - returns a boolean
6. reverse() -> changes the order of an array 
7. adding items in an array
    -> push() : add items at the end
    -> unshift() : add items at the start
8.removing array items
    -> pop() : removes the last element
    -> shift() : remove the first element 

9. splice()-> to add , remove or replace elements in an array depeding on arguments passed
    -> splice(start,delete_count, items to add)


*OBJECTS*
-> Are collections that store data in key-value pairs
-> Are the equivalent of Python dictionaries

*Properties of Objects*
1. They store data in key-value pairs
2. The key is used to access the value
3. The key is considered to be a string
4. The value can be of any data type
5. They are mutable
6. Keys must be unique

property = key + value

*Object Operations*
1. accessing values in objects : we have 2 ways
    -> dot notation : used when the key follows identifier naming rules
    -> bracket notation : used regardless of whether the key follows identifier naming rules or not 
2. Object.keys() -> returns all object keys in an array
3. Object.values() -> returns all object values in an array
4. Object.entries() -> returns all object key-value pairs in an array of arrays




   *TASK*
-> Find out how the methods below work:
1. join() -> join array elements using a specificed element / char / symbol
2. sort()
3. Task on slide 72 and 73


*LOOPS IN JS*
-> A loop is a block of code that executes repeatedly as long as a specified condition is met 
-> Meant to reduce redundancy in code

*types of loops*
1. for loop 
   -> uses for keyword
   -> use it when we know before hand how many times we need to loop
   -> has 3 parts:
      1. initialization  : starting point -> where do i start looping from?
            e.g. output numbers from 100 to 200 --> initialization is 100
      2. condition : condition that must be met for the loop to keep running . It is checked with every iteration 
           -> once the condition is no longer met , the loop breaks
            e.g  all numbers in the output must lie in the range 100 to 200
      3. update -> what happens after each iteration -> either increment or decrement (++ or -- )
          
          

      for(initializaion ; condition ; update){
          //block of code to be executed repeatedly
      }
2. while loop
   -> uses the while keyword
   -> executes as long the condition is met



initialization = 100
condition : 100 >= i <= 200
update = ++

100++
101++
102++

199++
200++


*looping through arrays* 
--> when looping through arrays i will represent index
*nested loops*
*while*


*TASK*
1. On objects and arrays -> slide 78 and 79
2. On Loops -> slide 82




0-50m.        51-100m           >100m
///          //


*Nested Loops*
-> A loop within another loop 
-> For a nested loops : for a single iteration of the outer loop , the inner loop
must iterate /loop to completion

*While*
-> doesnt have 3 part formation like for -> only specifies condition
-> uses the while keyword


**FUNCTIONS** 
**1. What is a function?*
  ---> A reusable block of code meant to perform a specific task

*2. Why use a function?*
    -> Reusability  -> use parameters and arguments
    -> Modularity : breaking a large program into smaller manageable pieces
    -> Better readability
    -> Scalability
    -> Better debugging and maintenance

*3. Syntax of a function in JS*
     -> to create a function in JS , we use the function keyword 

     function function_name(){
         //block of code to be executed -> func body
     }


*4. Parts of a function*
    -> function definition : function keyword + function name + possible parameters
         e.g. function sum_numbers(), function sum_numbers(x,y)
        
    -> function body : the code / task to be executed by the function
        
    -> function call : calling a function by its name for it to execute its task(whatever is found in the
            func body)

*5. How to make functions reusable*
  ->To make a function reusable, we use parameters and arguments
  -> parameters: temporary / placeholder variables that make a function resuable _ passed in the func definition
  -> arguments : the actual values passed in place of parameters -> passed in the func call
  -> N/B: The no and order of parameters must match the no and order of arguments

*6. Scope*. 
  -> Determines where a variable is accessible in a program 
  -> Two types of scope
   1. Global Scope 
      -> Contains global variables and data
      -> Variables in the global scope are accessible anywhere in the program
   2. Local / Block scope
       -> contains local variables and data
       -> Local variables are only accessible in their defined scopes
 
  
*7. return*
   -> a keyword used with functions to return a value and signify the end of a function
   -> once a value is returned , the function terminates at that point 
   -> conventionally used in place of console.log() with functions 


   *TASK*
-> Intermediate tasks on slide 83
-> Do question: 3,4,5,7,10




    