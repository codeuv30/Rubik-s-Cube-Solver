import { cpSpPruningTable, epSpPruningTable } from "../phase2/pruningTables/generatePruningTables.js";

export function heuristic(cp, ep, sp) {
    let cpSp = cp * 24 + sp;
    let epSp = ep * 24 + sp;

    let cpSpDistance = cpSpPruningTable[cpSp];
    let epSpDistance = epSpPruningTable[epSp];

    return cpSpDistance > epSpDistance ? cpSpDistance : epSpDistance;
}