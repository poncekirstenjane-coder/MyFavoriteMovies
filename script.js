// Get the toggle button
const modeToggle = document.getElementById("modeToggle");

// Check if a theme is already saved
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
    modeToggle.textContent = "Light Mode";
}

// Toggle theme when button is clicked
modeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        modeToggle.textContent = "Light Mode";
        localStorage.setItem("theme", "dark");
    } else {
        modeToggle.textContent = "🌙 Dark Mode";
        localStorage.setItem("theme", "light");
    }
});