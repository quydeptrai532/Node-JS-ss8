function longestUniqueWord<T extends string>(sentence: T): string | undefined {
    const words = sentence.split(" ")
    let longest: string | undefined = undefined

    for (const word of words) {
        const chars = new Set(word)
        if (chars.size === word.length) {
            if (!longest || word.length > longest.length) {
                longest = word
            }
        }
    }

    return longest
}

const input = "hello world apple banana orange pumpkin cucumber"
console.log(longestUniqueWord(input))  
