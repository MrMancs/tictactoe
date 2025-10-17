import React, { Fragment, use, useState } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './App.css'; // with custom childish styles

function TicTacToe() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [nextPlayer, setNextPlayer] = useState('X');
  const [winner, setWinner] = useState(null);
  const [totalResult, setTotalResult] = useState([]);

  const postResult = async (result) => {
    // TODO - implement backend POST
    await fetch('http://localhost:3333/api/result', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ result })
    });

    await fetch("http://localhost:3333/api/results")
    .then(async res => {
      let data = await res.json()
      setTotalResult(data)
    })
    .catch(console.warn)
    .finally()
  };
  // TODO - implement backend GET: query previous match results

  const calculateWinner = function(board) {
    var win = false

    for(var i = 0; i < 3; i++){
      if(board[i*3] && board[i*3] == board[i*3+1] && board[i*3] == board[i*3+2] && board[i*3+1] == board[i*3+2]){
        return win = true
      }

      if(board[i] && board[i] == board[i+3] && board[i] == board[i+6] && board[i+3] == board[i+6]){
        return win = true
      }
    }

    if(board[0] && board[0] == board[4] && board[0] == board[8] && board[4] == board[8]){
      return win = true
    }

    if(board[2] && board[2] == board[4] && board[2] == board[6] && board[4] == board[6]){
      return win = true
    }
  }

  const handleClick = (idx) => {
    if (board[idx] || winner) return;
    const newBoard = board.slice();
    newBoard[idx] = nextPlayer;
    
    setBoard(newBoard);
    const win = calculateWinner(newBoard);
    if (win) {
      setWinner(win);
      toast.success(`${nextPlayer} wins!`);
      postResult(`${nextPlayer} wins`);
    } else if (!newBoard.includes(null)) {
      toast.warn('Draw!');
      postResult('Draw');
    }
    setNextPlayer(nextPlayer=="X" ? "O" : "X" );
  };

  const handleRestart = () => { 
    setBoard(Array(9).fill(null))
    setWinner(false)
    setNextPlayer("X")
    toast.warn("Game resetted!", {
      autoClose: 1000
    })
  };

  const handleSurrender = () => {
    if (!winner) {
      setBoard(Array(9).fill(null))
      setNextPlayer("X")
      toast.error("Opponent wins by surrender!", {
        autoClose: 2000
      })
    }
  };

return (
  <div className="gameContainer">
    <h1>TicTacToe!</h1>
    <div className="grid">
      {
        [0,1,2].map(row => (
          <div className="board-row" key={row}>
            {[0,1,2].map(col => {
              const idx = row * 3 + col
              return (
                <Fragment key={idx} >
                  <button
                    className="square" 
                    onClick={() => handleClick(idx)}

                  >
                    {board?.idx ?? board[idx]}
                  </button>
                </Fragment>
              );
            })}
          </div>
        ))
      }
    </div>
    <div className="controls">
      <button onClick={handleRestart}>Restart</button>
      <button onClick={handleSurrender}>Surrender</button>
    </div>
    <div>
      {totalResult.map((row, idx) => <p
        key={idx}>
          {row}
      </p>)}
    </div>
    {<ToastContainer position="top-center" />}
  </div>
);
}

export default TicTacToe;