
// let x=function(e){
let x=function(event){
    // alert("Hello World 1")
    console.log(event.target)
    console.log(event)
    console.log(event.type, event.clientX, event.clientY)
    // console.log(event.currentTarget)
}

let y=function(e){
    alert("Hello World 2")
}
btn.addEventListener('click',x)

// btn.addEventListener('click',y)

// let a=prompt("What is your favourite number")
//  if(a == "2"){
//     btn.removeEventListener('click',x)
//  }
// btn.addEventListener('click', function(e){
//     alert("Hello World 1")
// }) 
// btn.addEventListener('click', function(e){
//     alert("Hello World 2")
// }) 

// let a=prompt("What is your favourite number")
//  if(a== "2"){
//     btn.removeEventListener('click', function(e){
//         alert("Hello World1")
//     })
//  }