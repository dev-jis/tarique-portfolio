const roles = [
  "HSE Professional",
  "Radiation Safety Officer (RSO)",
  "SCADA & Substation Specialist",
  "ARAMCO Project Supervisor"
];

let index = 0;
let char = 0;
const typing = document.querySelector(".typing");

function typeEffect() {
  if (char < roles[index].length) {
    typing.textContent += roles[index].charAt(char);
    char++;
    setTimeout(typeEffect, 80);
  } else {
    setTimeout(eraseEffect, 1500);
  }
}

function eraseEffect() {
  if (char > 0) {
    typing.textContent = roles[index].substring(0, char - 1);
    char--;
    setTimeout(eraseEffect, 50);
  } else {
    index = (index + 1) % roles.length;
    setTimeout(typeEffect, 200);
  }
}

document.addEventListener("DOMContentLoaded", typeEffect);