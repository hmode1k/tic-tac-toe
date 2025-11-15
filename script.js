function createPlayer(name, marker) {
    let score = 0;

    const addScore = () => score++;
    const resetScore = () => score = 0;
    const getScore = () => score;

    return { name, marker, addScore, resetScore, getScore }
}


let board = Array(9).fill(null);

let p1 = createPlayer('jason', "x");
let p2 = createPlayer('hmode', "o");
let currentPlayer = p1;

function playRound() {

    let cell = prompt(`Player ${currentPlayer.marker} pls chose a pos`)
    board[cell] = currentPlayer.marker;
    currentPlayer = currentPlayer === p1 ? p2 : p1;

};

function checkWin() {
    const winCons = [
        [1, 2, 3], [4, 5, 6], [7, 8 ,9],
        [1, 4, 7], [2, 5, 8], [3, 6, 9],
        [1, 5, 9], [3, 5, 7]
    ]

    return winCons.some((combo) => 
         combo.every((index) => board[index] === currentPlayer.marker)
    );

}

for (let i = 0; i < board.length; i++) {
    playRound();

    if (checkWin()) {
        console.log(`Player ${currentPlayer.marker} wins`);
        currentPlayer.addScore();
        break;
    }
}

