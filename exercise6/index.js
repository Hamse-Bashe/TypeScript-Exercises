"use strict";
// 1. UserRole Enum Usage
var UserRole;
(function (UserRole) {
    UserRole["SuperAdmin"] = "superadmin";
    UserRole["Moderator"] = "moderator";
    UserRole["Viewer"] = "viewer";
})(UserRole || (UserRole = {}));
function canEdit(role) {
    if (role === UserRole.Viewer) {
        console.log(false);
    }
}
canEdit(UserRole.SuperAdmin);
canEdit(UserRole.Moderator);
canEdit(UserRole.Viewer);
// 2. Type Assertion with as
// const button = document.querySelector("button") as HTMLButtonElement;
// button.disabled = true;
