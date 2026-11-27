/**
 * @param {number} n
 * @return {number}
 */
 function fib(n) {
    while(n>1){
        return fib(n-1) + fib(n-2);
    }
    return n;
};
