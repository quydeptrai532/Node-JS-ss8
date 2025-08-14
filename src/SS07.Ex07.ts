function flatten<T>(arr: T[][]): T[] {
    return arr.reduce((acc, cur) => acc.concat(cur), [])
}

console.log(flatten([[1, 2], [3, 4], [5]]))        
console.log(flatten([["a", "b"], ["c"], ["d", "e"]])) 
console.log(flatten([[true], [false, true]]))       
