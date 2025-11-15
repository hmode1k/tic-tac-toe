function createPlayer(marker) {
    let score = 0;

    const addScore = () => score++;
    const resetScore = () => score = 0;
    const getScore = () => score;

    return { marker, addScore, resetScore, getScore }
}


const GameBoard = (function() {

    let board = Array(10).fill(null);

    const resetBoard = () => board.fill(null);

    const setBoard = (index, marker) => board[index] = marker;
    
    return { board, setBoard, resetBoard }
})();


const GameManager = (function() {

    let p1 = createPlayer("x");
    let p2 = createPlayer("o");
    let currentPlayer = p1;

    const checkWin = () => {
        const winCons = [
        [1, 2, 3], [4, 5, 6], [7, 8 ,9],
        [1, 4, 7], [2, 5, 8], [3, 6, 9],
        [1, 5, 9], [3, 5, 7]
        ]

        return winCons.some((combo) => 
                combo.every((index) => GameBoard.board[index] === currentPlayer.marker)
        );
    };

    const switchTurn = () => currentPlayer = currentPlayer === p1 ? p2 : p1;
    const getActivePlayer = () => currentPlayer;
    const placeMarker = (index) => GameBoard.setBoard(index, currentPlayer.marker);

    return { p1, p2, switchTurn, getActivePlayer, placeMarker, checkWin }
})();


const DisplayManager = (function() {

    let header = document.querySelector('.turn-header');
    let resetBtn = document.querySelector('.reset-btn');
    let playerXScore = document.querySelector('.player-x');
    let playerOScore = document.querySelector('.player-o');

    let cells = document.querySelectorAll('.cell');

    const resetBoard = () => {
        cells.forEach(cell => {
            cell.innerHTML = '';
        })
    }

    cells.forEach(cell => {
        cell.addEventListener('click', (event) => {
            let cellIndex = event.target.dataset.cellindex;
            cell.innerHTML = GameManager.getActivePlayer().marker;
            GameBoard.setBoard(cellIndex, GameManager.getActivePlayer().marker);
            console.log(GameBoard.board)
            if (GameManager.checkWin()) {
                console.log('clicked')
                header.innerHTML = `Player 
                ${GameManager.getActivePlayer().marker} Wins`
                DisplayManager.resetBoard();
                GameBoard.resetBoard();
                GameManager.getActivePlayer().addScore();

                if (GameManager.getActivePlayer().marker === 'x') {
                    playerXScore.innerHTML = `Player X Score: ${GameManager.getActivePlayer().getScore()}`;
                }
                else {
                    playerOScore.innerHTML = `Player O Score: ${GameManager.getActivePlayer().getScore()}`;
                }

            }
            GameManager.switchTurn();
        })
    })  

    return { resetBoard }

})();
