// // largest
// var arr = [2,90,1,5,4,7]

// // var max = -Infinity
// var max = arr[0]
// var min = Infinity

// for(var item of arr)
// {
//     if(item < min)
//     {
//         min = item
//     }
// }

// console.log(min)
// // for(var item of arr)
// // {
// //     if(item > max)
// //     {
// //         max = item
// //     }
// // }

// // for(var i = 1; i < arr.length; i++)
// // {
// //     if(arr[i] > max)
// //     {
// //         max = arr[i]
// //     }
// // }

// // console.log(max)


var arr = [3,2,1,5,6,4]

var smax = -Infinity
var max = -Infinity

for(var i = 0; i < arr.length; i++)
{
    if(arr[i] > max)
    {
        smax = max
        max = arr[i]
    }
    else if(arr[i] > smax)
    {
        smax = arr[i]
    }
}

console.log(smax)





// var max = -Infinity

// for(var i = 0; i < arr.length; i++)
// {
//     if(arr[i] > max)
//     {
//         max = arr[i]
//     }
// }

// var sMax = -Infinity

// for(var i = 0; i < arr.length; i++)
// {
//     if(arr[i] < max && arr[i] > sMax)
//     {
//         sMax = arr[i]
//     }
// }

// console.log(sMax)










