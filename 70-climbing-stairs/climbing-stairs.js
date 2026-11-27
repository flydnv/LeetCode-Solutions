/**
 * @param {number} n
 * @return {number}
 */
function climbStairs(n) {
    if (n <= 2) {
        return n;
    }

    let ikiEvvel = 1; // n = 1
    let birEvvel = 2; // n = 2

    for (let i = 3; i <= n; i++) {
        let cari = birEvvel + ikiEvvel;
        ikiEvvel = birEvvel;
        birEvvel = cari;
    }

    return birEvvel;
}