const input = document.querySelector(".input");
const body = document.body;

// Load saved mode from localStorage
const savedMode = JSON.parse(localStorage.getItem("mode"));
input.checked = savedMode === true;

// Apply mode on page load
setTheme();

function setTheme() {
  if (input.checked) {
    body.classList.add("dark");
  } else {
    body.classList.remove("dark");
  }
}

// Toggle on click
input.addEventListener("change", () => {
  localStorage.setItem("mode", input.checked);
  setTheme();
});
