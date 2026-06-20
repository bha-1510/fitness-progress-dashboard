function calculateBMI() {

    let weight = document.getElementById("weight").value;
    let target = document.getElementById("targetWeight").value;
    let height = document.getElementById("height").value;

    let bmi = weight / ((height/100) * (height/100));

    document.getElementById("bmi").innerHTML = bmi.toFixed(1);
    let status = "";

if (bmi < 18.5) {
    status = "Underweight";
} else if (bmi < 25) {
    status = "Normal";
} else if (bmi < 30) {
    status = "Overweight";
} else {
    status = "Obese";
}

document.getElementById("status").innerHTML = status;
    document.getElementById("currentWeight").innerHTML = weight + " kg";
    document.getElementById("goalWeight").innerHTML = target + " kg";

    let progress = ((target / weight) * 100).toFixed(0);
    document.getElementById("progress").style.width = progress + "%";
}
function updateTime() {
    let now = new Date();
    document.getElementById("datetime").innerHTML =
    now.toLocaleString();
}

setInterval(updateTime, 1000);
updateTime();