// var n = 83

// switch (n % 2 == 0)
// {
//     case true:
//         console.log("Even")
//         break

//     case false:
//         console.log("Odd")
//         break
// }


// var n = -45

// switch (true)
// {
//     case n < 0:
//         console.log("-ve")
//         break

//     case n > 0:
//         console.log("+ve")
//         break

//     default:
//         console.log("0")
// }


var n = 1

switch (n)
{
    case 1:
    case 3:
    case 5:
    case 7:
    case 8:
    case 10:
    case 12:
        console.log(31)
        break

    case 2:
        console.log("28/29")
        break

    case 4:
    case 6:
    case 9:
    case 11:
        console.log(30)
        break

    default:
        console.log("Invalid Input")
}


/*
=====================================================
            SWITCH CASE PRACTICE QUESTIONS
=====================================================

Q1. Day of the Week
    Given a number `day` (1 to 7), print the name of the day.
    1 -> "Monday", 2 -> "Tuesday" ... 7 -> "Sunday".
    For any other number print "Invalid Day".
    Example: day = 3  ->  "Wednesday"


Q2. Weekday or Weekend
    Given a number `day` (1 to 7), print "Weekday" for 1-5
    and "Weekend" for 6 and 7. Use case fall-through
    (multiple cases sharing one console.log), just like the
    month-days example above.
    Example: day = 6  ->  "Weekend"

Q3. Simple Calculator
    Given two numbers `a` and `b` and a string `op`
    ("+", "-", "*", "/"), print the result of the operation.
    For any other operator print "Invalid Operator".
    Example: a = 10, b = 5, op = "*"  ->  50

Q4. Vowel or Consonant
    Given a single lowercase letter `ch`, print "Vowel" if it
    is a, e, i, o or u, otherwise print "Consonant".
    Example: ch = "e"  ->  "Vowel"

Q5. Traffic Light
    Given a string `light` ("red", "yellow", "green"), print:
    red -> "Stop", yellow -> "Get Ready", green -> "Go".
    For anything else print "Invalid Signal".
    Example: light = "green"  ->  "Go"

Q6. Grade Calculator (use switch(true))
    Given `marks` (0 to 100), print the grade:
    90 and above -> "A", 75-89 -> "B", 50-74 -> "C",
    35-49 -> "D", below 35 -> "Fail".
    Example: marks = 82  ->  "B"

Q7. Divisible by 5 (use switch on a boolean)
    Given a number `n`, use switch(n % 5 == 0) to print
    "Divisible by 5" or "Not divisible by 5".
    Example: n = 25  ->  "Divisible by 5"

Q8. Season Finder
    Given a month number `m` (1 to 12), print the season:
    12, 1, 2  -> "Winter"
    3, 4, 5   -> "Spring"
    6, 7, 8   -> "Summer"
    9, 10, 11 -> "Autumn"
    Otherwise print "Invalid Month".
    Example: m = 7  ->  "Summer"

Q9. Age Category (use switch(true))
    Given `age`, print:
    below 0 -> "Invalid Age", 0-12 -> "Child",
    13-19 -> "Teenager", 20-59 -> "Adult", 60+ -> "Senior Citizen".
    Example: age = 15  ->  "Teenager"

Q10. Predict the Output (understanding break)
    Without running the code, write down what gets printed.
    Then run it and check. Why does this happen?

        var x = 2

        switch (x)
        {
            case 1:
                console.log("One")
            case 2:
                console.log("Two")
            case 3:
                console.log("Three")
            default:
                console.log("Default")
        }

    Bonus: add `break` so that only "Two" is printed.

=====================================================
*/


// 1
// var day = 2

// switch (day) {
//     case 1:
//         console.log("Monday")
//         break;

//     case 2:
//         console.log("Tuesday")
//         break;

//     case 3:
//         console.log("wed")
//         break;

//     case 4:
//         console.log("thur")
//         break;

//     case 5:
//         console.log("fri")
//         break;

//     case 6:
//         console.log("sat")
//         break;

//     case 7:
//         console.log("sun")
//         break;

//     default:
//         console.log("Invalid Input")
//         break;
// }


// 2
// var day = 77

// switch(true)
// {
//     case day >= 1 && day <= 5 :
//         console.log("Weekday")
//         break
    
//     case day >= 6 && day <= 7 :
//         console.log("Weekend")
//         break

//     default : 
//         console.log("Invalid Input")
//         break
// }



// 3
// var a = 10
// var b = 22
// var op = "*"

// switch(op)
// {
//     case "+" :
//         console.log(a + b)
//         break
//     case "-" :
//         console.log(a - b)
//         break
//     case "*" :
//         console.log(a * b)
//         break
//     case "/" : 
//         console.log(a / b)
//         break

//     default : 
//         console.log("Invalid Operator")
// }


// 4 
// var ch = "z"

// switch(true)
// {
//     case ch == "a" || ch == "e" || ch == "i" || ch == "o" || ch == "u" :
//         console.log("Vowel")
//         break

//     default :
//         console.log("Consonant")
// }


// 6
// var marks = 101

// switch(true)
// {

//     case marks < 0 || marks > 100 : 
//         console.log("Invalid INput")
//         break


//     case marks >= 90 :
//         console.log("A")
//         break

//     case marks >= 75:
//         console.log("B")
//         break

//     default :
//         console.log("Fail")

// }

