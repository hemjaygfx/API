// Wire up UI events once the DOM is fully loaded.
document.addEventListener('DOMContentLoaded', function() {
    const colorBox = document.getElementById('color-box');
    const changeColorBtn = document.getElementById('change-color-btn');

    // Change the box background to a new random RGB color on each click.
    changeColorBtn.addEventListener('click', function() {
        const randomColor = getRandomColor();
        colorBox.style.backgroundColor = randomColor;
    });
});

// Returns a random CSS rgb(r, g, b) color string where each channel is 0-255.
function getRandomColor() {   
     return `rgb(${Math.floor(Math.random() * (255 - 0 + 1)) + 0},${Math.floor(Math.random() * (255 - 0 + 1)) + 0},${Math.floor(Math.random() * (255 - 0 + 1)) + 0})`;
}   
