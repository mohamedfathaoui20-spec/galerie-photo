// Display the selected thumbnail and its alternative text.
function upDate(previewPic) {
    document.getElementById("image").textContent = previewPic.alt;
    document.getElementById("image").style.backgroundImage =
        "url('" + previewPic.src + "')";
}

// Restore the original text and clear the background image.
function unDo() {
    document.getElementById("image").textContent =
        "Hover over an image below to display here.";
    document.getElementById("image").style.backgroundImage = "url('')";
}
