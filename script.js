function upDate(previewPic) {
    const image = document.getElementById("image");
    image.style.backgroundImage = 'url("' + previewPic.src + '")';
    image.textContent = previewPic.alt;
}

function unDo() {
    const image = document.getElementById("image");
    image.style.backgroundImage = "none";
    image.textContent = "Hover over an image below to display here.";
}
