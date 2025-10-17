import React, { Fragment, useState } from 'react';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './App.css'; // with custom childish styles

function TicTacToe() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [nextPlayer, setNextPlayer] = useState('X');
  const [winner, setWinner] = useState(null);

  const reset = () => toast.warn("Game resetted!", {
    autoClose: 1000
  })

  const surrender = () => toast.error("Opponent wins by surrender!", {
    autoClose: 2000
  })

  const postResult = async (result) => {
    // TODO - implement backend POST
    await fetch('/api/result', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ result })
    });
  };
  // TODO - implement backend GET: query previous match results

  const calculateWinner = function(board) {
    var win = false

    
  }

  const handleClick = (idx) => {
    if (board[idx] || winner) return;
    const newBoard = board.slice();
    newBoard[idx] = nextPlayer;
    
    setBoard(newBoard);
    setNextPlayer(nextPlayer=="X" ? "O" : "X" );
    const win = calculateWinner(newBoard);
    if (win) {
      setWinner(win);
      toast(`${win} wins!`);
      postResult(`${win} wins`);
    } else if (!newBoard.includes(null)) {
      toast('Draw!');
      postResult('Draw');
    }
  };

  const handleRestart = () => {/* TODO */};

  const handleSurrender = () => {
    if (!winner) {/* TODO */}
  };

return (
  <div className="gameContainer">
    <h1>TicTacToe!</h1>
    <div className="grid">
      {
        [0,1,2].map(row => (
          <div className="board-row" key={row}>
            {[0,1,2].map(col => {
              const idx = row * 3 + col // TODO - recalculate button address index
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
      <button onClick={reset}>Restart</button>
      <button onClick={surrender}>Surrender</button>
    </div>
    {<ToastContainer position="top-center" />}
  </div>
);
}

export default TicTacToe;
