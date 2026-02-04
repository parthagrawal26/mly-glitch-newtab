const dropdownBtn = document.getElementById("dropdownBtn");
const dropdown = document.getElementById("dropdown");

/* DROPDOWN TOGGLE */
dropdownBtn.onclick = (e) => {
  e.stopPropagation();
  dropdown.classList.toggle("open");
};

/* IMAGE SELECT */
dropdown.querySelectorAll("img").forEach(img => {
  img.onclick = () => {
    const src = img.dataset.img;

    document.body.style.backgroundImage = `url(${src})`;
    localStorage.setItem("bg", src);

    dropdown.querySelectorAll("img").forEach(i => i.classList.remove("selected"));
    img.classList.add("selected");

    dropdown.classList.remove("open");
  };
});

/* CLOSE ON OUTSIDE CLICK */
document.body.onclick = () => dropdown.classList.remove("open");

/* LOAD SAVED BACKGROUND */
const savedBg = localStorage.getItem("bg");
if (savedBg) document.body.style.backgroundImage = `url(${savedBg})`;

/* ANALOG CLOCK (SMOOTH) */
const hourHand = document.getElementById("hour");
const minHand = document.getElementById("minute");
const secHand = document.getElementById("second");
const dateBox = document.getElementById("date");

function updateClock() {
  const now = new Date();
  const h = now.getHours() % 12;
  const m = now.getMinutes();
  const s = now.getSeconds();

  hourHand.style.transform = `rotate(${h * 30 + m / 2}deg)`;
  minHand.style.transform = `rotate(${m * 6}deg)`;
  secHand.style.transform = `rotate(${s * 6}deg)`;

  dateBox.textContent = now.toDateString();
}

setInterval(updateClock, 1000);
updateClock();
