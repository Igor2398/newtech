const button = document.querySelector('.hamburger');
const navbar = document.querySelector('.navbar');

const menu_active = () => {
  navbar.classList.toggle("nav_active")
  button.classList.toggle("hamburger_active")
}
button.addEventListener("click", menu_active)

// Typewriter effect
const text = "przyszłość zaczyna się teraz!";
const textElement = document.getElementById('text');
let index = 0;
function type() {
  if (index < text.length) {
    textElement.innerHTML += text.charAt(index);
    index++;
    setTimeout(type, 100); 
  }
}
function startTyping() {
  textElement.innerHTML = ""; 
  index = 0;
  type();
}
window.onload = () => {
  startTyping();
  setInterval(startTyping, 7000);
}

// Bubbles
// const container = document.querySelector('.bubble-container');
// function createBubble() {
//   const bubble = document.createElement('div');
//   bubble.classList.add('bubble');
//   const size = Math.random() * 40 + 20; 
//   bubble.style.width = `${size}px`;
//   bubble.style.height = `${size}px`;
//   const posX = Math.random() * (container.clientWidth - size);
//   const posY = Math.random() * (container.clientHeight - size);
//   bubble.style.left = `${posX}px`;
//   bubble.style.top = `${posY}px`;
//   container.appendChild(bubble);
//   setTimeout(() => bubble.remove(), 5000);
// }
// setInterval(() => {
//   const count = Math.floor(Math.random() * 4) + 5;
//   for (let i = 0; i < count; i++) createBubble();
// }, 600);

// // Digits
// const edukacja = document.querySelector('.rewolucja-id');
// let lastMouseX = null, lastMouseY = null, deltaX = 0, deltaY = 0, hovering = false;
// const digits = [];
// const texts = ["0", "1", "01", "10", "101", "1000", "110", "001", "0110", "1010"];

// function createDigit() {
//   const digit = document.createElement('div');
//   digit.classList.add('digit');
//   digit.innerText = texts[Math.floor(Math.random() * texts.length)];
//   digit.style.left = `${Math.random() * window.innerWidth}px`;
//   digit.style.top = `${Math.random() * window.innerHeight}px`;
//   digit.style.opacity = (Math.random() * 0.8 + 0.2).toFixed(2);
//   digit.dataset.speedFactor = (Math.random() * 0.5 + 0.75).toFixed(2);
//   digit.dataset.offsetX = (Math.random() - 0.5) * 2;
//   digit.dataset.offsetY = (Math.random() - 0.5) * 2;
//   digit.dataset.birthTime = Date.now();
//   container.appendChild(digit);
//   digits.push(digit);
// }
// setInterval(() => createDigit(), 200);
// setInterval(() => {
//   const now = Date.now();
//   for (let i = digits.length - 1; i >= 0; i--) {
//     if (now - parseInt(digits[i].dataset.birthTime) > 8000) {
//       digits[i].remove();
//       digits.splice(i, 1);
//     }
//   }
// }, 1000);

// function moveDigitsSmoothly() {
//   if (hovering) {
//     digits.forEach(digit => {
//       const speedFactor = parseFloat(digit.dataset.speedFactor);
//       const offsetX = parseFloat(digit.dataset.offsetX);
//       const offsetY = parseFloat(digit.dataset.offsetY);
//       digit.style.left = `${parseFloat(digit.style.left) + (deltaX * 0.1 * speedFactor) + offsetX}px`;
//       digit.style.top = `${parseFloat(digit.style.top) + (deltaY * 0.1 * speedFactor) + offsetY}px`;
//     });
//     deltaX *= 0.9;
//     deltaY *= 0.9;
//   }
//   requestAnimationFrame(moveDigitsSmoothly);
// }
// moveDigitsSmoothly();

// edukacja.addEventListener('mouseenter', () => hovering = true);
// edukacja.addEventListener('mouseleave', () => {
//   hovering = false;
//   lastMouseX = null;
//   lastMouseY = null;
// });
// edukacja.addEventListener('mousemove', (e) => {
//   if (lastMouseX !== null && lastMouseY !== null) {
//     deltaX = e.clientX - lastMouseX;
//     deltaY = e.clientY - lastMouseY;
//   }
//   lastMouseX = e.clientX;
//   lastMouseY = e.clientY;
// });

// des-box glowing grid
const desBox = document.querySelector('.des-box');
const allBoxes = [], activeBoxes = [];
const pieces = 40;
const boxWidth = desBox.offsetWidth;
const boxHeight = desBox.offsetHeight;
const pieceWidth = Math.floor(boxWidth / Math.sqrt(pieces));
const pieceHeight = Math.floor(boxHeight / Math.sqrt(pieces));
const cols = Math.ceil(boxWidth / pieceWidth);
const rows = Math.ceil(boxHeight / pieceHeight);

for (let y = 0; y < rows; y++) {
  for (let x = 0; x < cols; x++) {
    const piece = document.createElement('div');
    piece.style.position = 'absolute';
    piece.style.left = `${x * pieceWidth}px`;
    piece.style.top = `${y * pieceHeight}px`;
    piece.style.width = `${pieceWidth}px`;
    piece.style.height = `${pieceHeight}px`;
    piece.style.backgroundColor = 'transparent';
    piece.style.pointerEvents = 'none';
    piece.style.transition = 'background-color 0.5s';
    desBox.appendChild(piece);
    allBoxes.push(piece);
  }
}

function clearActiveBoxes() {
  activeBoxes.forEach(box => box.style.backgroundColor = 'transparent');
  activeBoxes.length = 0;
}
function activateRandomBoxes() {
  clearActiveBoxes();
  const count = Math.floor(Math.random() * 5) + 3;
  for (let i = 0; i < count; i++) {
    const box = allBoxes[Math.floor(Math.random() * allBoxes.length)];
    if (!activeBoxes.includes(box)) {
      activeBoxes.push(box);
      box.style.backgroundColor = '#00ff37b8';
    }
  }
}
activateRandomBoxes();
setInterval(activateRandomBoxes, 6000);

// Scroll + menu logic
const goUpButton = document.querySelector('.go_up');
const kierunkiBtn = document.querySelector('#kierunki');
// const innowBtn = document.querySelector('#innowacje');
const kierunkiBox = document.querySelector('#oferta');
const innowBox = document.querySelector('.innowacje_container');

window.addEventListener('scroll', () => {
  if (window.scrollY > window.innerHeight * 0.5) {
    goUpButton.classList.add('show');
  } else {
    goUpButton.classList.remove('show');
  }
});
goUpButton.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
kierunkiBtn.addEventListener('click', () => {
  window.scrollTo({ top: kierunkiBox.offsetTop, behavior: 'smooth' });
});
// innowBtn.addEventListener('click', () => {
//   window.scrollTo({ top: innowBox.offsetTop, behavior: 'smooth' });
// });
