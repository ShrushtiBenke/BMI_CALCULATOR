const heightInput = document.querySelector("#height-input");
const weightInput = document.querySelector("#weight-input");
const inputSection = document.querySelector(".input-section");
const calculateBtn = document.querySelector("#button");

const bmiResult = document.querySelector("#bmi-value");
const bmiStatus = document.querySelector("#bmi-status");
const resultSection = document.querySelector(".result-section");
const guideSection = document.querySelector(".guide-section");

const retryContainer = document.querySelector(".retry-container");
const retryBtn = document.querySelector("#retry-btn");

const graphIndicator = document.querySelector(".graph-indicator");
const graphValue = document.querySelector("#graph-value");
const graphContainer = document.querySelector(".graph-container");

calculateBtn.addEventListener("click", function (){
    const height = Number(heightInput.value);
    const weight = Number(weightInput.value);

    if(height <= 0 || weight <= 0){
        alert("Please enter vaild height and weight.");
        return;
    }
    inputSection.style.display = "none";
    graphContainer.style.display = "none";

    bmiResult.textContent = "Calculating...";
    bmiStatus.textContent = "";

    let dots = "";
    const loadingAnimation = setInterval(() => {
        if(dots === "..."){
            dots = "";
        }
        dots += ".";
        bmiResult.textContent = "Calculating" + dots;
    }, 300);

    setTimeout(() => {
        clearInterval(loadingAnimation);
        
        const heightInMeters = height / 100;
        const bmi = weight / (heightInMeters ** 2);
        
        bmiResult.textContent = bmi.toFixed(2);
        graphValue.textContent = bmi.toFixed(2);

        if(bmi < 18.6){
            bmiStatus.textContent = "Underweight";
            bmiStatus.style.color = "#e67e22";
        }
        else if(bmi < 24.9){
            bmiStatus.textContent = "Normal weight";
            bmiStatus.style.color = "#27ae60";
        }
        else{
            bmiStatus.textContent = "Overweight";
            bmiStatus.style.color = "#e74c3c";
        }

        let position = ((bmi - 10) / 30) * 100;

        if(position > 95){
            position = 95;
        }
        else if(position < 0){
            position = 0;
        }
        graphIndicator.style.left = `${position}%`;

        graphContainer.style.display = "block";
        guideSection.style.display = "flex";
        retryContainer.style.display = "flex";
    }, 1000);
    resultSection.style.display = "flex";
});

retryBtn.addEventListener("click", function(){

    heightInput.value = "";
    weightInput.value = "";

    bmiResult.textContent = "";
    bmiStatus.textContent = "";

    graphValue.textContent = "";
    graphIndicator.style.left = "0%";

    retryContainer.style.display = "none";
    resultSection.style.display = "none";
    guideSection.style.display = "none";
    inputSection.style.display = "block";
    graphContainer.style.display = "none";

    heightInput.focus();

});
