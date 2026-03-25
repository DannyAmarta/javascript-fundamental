
const clock = document.getElementById("clock");

function gettime(){
    const date = new Date();
    let hour = date.getHours();
    const meridem = hour >=12 ? "PM":"AM";
    hour = hour % 12 || 12;
    hour = hour.toString().padStart(2,0);
    const minutes = date.getMinutes().toString().padStart(2,0);
    const second = date.getSeconds().toString().padStart(2,0);
    clock.textContent = `${hour}:${minutes}:${second} ${meridem}`
}
setInterval(gettime, 1000);