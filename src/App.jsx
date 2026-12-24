import { useState } from "react";

const WINNING_LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function getWinner(squares) {
  for (const [a, b, c] of WINNING_LINES) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return { player: squares[a], line: [a, b, c] };
    }
  }
  return null;
}

export default function App() {
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [nextPlayer, setNextPlayer] = useState("X");
  const [scores, setScores] = useState({ X: 0, O: 0, draws: 0 });
  const winner = getWinner(squares);
  const isDraw = !winner && squares.every(Boolean);
  const gameOver = Boolean(winner || isDraw);

  function playSquare(index) {
    if (squares[index] || gameOver) return;

    const nextSquares = [...squares];
    nextSquares[index] = nextPlayer;
    const result = getWinner(nextSquares);

    setSquares(nextSquares);
    if (result) {
      setScores((current) => ({ ...current, [result.player]: current[result.player] + 1 }));
    } else if (nextSquares.every(Boolean)) {
      setScores((current) => ({ ...current, draws: current.draws + 1 }));
    } else {
      setNextPlayer((current) => (current === "X" ? "O" : "X"));
    }
  }

  function resetRound() {
    setSquares(Array(9).fill(null));
    setNextPlayer("X");
  }

  function resetGame() {
    resetRound();
    setScores({ X: 0, O: 0, draws: 0 });
  }

  const status = winner
    ? `Player ${winner.player} wins!`
    : isDraw
      ? "It's a draw!"
      : `Player ${nextPlayer}'s turn`;

  return (
    <main className="page-shell">
      <header className="topbar">
        <a className="brand" href="#" aria-label="Tic Tac Toe home">
          <span className="brand-mark" aria-hidden="true">
            <span>×</span>
            <span>○</span>
          </span>
          <span>little games club</span>
        </a>
        <span className="topbar-note">A classic, freshly played</span>
      </header>

      <section className="game-layout" aria-label="Tic-tac-toe game">
        <div className="intro">
          <p className="eyebrow"><span className="eyebrow-dot" /> TWO PLAYER GAME</p>
          <h1>A little<br />friendly <span>battle.</span></h1>
          <p className="intro-copy">
            Take turns, make your mark, and get three in a row to win.
          </p>
          <div className="scoreboard" aria-label="Score">
            <div className={`score-card score-x ${!gameOver && nextPlayer === "X" ? "is-active" : ""}`}>
              <span className="score-symbol">×</span>
              <span className="score-label">PLAYER X</span>
              <strong>{scores.X}</strong>
            </div>
            <div className="score-card score-draw">
              <span className="score-label">DRAWS</span>
              <strong>{scores.draws}</strong>
            </div>
            <div className={`score-card score-o ${!gameOver && nextPlayer === "O" ? "is-active" : ""}`}>
              <span className="score-symbol">○</span>
              <span className="score-label">PLAYER O</span>
              <strong>{scores.O}</strong>
            </div>
          </div>
        </div>

        <div className="game-card">
          <div className="game-card-top">
            <div>
              <p className="round-label">THE PLAYING BOARD</p>
              <h2>Round in progress</h2>
            </div>
            <span className="round-number">01</span>
          </div>

          <div className={`turn-banner ${gameOver ? "turn-banner-over" : ""}`} role="status" aria-live="polite">
            <span className={`turn-icon ${winner ? `mark-${winner.player.toLowerCase()}` : ""}`}>
              {winner ? (winner.player === "X" ? "×" : "○") : isDraw ? "—" : (nextPlayer === "X" ? "×" : "○")}
            </span>
            <span>{status}</span>
            {winner && <span className="winner-sparkle" aria-hidden="true">✦</span>}
          </div>

          <div className="board" role="group" aria-label="Tic-tac-toe board">
            {squares.map((value, index) => {
              const isWinningSquare = winner?.line.includes(index);
              return (
                <button
                  className={`square ${value ? `mark-${value.toLowerCase()}` : ""} ${isWinningSquare ? "is-winning" : ""}`}
                  key={index}
                  type="button"
                  aria-label={`Square ${index + 1}${value ? `, ${value}` : ", empty"}`}
                  aria-pressed={Boolean(value)}
                  disabled={Boolean(value) || gameOver}
                  onClick={() => playSquare(index)}
                >
                  {value === "X" ? <span aria-hidden="true">×</span> : value === "O" ? <span aria-hidden="true">○</span> : null}
                </button>
              );
            })}
          </div>

          <div className="game-actions">
            <button className="primary-button" type="button" onClick={resetRound}>
              {gameOver ? "Play again" : "Restart round"} <span aria-hidden="true">↗</span>
            </button>
            <button className="text-button" type="button" onClick={resetGame}>Reset score</button>
          </div>
        </div>
      </section>

      <footer className="footer">
        <span>GOOD GAMES, GOOD COMPANY.</span>
        <span>Made for one more round <span className="heart" aria-hidden="true">♥</span></span>
      </footer>
    </main>
  );
}
