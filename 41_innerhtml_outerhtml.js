
let x=(document.getElementsByTagName('span')[0])
console.log(x)
let y=(document.getElementsByTagName('span')[0])
console.dir(y)
console.log(document.body.firstChild.nodeName)
console.log(document.body.firstElementChild.nodeName) 


// first.innerHTML (in browser console)
// "<b>Hey</b> Hey i am span"
first.innerHTML="<i>hey i am itlaic</i>" //this
// "<i>hey i am itlaic</i>" 

// first.outerHTML
// '<span id="first"><b>Hey</b> Hey i am span</span>'
first.outerHTML="<div>hey</div>" //this
// "<div>hey</div>"  


// document.body.firstChild.data

// $0.hidden=false 

// first.hidden=false 

// first.hidden=true 

// Important
// console.log(document.body.textContent)  body all text copy 
