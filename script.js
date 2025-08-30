function switchOff(){
  document.getElementById("switchStatus").textContent = "Switched Off";
  document.getElementById("switchStatus").style.color = "green";
  document.getElementById("catImg").src = "images/cateyes.png";
  document.getElementById("bulbImg").src = "images/lightoff.png";
}
function switchOn(){
  document.getElementById("switchStatus").textContent = "Switched On";
  document.getElementById("switchStatus").style.color = "red";
  document.getElementById("catImg").src = "images/cat.png";
  document.getElementById("bulbImg").src = "images/lighton.png";
}