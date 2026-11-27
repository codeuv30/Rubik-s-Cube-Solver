import { nCr } from '../../../utils/nCr.util.js';

export function encodeUDSlice(ep) {
    let FR = null;
    let FL = null;
    let BR = null;
    let BL = null;

    for(let i = 0; i < ep.length; i++) {
        if(ep[i] === 8) {
            FR = i;
        }

        if(ep[i] === 9) {
            FL = i;
        }

        if(ep[i] === 10) {
            BL = i;
        }

        if(ep[i] === 11) {
            BR = i;
        }
    }

    const middleSlice  = [FR, FL, BL, BR].sort((a, b) => a - b);
    let rank = 0;

    middleSlice.forEach((value, index) => {
        rank += nCr(value, index + 1);
    });

    return rank;
}

export function decodeUDSlice(encodedNumber) {
    if(encodedNumber < 0 || encodedNumber >= 495) {
        throw new Error("Encoded number out of valid range for slice orientation.");
    }

    if(!Number.isInteger(encodedNumber) || isNaN(encodedNumber) || !isFinite(encodedNumber)) {
        throw new Error("Invalid encoded number for slice orientation.");
    }

    let decodedSliceOrientation = [];

    let minimum = 3;
    let maximum = 11;
    
    for(let i = 4; i > 0; i--) {
        for(let j = maximum; j >= minimum; j--) {
            let value = nCr(j, i);
            if(value <= encodedNumber) {
                maximum = j - 1;
                minimum--;
                decodedSliceOrientation.push(j);
                encodedNumber -= value;
                break;
            }
        }
    }

    return decodedSliceOrientation.sort((a, b) => a-b);
}

export function createEpFromSlicePositions(slicePositions) {
    let array = Array.from({ length: 12 });
    let middleSlice = [8, 9, 10, 11];
    let counter = 0;
    
    for(let i = 0; i < slicePositions.length; i++) {
        array[slicePositions[i]] = middleSlice[i];
    }

    for(let i = 0; i < 12; i++) {
        if(middleSlice.includes(array[i])) continue;
        array[i] = counter;
        counter++;
    }

    return array;
}