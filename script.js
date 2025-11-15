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

    let p1 = createPlayer("X");
    let p2 = createPlayer("O");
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

    const isTie = () => {return GameBoard.board.slice(1).every(cell => cell !== null)}

    const switchTurn = () => currentPlayer = currentPlayer === p1 ? p2 : p1;
    const getActivePlayer = () => currentPlayer;
    const placeMarker = (index) => GameBoard.setBoard(index, currentPlayer.marker);
    

    return { switchTurn, getActivePlayer, placeMarker, checkWin, isTie }
})();


const DisplayManager = (function() {

    let header = document.querySelector('.turn-header');
    let resetBtn = document.querySelector('.reset-btn');
    let playerXScore = document.querySelector('.player-x');
    let playerOScore = document.querySelector('.player-o');


    resetBtn.addEventListener('click', () => {
        DisplayManager.resetBoard();
        GameBoard.resetBoard();
    })

    let cells = document.querySelectorAll('.cell');

    const resetBoard = () => {
        cells.forEach(cell => {
            cell.innerHTML = '';
            cell.style.pointerEvents = 'auto'
        })

        header.innerHTML = `Player ${GameManager.getActivePlayer().marker} turn`;

        if (GameManager.getActivePlayer().marker === 'O') {
            GameManager.switchTurn();
            header.innerHTML = 'Player X turn';
        }

    }

    cells.forEach(cell => {
        cell.addEventListener('click', (event) => {
            let cellIndex = event.target.dataset.cellindex;

            cell.style.pointerEvents = 'none';

            if (GameManager.getActivePlayer().marker === 'X') {
                header.innerHTML = `Player O turn`;
            }
            else {
                header.innerHTML = `Player X turn`;
            }

            cell.innerHTML = GameManager.getActivePlayer().marker;
            GameBoard.setBoard(cellIndex, GameManager.getActivePlayer().marker);
            console.log(GameBoard.board)
            if (GameManager.checkWin()) {
                
                GameManager.getActivePlayer().addScore();

                cells.forEach(cell => {
                    cell.style.pointerEvents = 'none';
                })


                if (GameManager.getActivePlayer().marker === 'X') {
                    playerXScore.innerHTML = `Player X Score: ${GameManager.getActivePlayer().getScore()}`;
                    header.innerHTML = `Player X Wins`;
                }
                else {
                    header.innerHTML = `Player O Wins`;
                    playerOScore.innerHTML = `Player O Score: ${GameManager.getActivePlayer().getScore()}`;
                }

            }
            else if (GameManager.isTie()) {
                header.innerHTML = 'It is a tie'
            }
            GameManager.switchTurn();
        })
    })  

    return { resetBoard }

})();
