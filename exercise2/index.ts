// 1.Typed Array

const names : string[] = ["Hamse","Ahmed","Hassan"];
// names.push(30) ❌ Error: Argument of type 'number' is not assignable to parameter of type 'string'
const grades : number[] = [100,90,80];
// grades.push("Ali") ❌ Error: Argument of type 'string' is not assignable to parameter of type 'number'
const studentsStatus : boolean[] = [true,true,true];
// studentsStatus.push("false") ❌ Error: Argument of type 'string' is not assignable to parameter of type 'boolean'



// 2. Convert to TypeScript (Js code: let products= ["Phone", "Laptop", 99])

let products : string[] = ["Phone", "Laptop"];



// 3. Use Tuples for Fixed Values

const studentLocation : [string,number,number] = ["Mogadisho", 45, 15] // Correct order
// const studentLocation : [string,number,number] = [45, "Mogadisho", 15] // Incorrect order
