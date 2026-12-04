/**
 * @param {string} jewels
 * @param {string} stones
 * @return {number}
 */
var numJewelsInStones = function(jewels, stones) {
    const jewels_list = jewels.split("");
    const stones_list = stones.split("");
    let total = 0;
    for(let i=0; i<jewels_list.length;i++){
        total += (stones_list.filter((a)=>jewels_list[i]==a)).length
    }
    return total;
};