const removeFromArray = function(arr, ...args) {
    let newArray=[];
    arr.forEach(element => {
        if(!args.includes(element)){
            newArray.push(element);   
        }
    });
    return newArray;


 // return arr.filter(val => !args.includes(val));
};

// Do not edit below this line
module.exports = removeFromArray;
