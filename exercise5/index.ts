// 1. Echo Function with Generics
function echo<T>(input: T): T {
    return input;
}

console.log(echo("Hamse")) // string
console.log(echo(100)) // number
console.log(echo(["HTML","CSS","JavaScript", "React"])) // array
console.log(echo({
    name: "Hamse",
    email: "hamse@example.com"
})) // object




// 2. Generic Interface
interface ApiResult<T> {
    status: string;
    data: T;
} 

const stringData: ApiResult<string> = {
    status: "completed",
    data: "Task completed"
}

console.log("String data: ",stringData)

const taskData: ApiResult<{id: number; name: string}> = {
    status: "in progress",
    data: {
        id: 1,
        name: "Study 2 hours"
    }
}

console.log("Task data: ",taskData)



// 3. First Element Function
function first<T>(items: T[]): T {
    return items[0];
}

const courses: string[] = ["HTML","CSS","JavaScript", "React"];
console.log(first(courses));

const scores: number[] = [90,80,75,100];
console.log(first(scores));

interface Student {
    id: number;
    name: string;
    isActive?: boolean;
}

const studentsData : Student[] = [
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