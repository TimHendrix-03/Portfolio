function lightmode() {
    let lightMode = document.body
    lightMode.classList.toggle("light-mode")
    let buttonText = document.getElementById("theme")
    if (buttonText.innerText === "lightmode") {
        buttonText.innerText = "darkmode";
    } else {
        buttonText.innerText = "lightmode";
    }
}




