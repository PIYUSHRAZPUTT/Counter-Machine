let show = document.getElementById("show");
let count= document.getElementById("count");
let reset = document.getElementById("reset");
// for store the counting numbers
let val=1;
// for reset the value
let Reset = ()=>{
    show.innerHTML= 0;
    val=1;
}
// for count the value
let Count= ()=>{
    show.innerHTML = val++;
}
// add event listener on reset button
reset.addEventListener('click', Reset);
// add event listener on count buttonC
count.addEventListener('click', Count);



