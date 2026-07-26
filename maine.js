let calculator = document.getElementById("calculator");
let calac = document.getElementById("calac");

calculator.addEventListener("click", (e) => {
    if (e.target.nodeName === "BUTTON") {

        let value = e.target.textContent.trim();

        switch (value) {
            case "AC":
                clearCalac();
                break;

            case "DEL":
                deletcalac();
                break;

            case "=":
                resultcalac();
                break;

            default:
                addCalac(value);
        }
    }
});

function clearCalac() {
    calac.value = "";
}

function addCalac(value) {
    calac.value += value;
}

function deletcalac() {
    calac.value = calac.value.slice(0, -1);
}

function resultcalac() {
    try {
        calac.value = math.evaluate(calac.value);
    } catch {
        calac.value = "Error";
    }
}
