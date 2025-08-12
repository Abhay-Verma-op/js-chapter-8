// // document.write("hello")
// // let a=setTimeout(function(){
// //     alert("I am inside of settimeout")
// // },5000)
// // console.log(a)
// /*   it's the first timeout in that page or script, the browser usually gives it ID 1.

// If you run another setTimeout, it might return 2(b), then 3(c), etc.*/ 



// // const sum=(a,b,c)=>{
// //     console.log("Yes  I am running " + ( a+b+c))
// //     return a+b+c
// // }
// // setTimeout(sum,1000,1,2,7)
// // setInterval(function(){
// //     alert("setinterval")
// // },3000)

// // const set_interval=(a,b,c)=>{
// //     console.log("This is insane " + ( a+b+c))
// //     return a+b+c
// // }
// // let a=setInterval(set_interval,2000,1,2,8)
// // clearInterval(a)
// // let a=setTimeout(sum,1000,1,2,7)
// // clearTimeout(a)
// // // clearTimeout(a)
// // let b=prompt("Do you want to run in the settimeout?")
// // if("n"==b){
// //     clearTimeout(a)
// // }
// // console.log(a)

// const add=(x,y,z)=>{
//     console.log("The sum of x , y and z is = ", x+y+z)
//     return x+y+z
// }
//  let ab=setTimeout(add, 5000, 1,3,9)
// let a=prompt("Do you want to write it to the page")
// if(a==="n"){
//     clearTimeout(ab)
//     // console.log("Timeout cleared!");
// }


// document.write("hello")
// let a=setTimeout(function(){
//     alert(" i am inside of settimeout")
// },5000)
// // clearTimeout(a)
// // console.log(a)
// let b=prompt("Do you want to run the settimeoout?")
// // n=yes
// if("n"==b){
//     clearTimeout(a)
// }
// console.log(a)
// let b=setTimeout(function(){
//     alert(" i am inside of settimeout 2")
// },5000)

// console.log(b)

// const sum=(a,b)=>{
//     console.log("Yes i am coding " + (a+b))
//     return a+b
// }
// // setTimeout(sum, 2000,2,3) // ❌ Incorrect usage: sum is a function, not a timer ID
// // clearTimeout(sum)
// let clear=setTimeout(sum,2000,2,4)
// console.log(clear)
// console.log(clear) just prints the timer ID — it doesn't affect whether sum() runs. You don’t need to log anything. The engine handles it silently.
// clearTimeout(clear)

// let a=setInterval(function(){
//     // alert("Always run")
//     console.log("hello everybody")
// },2000)
// clearInterval(a)
// console.log(a)

// const sum=(a,b)=>{
//     console.log("i am adding this number " + (a+b))
// }
// let p=prompt("Do you want to run this interval")
// if("y"==p){
//     // clearInterval(sum)
//     setInterval(sum,2000,2,5)
// }
// else{
//     console.log("Interval not started")
// }
// let del=setInterval(sum,2000,2,5)
// clearInterval(del)