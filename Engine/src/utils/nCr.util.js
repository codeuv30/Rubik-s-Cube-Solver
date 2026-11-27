export function nCr(n, r) {

    if (n < r) return 0;

    let ans = (factorial(n) / ((factorial(r)) * (factorial(n - r))));

    return Math.floor(ans);

}

export function factorial(num) {
    if(num == 0 || num == 1) {
        return 1;
    }

    for(let i = num - 1; i >= 1; i--) {
        num *= i;
    }

    return num;
}