

function signup(userName) {
    let users = ["ganga", "vennela", "sita"];

    if (users.includes(userName)) {
        return "User Already Registered, Please Login";
    } else {
        users.push(userName);
        return "Signup Successful, Please Login";
    }
}

function login(userName, password) {
    let users = ["ganga", "vennela", "sita"];

    if (!users.includes(userName)) {
        return "User Not Found, Please Signup";
    } else {
        if (password === "Emp@123") {
            return "Login Successful...";
        } else {
            return "Wrong Password....";
        }
    }
}

// Testing
console.log(login("ganga", "Emp@123"));
console.log(login("ganga", "abc"));
console.log(login("newuser", "Emp@123"));
