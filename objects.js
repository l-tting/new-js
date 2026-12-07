let person = {
    name : "Alice Kamau",
    address : "123 Fifth St",
   'is student' : false,
    'age' : 26
}

console.log(person.name) //Alice Kamau
console.log(person["is student"])
console.log(person['age'])

//changing values in objects
person.name = "Jane"
console.log(person) //{name: 'Jane', address: '123 Fifth St', is student: false, age: 26}

//adding new properties to objects
person.job_title = "QA Engineer"
console.log(person) //{name: 'Jane', address: '123 Fifth St', is student: false, age: 26, job_title: 'QA Engineer'}

console.log(Object.keys(person)) //(5) ['name', 'address', 'is student', 'age', 'job_title']
console.log(Object.values(person))//(5) ['Jane', '123 Fifth St', false, 26, 'QA Engineer']
console.log(Object.entries(person))//(5) [Array(2), Array(2), Array(2), Array(2), Array(2)]



