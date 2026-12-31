
// console.log(a)
// console.log(b)
// console.log(c)



// var a = 10
// let b = 20
// const c = 30



// console.log(b)
// console.log(c)





// console.log("Start")

// test()

// function test()
// {
//     console.log("Testing")
// }

// console.log("End")

// console.log("Start")

// function abc()
// {
//     console.log("Hello")
//     return "OK"
// }

// var c = abc()

// console.log("End")
// console.log(c)



console.log("S")

function outer()
{
    console.log("Hello from Outer")

    function middle()
    {
        console.log("Hello from middle")

        function inner()
        {
            console.log("Hello from inner")
        }

        inner()
    }

    middle()
}

outer()



console.log("E")










