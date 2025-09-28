// console.log(this)
// let user={
//     username:"kingkong",
//     password:1234,
//     message:function(hello){
//         console.log(`${hello} and welcome`)
//     }
// }
// console.log(user.message("puppy"));
// console.log(`${user.username} and ${user.password}`)
// console.log(2==="2")
let arr = [1,2,3,4];

arr.forEach(function(num){
    // console.log(num)
})

let array=arr.filter(function(num){
    return num > 2
}).map(function(num){
    return num+10;
})
console.log(array)


