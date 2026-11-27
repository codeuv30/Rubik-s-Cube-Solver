export function generateScramble(length) {
    const moves = ["U", "U'", "U2", "D", "D'", "D2", "L", "L'", "L2", "R", "R'", "R2", "F", "F'", "F2", "B", "B'", "B2"];
    let scramble = [];
    let lastMove = null;

    for (let i = 0; i < length; i++) {
        let moveNumber = Math.floor(Math.random() * moves.length);
        let move = moves[moveNumber];

        if(lastMove && lastMove[0] === move[0]) {
            i--;
            continue;
        }

        scramble.push(move);
        lastMove = move;
    }

    return scramble.join(" ");
}