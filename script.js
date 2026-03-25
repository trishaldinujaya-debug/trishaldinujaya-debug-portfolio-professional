// Small interactive JS for portfolio

// Show a message in browser console when page loads
console.log("Portfolio Website Loaded");

// Optional: Alert when user clicks GitHub link
document.addEventListener("DOMContentLoaded", function() {
    const githubLink = document.querySelector("section a[href*='github.com']");
    if (githubLink) {
        githubLink.addEventListener("click", function() {
            alert("You are visiting my GitHub profile!");
        });
    }
});