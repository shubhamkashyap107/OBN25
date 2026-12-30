// =====================================================
//        NESTED IF-ELSE PRACTICE QUESTIONS
// =====================================================
// Use variables (var) for input and console.log() for output.
// Every question must be solved using NESTED if-else
// (an if-else inside another if-else).
// =====================================================


// Q1. Positive, Negative or Zero + Even/Odd
// Take a number n.
// - If n is positive, check whether it is even or odd and print
//   "Positive Even" or "Positive Odd".
// - Otherwise, if n is negative, print "Negative".
// - Otherwise print "Zero".
// Example: n = 8   -> "Positive Even"
//          n = -3  -> "Negative"

var n1 = 0
if(n1 == 0)
{
    console.log("Zero")
}
else if(n1 > 0)
{
    if(n1 % 2 == 0)
    {
        console.log("+ve, even")
    }
    else
    {
        console.log("+ve, odd")
    }
}
else 
{
    if(n1 % 2 == 0)
    {
        console.log("-ve, even")
    }
    else
    {
        console.log("-ve, odd")
    }
}








// Q2. Largest of Three Numbers
// Take three numbers a, b and c. Print the largest one.
// Example: a = 10, b = 25, c = 7  -> 25



var a = 101
var b = 25
var c = 700


if(a > b && a > c)
{
    console.log("A")
}
else
{
    if(b > a && b > c)
    {
        console.log("B")
    }
    else
    {
        console.log("C")
    }
}
















// Q3. Voting Eligibility
// Take age and a variable hasVoterId (true/false).
// - If age >= 18:
//      - If hasVoterId is true, print "You can vote"
//      - Else print "Get your Voter ID first"
// - Else print "You are too young to vote"
// Example: age = 20, hasVoterId = false -> "Get your Voter ID first"



var age = 22
var hasVoterId = true

if(age >= 18)
{
    if(hasVoterId)
    {
        console.log("You can vote")
    }
    else
    {
        console.log("Get your Voter ID first")
    }
}
else
{
    console.log("You are too young to vote")
}













// Q4. Login System
// Take username and password.
// - If username is "admin":
//      - If password is "1234", print "Login Successful"
//      - Else print "Wrong Password"
// - Else print "User not found"



var username = "admin"
var password = 1234

if(username == "admin")
{
    if(password == 1234)
    {
        console.log("Login Successful")
    }
    else
    {
        console.log('Wrong Password')
    }
}
else
{
    console.log("User not found")
}














// Q5. Grade Calculator
// Take marks (0 - 100).
// - If marks are between 0 and 100 (valid):
//      - 90 and above -> "A"
//      - 75 to 89     -> "B"
//      - 50 to 74     -> "C"
//      - below 50     -> "Fail"
// - Else print "Invalid Marks"
// Example: marks = 82  -> "B"
//          marks = 120 -> "Invalid Marks"










// Q6. Leap Year
// Take a year and check whether it is a leap year.
// Rules:
// - If divisible by 4:
//      - If divisible by 100:
//          - If divisible by 400 -> Leap Year
//          - Else -> Not a Leap Year
//      - Else -> Leap Year
// - Else -> Not a Leap Year
// Example: 2000 -> "Leap Year", 1900 -> "Not a Leap Year", 2024 -> "Leap Year"



var year = 2100

if(year % 4 == 0)
{
    if(year % 100 == 0)
    {
        if(year % 400 == 0)
        {
            console.log("Leap year")
        }
        else
        {
            console.log("Not a leap year")
        }
    }   
    else
    {
        console.log("Leap year")
    }
}
else
{
    console.log("Not a leap year")
}













// Q7. Movie Ticket Price
// Take age and day (e.g. "Monday", "Sunday").
// - If age < 12:
//      - If day is "Sunday" -> price 100
//      - Else -> price 80
// - Else:
//      - If day is "Sunday" -> price 250
//      - Else -> price 200
// Print the ticket price.

















// Q8. Traffic Light with Pedestrian
// Take light ("red", "yellow", "green") and isPedestrian (true/false).
// - If light is "red":
//      - If isPedestrian -> "You can cross the road"
//      - Else -> "Stop the vehicle"
// - Else if light is "yellow" -> "Get ready"
// - Else if light is "green":
//      - If isPedestrian -> "Wait, don't cross"
//      - Else -> "Go"
// - Else -> "Invalid light"


var light = "red"
var isPed = true


if(light == "red")
{   
    if(isPed)
    {
        console.log("Can cross")
    }
    else
    {
        console.log("STOP")
    }
}
else if(light == "yellow")
{
    console.log("Ready")
}
else if(light == "green")
{   
    if(isPed)
    {
        console.log("Wait")
    }
    else
    {
        console.log("GO")
    }
}
else
{
    console.log("Invalid Light")
}

















// Q9. Triangle Type
// Take three sides a, b, c.
// - First check if it is a valid triangle
//   (sum of any two sides must be greater than the third side).
// - If valid:
//      - All sides equal       -> "Equilateral"
//      - Any two sides equal   -> "Isosceles"
//      - No sides equal        -> "Scalene"
// - Else -> "Not a valid triangle"
// Example: 3, 3, 3 -> "Equilateral", 1, 2, 10 -> "Not a valid triangle"
















// Q10. ATM Withdrawal
// Take balance, withdrawAmount and pinCorrect (true/false).
// - If pinCorrect:
//      - If withdrawAmount <= balance:
//          - If withdrawAmount is a multiple of 100 -> "Please collect your cash"
//          - Else -> "Amount must be in multiples of 100"
//      - Else -> "Insufficient Balance"
// - Else -> "Wrong PIN"


// Q11. Weather Advice
// Take temperature and isRaining (true/false).
// - If temperature > 30:
//      - If isRaining -> "Hot and rainy, carry an umbrella"
//      - Else -> "Hot day, stay hydrated"
// - Else if temperature >= 15:
//      - If isRaining -> "Pleasant but rainy"
//      - Else -> "Perfect weather"
// - Else:
//      - If isRaining -> "Cold and rainy, stay inside"
//      - Else -> "Cold day, wear a jacket"


// Q12. Electricity Bill Discount
// Take units consumed and isSeniorCitizen (true/false).
// - If units > 300:
//      - If isSeniorCitizen -> "20% discount"
//      - Else -> "10% discount"
// - Else:
//      - If isSeniorCitizen -> "5% discount"
//      - Else -> "No discount"


// Q13. Character Type
// Take a single character ch.
// - If it is an alphabet (a-z or A-Z):
//      - If it is a vowel (a, e, i, o, u - any case) -> "Vowel"
//      - Else -> "Consonant"
// - Else if it is a digit (0-9) -> "Digit"
// - Else -> "Special Character"
// Example: "E" -> "Vowel", "7" -> "Digit", "@" -> "Special Character"


// Q14. Number Divisibility
// Take a number n.
// - If n is divisible by 3:
//      - If n is also divisible by 5 -> "Divisible by both 3 and 5"
//      - Else -> "Divisible by 3 only"
// - Else:
//      - If n is divisible by 5 -> "Divisible by 5 only"
//      - Else -> "Divisible by neither"
// Example: 15 -> "Divisible by both 3 and 5", 10 -> "Divisible by 5 only"


// Q15. Shopping Discount
// Take billAmount and isMember (true/false).
// - If isMember:
//      - If billAmount > 5000 -> 20% discount
//      - Else -> 10% discount
// - Else:
//      - If billAmount > 5000 -> 5% discount
//      - Else -> No discount
// Print the final amount to be paid after the discount.
// Example: billAmount = 6000, isMember = true -> 4800


// Q16. Driving License
// Take age, passedTest (true/false) and hasLearnerLicense (true/false).
// - If age >= 18:
//      - If hasLearnerLicense:
//          - If passedTest -> "License Approved"
//          - Else -> "Please clear the driving test"
//      - Else -> "Apply for a learner license first"
// - Else -> "Not eligible, you must be 18+"


// Q17. Smallest of Three Numbers
// Take three numbers a, b and c. Print the smallest one
// using only nested if-else (no Math.min).
// Example: a = 12, b = 4, c = 9 -> 4


// Q18. Exam Result with Attendance
// Take marks and attendance (percentage).
// - If attendance >= 75:
//      - If marks >= 40 -> "Pass"
//      - Else -> "Fail"
// - Else:
//      - If marks >= 90 -> "Allowed due to excellent marks - Pass"
//      - Else -> "Detained due to low attendance"


// Q19. Quadrant Finder
// Take x and y coordinates of a point.
// - If x > 0:
//      - If y > 0 -> "1st Quadrant"
//      - Else if y < 0 -> "4th Quadrant"
//      - Else -> "On X-axis"
// - Else if x < 0:
//      - If y > 0 -> "2nd Quadrant"
//      - Else if y < 0 -> "3rd Quadrant"
//      - Else -> "On X-axis"
// - Else:
//      - If y == 0 -> "Origin"
//      - Else -> "On Y-axis"
// Example: x = -2, y = 5 -> "2nd Quadrant"


// Q20. Restaurant Food Order
// Take isVeg (true/false) and isSpicy (true/false) and hungerLevel ("high" / "low").
// - If isVeg:
//      - If isSpicy:
//          - If hungerLevel is "high" -> "Paneer Tikka Thali"
//          - Else -> "Chilli Paneer"
//      - Else:
//          - If hungerLevel is "high" -> "Veg Biryani"
//          - Else -> "Veg Sandwich"
// - Else:
//      - If isSpicy:
//          - If hungerLevel is "high" -> "Chicken Biryani"
//          - Else -> "Chilli Chicken"
//      - Else:
//          - If hungerLevel is "high" -> "Butter Chicken with Naan"
//          - Else -> "Chicken Soup"
