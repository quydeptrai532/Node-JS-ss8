function firstDivisibleByTwo<T extends number>(arr: T[]): T | undefined {
    return arr.find(item => item % 2 === 0)
}

console.log(firstDivisibleByTwo([1, 3, 5, 8, 11])) 
console.log(firstDivisibleByTwo([1, 3, 5, 7])) 
