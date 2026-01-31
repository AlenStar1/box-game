let score = 0;

let box = document.getElementById("box");
let scoreText = document.getElementById("score");
let resetBtn = document.getElementById("reset");

let colors = ['red', 'blue', 'green', 'yellow', 'pink', 'purple', 'orange'];

box.onclick = function (){
    score++;
    scoreText.innerText = score;

    
}