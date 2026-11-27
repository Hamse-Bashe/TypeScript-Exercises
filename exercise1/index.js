"use strict";
// 1. Declare Variables with Explicit Types
// const productName : string = 123;    // ❌
// const price : number = "500";    // ❌
// const discountAvailable : boolean = "true";    // ❌
const productName = "Laptob"; // ✅
const price = 500; // ✅
const discountAvailable = true; // ✅
// 2. Fixing this Broken JavaScript
function getDiscount(price, discount) {
    return price - price * discount;
}
// 3.Replacing any with a safer approach and prevent the crash.
function printLength(x) {
    if (typeof x === "string") {
        console.log(x.length);
    }
}
