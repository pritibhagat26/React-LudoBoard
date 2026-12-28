
import { useState } from "react";

export default function LudoBoard() {
    let [moves, setMoves] = useState({
        blue: 0,
        red: 0,
        yellow: 0,
        green: 0
    });
        
        // let[blueMoves, setBlueMoves] = useState(0);
        // let[redMoves, setRedMoves] = useState(0);
        // let[yellowMoves, setYellowMoves] = useState(0);
        // let[greenMoves, setgreenMoves] = useState(0);


    let updateBlue = () => {
        console.log(`moves.blue = ${moves.blue}`);

        setMoves((prevMoves) => {
            return {
                ...prevMoves, blue: prevMoves.blue + 1  //spread = copy of the original object
            };
        });
    };

    let updateGreen = () => {
        console.log(`moves.green = ${moves.green}`);

        setMoves((prevMoves) => {
            return {
                ...prevMoves, green: prevMoves.green + 1  //spread = copy of the original object
            };
        });
    };

    let updateRed = () =>{
        console.log(`moves.red = $(moves.red)`);
        setMoves((prevMoves) => {
            return{...prevMoves, red: prevMoves.red +1};
        });
    };

    let updateYellow = () => {
        console.log(`moves.yellow = ${moves.yellow}`);
        setMoves((prevMoves) => {
            return {
                ...prevMoves, yellow: prevMoves.yellow + 1
            };
        });
    }


    return (
        <div>
            <p>Game Begins</p>

            <div className="finalBoard">
                <p>Blue Moves = {moves.blue}</p>
                <button
                    style={{ backgroundColor: "blue", color: "black" }}
                    onClick={updateBlue}
                >
                    +1
                </button>

                <p>Yellow Moves = {moves.yellow}</p>
                <button style={{ backgroundColor: "yellow", color: "black" }}
                        onClick={updateYellow}>
                    +1
                </button>

                <p>Green Moves = {moves.green}</p>
                <button style={{ backgroundColor: "green", color: "black" }}
                        onClick={updateGreen}>
                    +1
                </button>

                <p>Red Moves = {moves.red}</p>
                <button style={{ backgroundColor: "red", color: "black" }}
                        onClick={updateRed}>
                    +1
                </button>
            </div>
        </div>
    );
}
