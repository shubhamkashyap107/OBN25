// console.log(2 + 3) 
// console.log(2 - 3)
// console.log(2 * 3)
// console.log(4.0 / 2)
// console.log(5 % 2)
// console.log(2 ** 3)
// console.log(8 ** (1/3))


// var age = 25

// console.log(age++)
// var newAge = age++

// console.log(++age)
// var newAge = ++age

// console.log(--age)
// var newAge = age--


// console.log(newAge)
// console.log(age)


// assignment

// var a = 5;


// a += 5  // a = a + 5
// a -= 2  // a = a - 2
// a *= 10 // a = a * 10
// a /= 10 // a = a / 10
// a %= 10 // a = a % 10
// a **= 2  // a = a ** 2


// console.log(a)


// logical operators -> short circuit

// console.log(true && true)
// console.log(true && false)
// console.log(false && true)
// console.log(false && false)

// console.log(true || true)
// console.log(true || false)
// console.log(false || true)
// console.log(false || false)

// console.log(!true)
// console.log(!false)

// comparison operator


// console.log(34 == 35)
// console.log(34 == 34)
// console.log(34 == "35")
// console.log(true == "true")


// console.log(34 === 35)
// console.log(34 === 34)
// console.log(34 === "34")
 
// console.log(100 > 900)
// console.log(100 < 900)

// console.log(12 >= 18)
// console.log(12 <= 18)


console.log(12 != 90)
console.log(12 != 12)

console.log(12 !== "90")
console.log(12 !== 90)








// =====================================================
//  PREDICT THE OUTPUT — Mixed operators (30 questions)
//  Write your guess next to each one, then run the file.
// =====================================================

var a1 = 5
var b1 = a1++ * 2 + --a1
console.log("Q1:", a1, b1)

// console.log("Q2:", 2 + 3 * 4 ** 2 % 7)

console.log("Q3:", (10 - 4) / 2 ** 2 * 3)

// var c1 = 3
// c1 += c1++ + ++c1
// console.log("Q4:", c1)

console.log("Q5:", 10 > 5 && 3 * 2 == 6)

console.log("Q6:", !(4 + 4 > 7) || 9 % 2 === 1)

// var d1 = 10
// var e1 = d1-- + --d1 * 2
// console.log("Q7:", d1, e1)

var h1 = 4
h1 **= 2 - 1 + 1
console.log("Q8:", h1)

// var i1 = 5
// var r1 = i1++ > 5 ? i1 * 2 : i1 * 3
// console.log("Q9:", i1, r1)

// var t1 = 7
// t1 %= 4
// t1 *= t1++
// console.log("Q10:", t1)

var v1 = 1
var w1 = v1++ + v1++ + v1++
console.log("Q11:", v1, w1)

var m1 = 10
m1 -= m1++ - --m1
console.log("Q12:", m1)

var n1 = 2
n1 = n1++ + n1++ * n1++
console.log("Q13:", n1)

console.log("Q14:", 5 % 3 ** 2 - -2)

console.log("Q15:", 20 - 4 * 3 >= 8 && !(15 % 4 == 3))

var p1 = 6
var q1 = ++p1 * 2 === 14 && p1-- !== 7
console.log("Q16:", p1, q1)

var s1 = 3
s1 *= 2 + 3
s1 -= s1 % 4
console.log("Q17:", s1)

console.log("Q18:", 2 ** 3 ** 2 / 64)

console.log("Q19:", (-2) ** 2 + -(2 ** 2))

var k1 = 8
var l1 = k1-- - --k1 + k1++
console.log("Q20:", k1, l1)

console.log("Q21:", 17 % 5 * 3 + 10 / 4)

var g1 = 5
g1 += g1 *= 2
console.log("Q22:", g1)

var x1 = 4
var y1 = x1++ + x1++ > 9 || x1 === 6
console.log("Q23:", x1, y1)

console.log("Q24:", 100 / 10 / 2 * 5 % 3)

var o1 = 3
o1 **= o1-- - 1
console.log("Q25:", o1)

console.log("Q26:", !(3 >= 3) == !(2 > 3))

var z1 = 9
z1 /= 3
z1 += ++z1
console.log("Q27:", z1)

var aa = 2
var bb = 3
var cc = aa++ * bb-- + ++aa * --bb
console.log("Q28:", aa, bb, cc)

console.log("Q29:", (7 > 3) === (2 ** 3 === 8))

console.log("Q30:", 1 + 2 * 3 ** 2 - 4 / 2 % 3)

var r9 = 10
r9 %= 3 + 4
r9 **= 2
r9 -= ++r9
console.log("Q31:", r9)
