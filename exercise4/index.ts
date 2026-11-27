// 1. Define and Use an Interface
interface User {
    readonly id: number; // 3. Readonly in Action
    username: string;
    email?: string; //  2. (?) Use Optional Properties
    password: string;

}

function login(user: User){
    console.log(
        {
            id: user.id,
            username: user.username,
            email: user.email || "unknown",
        }
    )
}


const firstUser:User = {
    id: 101,
    username: "Hamse",
    password: "11111"
}

// firstUser.id = 100 // ❌ Error: Cannot assign to 'id' because it is a read-only property.

login(firstUser)


// without email
const secondUser:User = {
    id: 102,
    username: "Hassan",
    password: "22222"
}

login(secondUser)



// with email
const thirdUser:User = {
    id: 101,
    username: "Ali",
    email: "ali@gmail.com",
    password: "33333"
}

login(thirdUser)




