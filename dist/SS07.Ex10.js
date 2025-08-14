function longestUniqueWord(sentence) {
    const words = sentence.split(" ");
    let longest = undefined;
    for (const word of words) {
        const chars = new Set(word);
        if (chars.size === word.length) {
            if (!longest || word.length > longest.length) {
                longest = word;
            }
        }
    }
    return longest;
}
const input = "hello world apple banana orange pumpkin cucumber";
console.log(longestUniqueWord(input));
