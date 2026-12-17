//your JS code here. If required
let counter = document.getElementById("counter");
let button= document.getElementById("incrementBtn")
let count=0;
counter.textContent =count;
function handleIncrement(){
	alert(count++);
	counter.textContent = count;
}
button.addEventListener("click",handleIncrement)
