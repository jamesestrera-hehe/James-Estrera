let persons = [
    {id:1, name: "Alice", age: 28},
    {id:2, name: "kim", age: 20},
    {id:3, name: "Fey", age: 19}
];

function updatedPerson(id, person) {
    for(let i = 0; i < persons.length; i++) {
        if(persons[i].id == id) {
            persons[i] = {
                id: id,
                name: person.name,
                age: person.age
            };
        }
    }
}

updatedPerson(1, { name: "James", age: 19});

console.log(persons);