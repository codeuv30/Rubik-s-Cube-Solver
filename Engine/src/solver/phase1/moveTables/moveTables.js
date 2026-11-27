import { moveOrder, phase2MoveOrder } from "../moveTables/moveOrder.js"
import { decodeCornerPermutation, encodeCornerPermutation } from "../coordinates/cornerPermutation.js"
import { decodeEdgePermutation, encodeEdgePermutation } from "../coordinates/edgePermutation.js";
import { applyMoves } from "../../../cube/moves/applyMove.js";
import { decodeSlicePermutation, encodeSlicePermutation } from "../coordinates/slicePermutation.js";
import { decodeCornerOrientation, encodeCornerOrientation } from "../coordinates/cornerOrientation.js";
import { decodeEdgeOrientation, encodeEdgeOrientation } from "../coordinates/edgeOrientaition.js";
import { decodeUDSlice, encodeUDSlice } from "../coordinates/udSlice.js";

// Permutation Move Tables

export const cpMoveTable = Array.from({ length: 40320 }, () => Array.from({ length: 10 }));

for(let i = 0; i < cpMoveTable.length; i++) {
    let cp = decodeCornerPermutation(i);

    for(let j = 0; j < cpMoveTable[i].length; j++) {

        let moveName = phase2MoveOrder[j];
        
        const tempCube = {
            cp: cp,
            co: [0, 0, 0, 0, 0, 0, 0, 0],
            ep: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
            eo: Array(12).fill(0)
        };

        let cubeState = applyMoves(tempCube, moveName);
        let change = encodeCornerPermutation(cubeState.cp);

        cpMoveTable[i][j] = change;
    }

}

export const epMoveTable = Array.from({ length: 40320 }, () => Array.from({ length: 10 }));

for(let i = 0; i < epMoveTable.length; i++) {
    let ep = decodeEdgePermutation(i);

    for(let j = 0; j < epMoveTable[i].length; j++) {

        let moveName = phase2MoveOrder[j];
        
        const tempCube = {
            cp: [0, 1, 2, 3, 4, 5, 6, 7],
            co: [0, 0, 0, 0, 0, 0, 0, 0],
            ep: [...ep, 8, 9, 10, 11],
            eo: Array(12).fill(0)
        };

        let cubeState = applyMoves(tempCube, moveName);
        let change = encodeEdgePermutation(cubeState.ep.slice(0, 8));

        epMoveTable[i][j] = change;
    }

}

export const spMoveTable = Array.from({ length: 24 }, () => Array.from({ length: 10 }));

for(let i = 0; i < spMoveTable.length; i++) {
    let sp = decodeSlicePermutation(i);

    for(let j = 0; j < spMoveTable[i].length; j++) {

        let moveName = phase2MoveOrder[j];
        
        const tempCube = {
            cp: [0, 1, 2, 3, 4, 5, 6, 7],
            co: [0, 0, 0, 0, 0, 0, 0, 0],
            ep: [0, 1, 2, 3, 4, 5, 6, 7, ...sp],
            eo: Array(12).fill(0)
        };

        let cubeState = applyMoves(tempCube, moveName);
        let change = encodeSlicePermutation(cubeState.ep.slice(8, 12));

        spMoveTable[i][j] = change;
    }

}

// Orientaition Move Tables

export const coMoveTable = Array.from({ length: 2187 }, () => Array.from({ length: 18 }));

for(let i = 0; i < coMoveTable.length; i++) {
    let co = decodeCornerOrientation(i);

    for(let j = 0; j < coMoveTable[i].length; j++) {

        let moveName = moveOrder[j];
        
        const tempCube = {
            cp: [0, 1, 2, 3, 4, 5, 6, 7],
            co: co,
            ep: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
            eo: Array(12).fill(0)
        };

        let cubeState = applyMoves(tempCube, moveName);
        let change = encodeCornerOrientation(cubeState.co);

        coMoveTable[i][j] = change;
    }

}

export const eoMoveTable = Array.from({ length: 2048 }, () => Array.from({ length: 18 }));

for(let i = 0; i < eoMoveTable.length; i++) {
    let eo = decodeEdgeOrientation(i);

    for(let j = 0; j < eoMoveTable[i].length; j++) {

        let moveName = moveOrder[j];
        
        const tempCube = {
            cp: [0, 1, 2, 3, 4, 5, 6, 7],
            co: [0, 0, 0, 0, 0, 0, 0, 0],
            ep: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
            eo: eo
        };

        let cubeState = applyMoves(tempCube, moveName);
        let change = encodeEdgeOrientation(cubeState.eo);

        eoMoveTable[i][j] = change;
    }

}

export const udSliceMoveTable = Array.from({ length: 495 }, () => Array.from({ length: 18 }));

for (let state = 0; state < udSliceMoveTable.length; state++) {

    // state (0-494) → 4 positions jahan slice edges hain
    let slicePositions = decodeUDSlice(state);

    // ep array banao — slice positions pe 8,9,10,11; baaki pe 0..7
    let ep = new Array(12);
    let nextSliceEdge = 8;
    let nextNormalEdge = 0;

    for (let pos = 0; pos < 12; pos++) {
        if (slicePositions.includes(pos)) {
            ep[pos] = nextSliceEdge++;
        } else {
            ep[pos] = nextNormalEdge++;
        }
    }

    // Har move apply karo
    for (let move = 0; move < 18; move++) {

        let tempCube = {
            cp: [0, 1, 2, 3, 4, 5, 6, 7],
            co: [0, 0, 0, 0, 0, 0, 0, 0],
            ep: [...ep],
            eo: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
        };

        let change = applyMoves(tempCube, moveOrder[move]);

        // Naye positions dhundo — kin positions pe slice edges (>= 8) hain
        let newSlicePositions = [];
        for (let pos = 0; pos < 12; pos++) {
            if (change.ep[pos] >= 8) {
                newSlicePositions.push(pos);
            }
        }

        // Encode aur store karo
        udSliceMoveTable[state][move] = encodeUDSlice(change.ep);
    }
}