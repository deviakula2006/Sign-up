function signup(str){
    let arr=["Matsa","kurma","varaha","Narasimha","vamana","parasurama","Sri Rama","Krishna","Venkateswara","Kalki"];
        if(indexOf(str)>=0) return "User Already Registered Please Login";
        else return "Signup Successfull , Please Login";
}
console.log(signup("ganga"));
console.log(signup("krishna"));