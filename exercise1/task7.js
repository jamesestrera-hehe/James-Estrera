let fruits = ["apple", "banana", "orange"];

let transformed = []; 

for (let i = 0; i < fruits.length; i++) {
    let fruit = fruits[i];
    let reversedfruits = "";

   
    for (let j = fruit.length - 1; j >= 0; j--) {
        reversedfruits += fruit[j];
    }
    
    transformed.push(reversedfruits.toUpperCase());
}

console.log(transformed);

