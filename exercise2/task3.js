function areValueUnique(numbers) {
    for(let i = 0; i < numbers.length; i++){
        for(let j = i + 1; j < numbers.length; j++) {
            if (numbers[i] === numbers[j]){
                return false;
            }
        }
    }
    return true;
}
console.log(areValueUnique([1, 2, 3, 4]));
console.log(areValueUnique([1, 2, 2, 4]));