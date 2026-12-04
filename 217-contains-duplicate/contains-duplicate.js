/**
 * @param {number[]} nums
 * @return {boolean}
 */
var containsDuplicate = function(nums) {
    // return nums.some((a, b) => b !== nums.indexOf(a));
    return new Set(nums).size !== nums.length;
};