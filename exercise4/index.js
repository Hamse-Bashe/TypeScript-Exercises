"use strict";
function login(user) {
    console.log({
        id: user.id,
        username: user.username,
        email: user.email || "unknown",
    });
}
const firstUser = {
    id: 101,
    username: "Hamse",
    password: "11111"
};
login(firstUser);
// without email
const secondUser = {
    id: 102,
    username: "Hassan",
    password: "22222"
};
login(secondUser);
// with email
const thirdUser = {
    id: 101,
    username: "Ali",
    email: "ali@gmail.com",
    password: "33333"
};
login(thirdUser);
