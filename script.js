const hai = document.getElementById("hai");
const score = document.getElementById("score");
const popSound = new Audio("แหลมใหญ่4.m4a");
const highScoreText = document.getElementById("high-score");
popSound.load();

let point = 0;

let highScore = Number(localStorage.getItem("highScore")) || 0;

highScoreText.textContent = "High Score: " + highScore;

hai.addEventListener("click", function()
{
    /*popSound.currentTime = 0;*/
    popSound.play();

    showPlusOne();

    point++;
    score.textContent = "score: " + point;

    if (point > highScore) {

        highScore = point;
        localStorage.setItem("highScore", highScore);
        highScoreText.textContent = "High Score: " + highScore;
    }

    hai.src = "jinhai3.jpg";

    setTimeout(function(){
    hai.src = "jinhai1.jpg";
    }, 200);
    
});

function showPlusOne() {

    const plus = document.createElement("div");

    plus.textContent = "+1";
    plus.className = "plus-one";

    document.body.appendChild(plus);

    setTimeout(function () {
        plus.remove();
    } ,500);
}