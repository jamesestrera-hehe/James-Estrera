let users = [
    {id: 1, name: "James"},
    {id: 2, name: "John"},
];

let getuser = users.map((names,_) => {
    return names.name;
});

console.log(getuser);