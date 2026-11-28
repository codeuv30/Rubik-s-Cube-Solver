import { encodeUDSlice } from "../solver/phase1/coordinates/udSlice.js";

export function getUdSliceAndEncode(ep) {
    let array = [ep[8], ep[9], ep[10], ep[11]];
    let encode = encodeUDSlice(array);

    return encode;
}