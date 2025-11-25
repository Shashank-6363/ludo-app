import { useState } from "react";
import bg from "../assets/bg.jpg";
import board from "../assets/board.svg";

// IMPORT ALL DICE IMAGES
import dice1 from "../assets/dice/1.svg";
import dice2 from "../assets/dice/2.svg";
import dice3 from "../assets/dice/3.svg";
import dice4 from "../assets/dice/4.svg";
import dice5 from "../assets/dice/5.svg";
import dice6 from "../assets/dice/6.svg";

import "./LudoUI.css";

const diceImages = {
  1: dice1,
  2: dice2,
  3: dice3,
  4: dice4,
  5: dice5,
  6: dice6,
};

function LudoUI() {
  const [roll, setRoll] = useState(1);

  const rollDice = () => {
    const value = Math.floor(Math.random() * 6) + 1;
    setRoll(value);
  };

  return (
    <div className="ludo-bg">
      {/* Board */}
      <div className="board-container">
        <img src={board} alt="ludo-board" className="board" />
      </div>

      {/* Dice Button */}
      <button className="dice-btn" onClick={rollDice}>
        <img
          src={diceImages[roll]}
          alt="dice"
          className="dice-img"
        />
      </button>
    </div>
  );
}

export default LudoUI;
