const toggleButton = document.getElementById("toggleTheme");
const body = document.body;

// Tjek lokal storage, hvis brugeren tidligere har valgt et tema
const savedTheme = localStorage.getItem("theme");
if (savedTheme) {
  body.classList.add(savedTheme);
} else {
  body.classList.add("light"); // default
}

toggleButton.addEventListener("click", () => {
  if (body.classList.contains("light")) {
    body.classList.replace("light", "dark");
    localStorage.setItem("theme", "dark");
  } else {
    body.classList.replace("dark", "light");
    localStorage.setItem("theme", "light");
  }
});
