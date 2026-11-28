import { coPruningTable, eoPruningTable } from "../phase1/pruningTables/generatePruningTable.js"

export function getPhase1Heuristic(co, eo, udSlice) {
    let coUdCord = co * 495 + udSlice;
    let eoUdCord = eo * 495 + udSlice;

    let coUdDistance = coPruningTable[coUdCord];
    let eoUdDistance = eoPruningTable[eoUdCord];

    return (coUdDistance > eoUdDistance ? coUdDistance : eoUdDistance);
}