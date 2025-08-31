let people = [
    {name: "Tom", age: 17},
    {name: "James", age: 19},
    {name: "Fey", age: 20},
];

let teen_adult = people.filter((value,_) => {
        return value.age >= 18;
});

console.log(teen_adult);