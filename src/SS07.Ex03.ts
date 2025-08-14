function reverseArray<T>(arr: T[]): T[] {
    return arr.slice().reverse(); 
}


console.log(reverseArray([1, 2, 3, 4]));        
console.log(reverseArray(["a", "b", "c"]));       
console.log(reverseArray([true, false, true]));   
