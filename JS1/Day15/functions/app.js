function sayHello()
{
    console.log("Hello world")
}

function countToN()
{
    for(let i= 1; i <= 100; i++)
    {
        console.log(i)
    }
}



// function sum(n1, n2)
// {
//     console.log(n1 + n2)
// }


// function greet(name)
// {
//     console.log("Hello my name is", name)
// }

// function demo(x)
// {
//     console.log(x)
// }


// demo()
// sum(45)

// sum(1,7)
// sum(90,7)
// greet("Avi")
// greet("AApka naam")



// function abc()
// {

    // return "hello"
    // return 7890
    // return false
    // return true
// }


// function sum(a, b)
// {
//     return
//     return true
//     return a + b
// }




// function greet()
// {
//     console.log("Helloo")
//     return 39
// }


// console.log(greet())


// var val = greet()
// console.log(val)


// ========== FUNCTIONS MCQs: return, parameters, arguments ==========

// Q1. What are the variables listed in a function's definition called?
// A) Arguments
// B) Parameters
// C) Return values
// D) Function calls


// Q2. What are the actual values passed when calling a function called?
// A) Parameters
// B) Keywords
// C) Arguments
// D) Return values


// Q3. In this code, what are a and 5?
// function square(a)
// {
//     return a * a
// }
// square(5)

// A) a is the parameter, 5 is the argument
// B) a is the argument, 5 is the parameter
// C) Both are parameters
// D) Both are arguments


// Q4. What does a function return if it has no return statement?
// A) null
// B) 0
// C) An empty string
// D) undefined


// Q5. What is the output?
// function add(a, b)
// {
//     return a + b
// }
// console.log(add(2))

// A) 2
// B) NaN
// C) undefined
// D) Error


// Q6. What is the output?
// function add(a, b)
// {
//     return a + b
// }
// console.log(add(2, 3, 10))

// A) 15
// B) Error
// C) 5
// D) NaN


// Q7. What is the output?
// function greet()
// {
//     console.log("Hello")
//     return 39
// }
// let x = greet()
// console.log(x)

// A) Hello then 39
// B) 39 only
// C) Hello only
// D) Hello then undefined


// Q8. What is the output?
// function test()
// {
//     return 10
//     console.log("Hi")
// }
// console.log(test())

// A) Hi then 10
// B) 10 then Hi
// C) Hi
// D) 10


// Q9. What is the output?
// function show(name)
// {
//     console.log(name)
// }
// show()


// A) null
// B) undefined
// C) name
// D) Error


// Q10. What is the output?
// function sub(a, b)
// {
//     return a - b
// }
// console.log(sub(3, 8))

// A) 5
// B) 11
// C) -5
// D) NaN


// Q11. What is the output?
// function demo()
// {
//     return
// }
// console.log(demo())

// A) undefined
// B) null
// C) Error
// D) Nothing is printed


// Q12. What is the output?
// function num()
// {
//     return 1
//     return 2
// }
// console.log(num())

// A) 2
// B) 1 2
// C) Error
// D) 1


// Q13. What is the output?
// function multiply(a, b)
// {
//     a * b
// }
// console.log(multiply(4, 5))

// A) 20
// B) undefined
// C) NaN
// D) 0


// Q14. What is the output?
// function add(a, b)
// {
//     return a + b
// }
// console.log(add("5", 2))

// A) 7
// B) NaN
// C) 52
// D) Error


// Q15. What is the output?
// function double(n)
// {
//     return n * 2
// }
// console.log(double(double(3)))

// A) 12
// B) 6
// C) 9
// D) undefined


// Q16. What is the output?
// function change(x)
// {
//     x = 50
// }
// let num = 10
// change(num)
// console.log(num)

// A) 50
// B) undefined
// C) Error
// D) 10


// Q17. What is the output?
// function sum(a, b)
// {
//     return a + b
// }
// let result = sum(2, 3) + sum(4, 1)
// console.log(result)

// A) 5
// B) 10
// C) 55
// D) undefined


// Q18. What is the output?
// function check(age)
// {
//     if(age >= 18)
//     {
//         return "Adult"
//     }
//     return "Minor"
// }
// console.log(check(18))

// A) Minor
// B) undefined
// C) Adult
// D) Adult then Minor


// Q19. What is the output?
// function print(a)
// {
//     console.log(a)
// }
// console.log(print(7))

// A) 7 then undefined
// B) 7 only
// C) undefined then 7
// D) 7 then 7


// Q20. What is the output?
// function get()
// {
//     return
//     100
// }
// console.log(get())

// A) 100
// B) Error
// C) null
// D) undefined



// console.log(console.log()) // undefined
// console.log(console.log(console.log())) // undefined * 2
// console.log(console.log(console.log(console.log()))) // undefined * 3
// console.log(console.log(console.log(console.log(true)))) // true + undefined * 3

// ========== FUNCTIONS CODING QUESTIONS: return, parameters, arguments ==========
// Note: return the answer from the function, do not console.log inside it (except Q1 and Q2)

// Q1. Write a function introduce(name, age) that prints a message using both parameters.
// introduce("Avi", 20)  ->  prints: My name is Avi and I am 20 years old


// Q2. Write a function printTable(n) that prints the table of n from 1 to 10.
// printTable(5)  ->  prints: 5 10 15 ... 50 (one per line)


// Q3. Write a function square(n) that returns the square of n.
// square(6)  ->  36


// Q4. Write a function areaOfRectangle(length, width) that returns the area.
// areaOfRectangle(5, 4)  ->  20


// Q5. Write a function toFahrenheit(celsius) that returns the temperature in Fahrenheit.
// Formula: (celsius * 9 / 5) + 32
// toFahrenheit(100)  ->  212


// Q6. Write a function isEven(n) that returns true if n is even, otherwise false.
// isEven(8)  ->  true
// isEven(7)  ->  false


// Q7. Write a function max(a, b) that returns the bigger number.
// If both are equal, return either one.
// max(12, 45)  ->  45


// Q8. Write a function maxOfThree(a, b, c) that returns the biggest of three numbers.
// maxOfThree(10, 50, 30)  ->  50


// Q9. Write a function getGrade(marks) that returns a grade.
// 90 or above -> "A", 75 to 89 -> "B", 50 to 74 -> "C", below 50 -> "Fail"
// getGrade(82)  ->  "B"
// getGrade(35)  ->  "Fail"


// Q10. Write a function calculator(a, b, operator) that returns the result for + - * /
// For any other operator, return "Invalid operator"
// calculator(10, 5, "*")  ->  50
// calculator(10, 5, "%")  ->  "Invalid operator"


// Q11. Write a function sumToN(n) that returns the sum of numbers from 1 to n.
// sumToN(5)  ->  15


// Q12. Write a function factorial(n) that returns the factorial of n.
// factorial(5)  ->  120


// Q13. Write a function countDigits(n) that returns how many digits a positive number has.
// countDigits(7890)  ->  4


// Q14. Write a function isPrime(n) that returns true if n is prime, otherwise false.
// isPrime(7)  ->  true
// isPrime(9)  ->  false
// isPrime(1)  ->  false

