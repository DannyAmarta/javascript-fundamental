const decrease = document.getElementById("MYdecrease");
const reset = document.getElementById("MYreset");
const MYincrease = document.getElementById("MYincrease");
const MYcounter = document.getElementById("MYcounter");
let count = 0;

MYincrease.onclick = function(){
    count++;
    MYcounter.textContent = count;
}
decrease.onclick = function(){
    count--;
    MYcounter.textContent = count;
}
reset.onclick = function(){
    count = 0;
    MYcounter.textContent = count;
}