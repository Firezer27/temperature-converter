const input = document.getElementById("temperature").value;

const convertButton = document.getElementById("convert-btn");

convertButton.addEventListener("click", () => {
  const unit = document.querySelector('input[name="temp-type"]:checked');
  if (unit.value === "C") {
    // calculate fahreniet
    //calculate kelvin
  } else if (unit.value === "F") {
    //calculate celsius
    //calculate kelvin
  } else if (unit.value === "K") {
    // calculate celsius
    //calculate fahreneit
  } else {
    console.log("not selected");
  }
});
