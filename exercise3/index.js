"use strict";
// 1. Add Types to a Function
function fullName(first, last) {
    return first + " " + last;
}
console.log(fullName("Hamse", "Bashe"));
// 2. Optional and Default Parameters
function registerUser(username, isAdmin, language = "en") {
    // return `Username: ${username}, ${isAdmin && "is admin"} and language: ${language}`
    return ({
        username,
        admin: isAdmin || false,
        language
    });
}
console.log(registerUser("Hamse", true));
// 3.  Create a Safe Rest Function
function average(...scores) {
    return scores.reduce((a, b) => a + b, 0) / scores.length;
}
console.log(average(80, 100, 90, 60));
