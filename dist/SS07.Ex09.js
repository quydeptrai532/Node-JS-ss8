function flatten1(arr) {
    let result = [];
    for (const item of arr) {
        if (Array.isArray(item)) {
            result = result.concat(flatten1(item));
        }
        else {
            result.push(item);
        }
    }
    return result;
}
console.log(flatten1([1, [2, [3, 4], 5], 6]));
