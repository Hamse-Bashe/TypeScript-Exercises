// 1. UserRole Enum Usage
enum UserRole {
    SuperAdmin = "superadmin",
    Moderator = "moderator",
    Viewer = "viewer"
}

function canEdit(role: UserRole){
    if(role === UserRole.Viewer){
        console.log(false)
    }
}

canEdit(UserRole.SuperAdmin);
canEdit(UserRole.Moderator);
canEdit(UserRole.Viewer);


// 2. Type Assertion with as

const button = document.querySelector("button") as HTMLButtonElement;
button.disabled = true;