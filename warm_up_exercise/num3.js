let people = [
    { name: "Alice", age: 19},
    { name: "James", age: 45},
    { name: "kim", age: 80},
];

let oldage = people.reduce((old, person) => {
  if(person.age > old.age){
    return person;
  }
  return old;
});

console.log(oldage);