const form = document.getElementById("input-form")


form.addEventListener("submit", (event) => {
    event.preventDefault()

    // get the header
    const header = document.getElementById("header")
    // Get user input
    const username = document.getElementById("input-text").value
    if (username) {
        header.innerText = "Hello " + username
        document.getElementById("input-text").value = '';
    }
})

const boxes = document.getElementsByClassName("box")

for (let i = 0; i < boxes.length; i++) {
    boxes[i].addEventListener("click", () => {
        boxes[i].style.backgroundColor = boxes[i].innerText
        boxes[i].style.color = "white"
    })
}