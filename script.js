const resetButton = document.getElementById("resetGame");
let counter = 0;

const allCells = document.querySelectorAll(".cell");

resetButton.addEventListener("click",()=>{
    allCells.forEach(cell => {
        cell.innerHTML = "";
        cell.disabled = false;
        cell.style.backgroundColor = "pink";
    });
    counter = 0;
})

function disableButtons(){
    allCells.forEach(cell => {
        cell.disabled = true;
    })
}

//odd = O
//even = X

function assignValue(cell){
    const currentCell = document.getElementById(cell);
    if (counter % 2 === 0){
        currentCell.innerHTML = "X";
    }
    else{
        currentCell.innerHTML = "O";
    }
    counter++;
    currentCell.disabled = true;
    currentCell.style.border = "black solid 2px";
    currentCell.style.fontSize = "50px";
    currentCell.style.fontWeight = "bold";
    currentCell.style.color = "black";

    if (counter >= 5){
        setTimeout(() => {
            const result = checkWinner();
            if (!result && counter === 9){
                alert("Anyone wins!");
            }
        }, 15);
    }
}

function checkWinner(){
    const c = Array.from(allCells).map(cell => cell.innerHTML);

    // Horizontal Wins
    if (c[0] !== "" && c[0] === c[1] && c[1] === c[2]) {
        declareWinner([allCells[0], allCells[1], allCells[2]], c[0]);
        return true;
    }
    if (c[3] !== "" && c[3] === c[4] && c[4] === c[5]) {
        declareWinner([allCells[3], allCells[4], allCells[5]], c[3]);
        return true;
    }
    if (c[6] !== "" && c[6] === c[7] && c[7] === c[8]) {
        declareWinner([allCells[6], allCells[7], allCells[8]], c[6]);
        return true;
    }

    // Vertical Wins
    if (c[0] !== "" && c[0] === c[3] && c[3] === c[6]) {
        declareWinner([allCells[0], allCells[3], allCells[6]], c[0]);
        return true;
    }
    if (c[1] !== "" && c[1] === c[4] && c[4] === c[7]) {
        declareWinner([allCells[1], allCells[4], allCells[7]], c[1]);
        return true;
    }
    if (c[2] !== "" && c[2] === c[5] && c[5] === c[8]) {
        declareWinner([allCells[2], allCells[5], allCells[8]], c[2]);
        return true;
    }

    // Diagonal Wins
    if (c[0] !== "" && c[0] === c[4] && c[4] === c[8]) {
        declareWinner([allCells[0], allCells[4], allCells[8]], c[0]);
        return true;
    }
    if (c[2] !== "" && c[2] === c[4] && c[4] === c[6]) {
        declareWinner([allCells[2], allCells[4], allCells[6]], c[2]);
        return true;
    }
    return false;
}

function declareWinner(cells, winnerSymbol){
    disableButtons();
    cells.forEach(cell => {
        cell.style.backgroundColor = "lightgreen";
    });
    setTimeout(() => {
        alert("The winner is: " + winnerSymbol);
    },20);
}
