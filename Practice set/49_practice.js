// let x=function(){
//     alert("Hey this alert 1")
// }
// let set1 = document.getElementById("set");
// set1.addEventListener('click',x)
// let y=function(){
//     alert("Hey this is alert 2")
// }
// let set2=document.getElementById("set")
// set2.addEventListener('click', y)
document.getElementById("google").addEventListener("click",function(){
    window.location="https://www.google.com";
    win.focus();
    /* 
    window.open(...) opens a new tab/window and returns a reference to it.

    win.focus() brings that tab to the front (if the browser allows it).

    The if (win) check ensures that the new window was successfully opened (it could be blocked by the browser).

If you want the navigation to happen in the same tab, then you don't need win or .focus() at all:
*/

})
 
// setInterval(function(){
//     document.querySelector('#bulb').classList.toggle("bulb")
// },300)