function upDate(element) {

    console.log("Mouseover event triggered");

    console.log("Alt text:", element.alt);

    console.log("Image source:", element.src);

    let preview = document.getElementById("image");

    preview.innerHTML = element.alt;

    preview.style.backgroundImage =
        "url('" + element.src + "')";
}


function unDo() {

    console.log("Mouseleave event triggered");

    let preview = document.getElementById("image");

    preview.style.backgroundImage = "url('')";

    preview.innerHTML =
        "Hover over an image below to display here.";
}