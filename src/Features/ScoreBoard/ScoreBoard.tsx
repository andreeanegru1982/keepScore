import { useState } from "react";

import "./ScoreBoard.css"

type Player = {
  id: number;
  name: string;
  score: number;
};

export function ScoreBoard() {
  const [playerName, setPlayerName] = useState("");
  const [players, setPlayers] = useState<Player[]>([]);
  const [pointsInput, setPointsInput] = useState<{ [key: number]: number }>({});

  function addPlayer() {
    const name = playerName.trim();
    if (!name) return;
    setPlayers((prev) => [...prev, { id: Date.now(), name, score: 0 }]);
    setPlayerName("");
  }

  function addPoints(id: number) {
    const points = pointsInput[id] || 0;
    setPlayers((prev) =>
      prev.map((p) => (p.id === id ? { ...p, score: p.score + points } : p))
    );
    setPointsInput((prev) => ({ ...prev, [id]: 0 })); // resetează inputul
  }

   function subtractPoints(id: number) {
    const points = pointsInput[id] || 0;
    setPlayers((prev) =>
      prev.map((p) => (p.id === id ? { ...p, score: p.score - points } : p))
    );
    setPointsInput((prev) => ({ ...prev, [id]: 0 })); // resetează inputul
  }

  return (
    <div className="scoreBoard">
      <h1>Tabela de scor</h1>

      <div className="addPlayer">
        <label htmlFor="player">Nume jucător:</label>
        <input
          id="player"
          type="text"
          value={playerName}
          onChange={(e) => setPlayerName(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              addPlayer();
            }
          }}
        />
        <button type="button" className="btn" onClick={addPlayer}>
          Adaugă
        </button>
      </div>

      <div className="playerList">
        {players.map((p) => (
          <div className="playerCard" key={p.id}>
            <h2><strong>{p.name}</strong></h2>
            <h2>Scor: {p.score}</h2>

            <div className="points">
              <label htmlFor={`points-${p.id}`}>Puncte:</label>
              <input
                type="number"
                id={`points-${p.id}`}
                value={pointsInput[p.id] || ""}
                onChange={(e) =>
                  setPointsInput((prev) => ({
                    ...prev,
                    [p.id]: Number(e.target.value),
                  }))
                }
              />
              <button type="button" className="btn" onClick={() => addPoints(p.id)}>
                Adaugă puncte
              </button>
              <button type="button" className="btn" onClick={() => subtractPoints(p.id)}>
                Scade puncte
              </button>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
}