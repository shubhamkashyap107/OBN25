// function sum(a, b)
// {
//     console.log(a + b)
// }



// var myFn = function (a,b)
// {
//     // console.log(a + b)
//     return a + b
// }


// var ans = myFn(3,4)
// console.log(ans)


// console.log(myFn(3,4))


var sayHi = () => {
    console.log("Hello")
}

var sum = (a, b) => {
    // console.log(a + b)
    return a + b
}




var greet1 = (name) => {
    console.log("Welcome", name)
    return 99
}

var greet2 = name => {
    console.log("Welcome", name)
    return 100
}

var greet3 = name => "Welcome " + name


// console.log(greet1("A"))
// console.log(greet2("B"))
// console.log(greet3("C"))





function introduce(name = "User")
{   
    console.log("Hello i am", name)
}




// ==================== PRACTICE: 30 QUESTIONS ON FUNCTIONS ====================


// ---------- A. Basics & Parameters ----------

// Q1.  Write a function that prints "Good Morning" and call it 3 times.

// Q2.  Write a function that takes a name and a city and prints
//      "I am <name> from <city>".

// Q3.  Write a function that takes a number and prints whether it is "Even" or "Odd".

// Q4.  Write a function that takes n and prints all numbers from n down to 1.

// Q5.  Write a function that takes a number and prints its table up to 10.
//      Example: 5 x 1 = 5, 5 x 2 = 10 ...

// Q6.  Write a function that takes start and end, and prints all the even
//      numbers between them (both included).


// ---------- B. Return Values ----------

// Q7.  Write a function that returns the square of a number.

// Q8.  Write a function that takes length and breadth and returns the area
//      of a rectangle.

// Q9.  Write a function that returns the largest of 3 numbers.
//      (Do not use Math.max)

// Q10. Write a function isAdult(age) that returns true if age is 18 or more,
//      otherwise false.

// Q11. Write a function that takes n and returns the sum of numbers from 1 to n.
//      Example: 5 -> 15

// Q12. Write a function that returns the factorial of a number.
//      Example: 5 -> 120

// Q13. Write a function that takes marks (0 to 100) and returns a grade:
//      90 and above -> "A", 75 to 89 -> "B", 50 to 74 -> "C", below 50 -> "Fail"

// Q14. Write a function isPrime(n) that returns true if n is prime, otherwise false.

// Q15. Write a function that takes a number and returns the sum of its digits.
//      Example: 1234 -> 10


// ---------- C. Function Expressions & Arrow Functions ----------

// Q16. Write a function expression that returns the product of two numbers.

// Q17. Convert this into an arrow function:
//      function cube(n) { return n * n * n }

// Q18. Write a one-line arrow function (implicit return) that converts
//      Celsius to Fahrenheit.   Formula: (c * 9/5) + 32

// Q19. Write an arrow function that takes a number and returns "Positive",
//      "Negative" or "Zero".

// Q20. Write a simple calculator arrow function that takes a, b and an operator
//      ("+", "-", "*", "/") and returns the result.
//      Return "Invalid operator" for anything else.


// ---------- D. Default Parameters ----------

// Q21. Write a function greet(name) that returns "Hello <name>".
//      If no name is passed, it should return "Hello Guest".

// Q22. Write a function power(base, exp) that returns base raised to exp using
//      a loop. If exp is not passed, it should return the square of base.

// Q23. Write a function finalPrice(price, discount) that returns the price after
//      the discount percent. The default discount is 10.
//      Example: finalPrice(500) -> 450, finalPrice(500, 20) -> 400


// ---------- E. Functions Calling Functions ----------

// Q24. Write a function square(n), then use it inside another function
//      sumOfSquares(a, b).   Example: sumOfSquares(3, 4) -> 25

// Q25. Using your isPrime function from Q14, write a function that prints all
//      prime numbers from 1 to n.

// Q26. Write a function runTwice(fn) that takes a function and calls it 2 times.


// ---------- F. Guess the Output (think first, then run) ----------

// Q27. function add(a, b) {
//          console.log(a + b)
//      }
//      var result = add(2, 3)
//      console.log(result)

// Q28. function test() {
//          return 10
//          console.log("Hi")
//          return 20
//      }
//      console.log(test())

// Q29. function add(a, b) {
//          return a + b
//      }
//      console.log(add(5))
//      console.log(add("5", 2))
//      console.log(add(1, 2, 3))

// Q30. One of these two calls works and the other gives an error.
//      Which one, and why? (Run them separately)
//
//      hello()
//      function hello() { console.log("Hello") }
//
//      bye()
//      var bye = () => { console.log("Bye") }
