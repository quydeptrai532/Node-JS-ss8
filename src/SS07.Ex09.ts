function flatten1<T>(arr: any[]): T[] {
    let result: T[] = []
    for (const item of arr) {
        if (Array.isArray(item)) {
            result = result.concat(flatten1<T>(item))
        } else {
            result.push(item)
        }
    }
    return result
}

console.log(flatten1<number>([1, [2, [3, 4], 5], 6]))
