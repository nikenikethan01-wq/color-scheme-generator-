import "./styles.css"

const colorBtn = document.querySelector(".color-btn")

colorBtn.addEventListener("click", () => {
  const colorPicker = document.getElementById("favcolor").value
  const colorType = document.querySelector("select").value
  const colorHex = colorPicker.toUpperCase().slice(1)
  fetch(`https://www.thecolorapi.com/scheme?hex=${colorHex}&mode=${colorType}`)
    .then((response) => response.json())
    .then((data) => {
      const hexCode = data.colors.map((item) => item.hex.value)
      const divContainers = document.querySelectorAll(".color-container")

      hexCode.forEach((hex, hexIndex) => {
        divContainers.forEach((div, divIndex) => {
          if (hexIndex === divIndex) {
            div.querySelector(".color").style.backgroundColor = hex
            div.querySelector(".hex").textContent = hex
          }
        })
      })
    })
})
