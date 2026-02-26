const words = [
  "QA Engineer",
  "Software Tester",
  "Quality Assurance",
  "Manual Tester",
  "QA Enthusiast"
];

const animatedText = document.getElementById("animated-text");
let index = 0;

function changeWord() {
  animatedText.style.opacity = 0;

  setTimeout(() => {
    animatedText.textContent = words[index];
    animatedText.style.opacity = 1;
    index = (index + 1) % words.length;
  }, 300); 
}

window.addEventListener("load", () => {
  changeWord(); 
  setInterval(changeWord, 3000); 
});