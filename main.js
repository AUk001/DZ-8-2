function findMax(numbers) {
    if (numbers.length === 0) return null;
    return Math.max(...numbers);
}

console.log(findMax([1, 5, 8, 3, 10]));    
console.log(findMax([-10, -5, -100, -1]));   
console.log(findMax([9]));                 