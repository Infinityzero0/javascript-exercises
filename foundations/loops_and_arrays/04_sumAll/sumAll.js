const sumAll = function(a,b) {

    if(a<0 || b<0 || typeof a !== "number" || typeof b !== "number" || !Number.isInteger(a) || !Number.isInteger(b)){
        return 'ERROR';
    }
    let start = a<b?a:b;
    let end = a>b?a:b;
    let sum = 0;
    for(let i=start; i<=end; i++){
        sum+=i;
    }
    return sum;

};

// Do not edit below this line
module.exports = sumAll;
