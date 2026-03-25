const label = document.getElementById("MYlabel");
const input = document.getElementById("MYinput");
const button = document.getElementById("MYbutton");
const button2 = document.getElementById("MYbutton2");
const submit = document.getElementById("MYsubmit");
const res = document.getElementById("MYres");

submit.onclick = function(){
    let temp = Number(input.value);

    if(isNaN(temp)){
        label.textContent = "Numbers only!";
    }
    
    if(button.checked){//F = (C * 9/5) + 32. 
        res.textContent = `${((temp * 9/5) + 32.)}°F`; 
    }
    else if(button2.checked){//°C = (°F - 32) × 5/9
        res.textContent = `${((temp - 32) * 5/9)}°C`;
    }
    else{
        label.textContent = "Please check the following option!";
    }


}