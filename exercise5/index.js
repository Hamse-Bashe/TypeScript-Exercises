"use strict";
// 1. Echo Function with Generics
function echo(input) {
    return input;
}
console.log(echo("Hamse"));
console.log(echo(100));
console.log(echo(["HTML", "CSS", "JavaScript", "React"]));
console.log(echo({
    name: "Hamse",
    email: "hamse@example.com"
}));
const stringData = {
    status: "completed",
    data: "Task completed"
};
console.log("String data: ", stringData);
const taskData = {
    status: "in progress",
    data: {
        id: 1,
        name: "Study 2 hours"
    }
};
console.log("Task data: ", taskData);
// 3. First Element Function
function first(items) {
    return items[0];
}
const courses = ["HTML", "CSS", "JavaScript", "React"];
console.log(first(courses));
const scores = [90, 80, 75, 100];
console.log(first(scores));
const studentsData = [
    {
        id: 1,
        name: "Hamse",
        isActive: true
    },
    {
        id: 2,
        name: "Ali",
    },
    {
        id: 3,
        name: "Jama",
        isActive: true
    },
    {
        id: 4,
        name: "Muse",
    },
];
console.log(first(studentsData));
