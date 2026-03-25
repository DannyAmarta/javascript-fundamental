const input = document.getElementById("MYinput");
const label = document.getElementById("MYlabel");
const checkbox = document.getElementById("MYcheckbox");
const button = document.getElementById("MYbutton");

const number = Math.ceil(Math.random() * 100);
let hasWon = false;

button.onclick = function () {
    if (!checkbox.checked) {
        alert("Check the checkbox first!");
        return;
    }

    const guess = Number(input.value);

    if (isNaN(guess)) {
        label.textContent = "Please enter a valid number.";
        return;
    }
    else{
        if (guess < number) {
            console.log("Too low.");
        }
        else if (guess === number) {
    
        }
        else{
            console.log("Too high.");
        }
    }

    if (guess === number) {
        label.textContent = "You win!";
        hasWon = true;
    } 
    else {
        label.textContent = "Try again!";
    }
};
