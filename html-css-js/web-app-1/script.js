function dispMessage(){
//     //a=10
//     //b=20
//    // c=a+b
// // alert("Hello")
// const user={
//     name:"John",
//     email:"john@gmail.com",
//     password:"1234"
// };

//console.log(user);
// console.log(user.name);   
//  const arr=["maths","science"];
// //console.log(arr);
//  console.log(arr[0]);
// arr.push("english");
// console.log(arr)

//alert(document.getElementById("txtEmail").value)
//    //lblMessage.innerHTML=document.getElementById("txtEmail").value+"-"+document.getElementById("txtpassword").value
//    let email=document.getElementById("txtEmail").value
//    let password=document.getElementById("txtpassword").value
//    if(email==="john@gmail.com" && pwd==="1234"){
//     lblMessage.innerHTML="Welcome";
//    }else{
//     lblMessage.innerHTML="Access Denied";
//    }
}
function showLoginForm(){
    let str=`
    <h3>Login Form</h3>
        <P><label id="lblMessage"></label></P>
        <p><input type="text"id="txtEmail"placeholder="Email Address"/></p>
        <p><input type="password"id="txtpassword"placeholder="Password"/></p>
        <p><button class="login-btn" onclick="dispMessage()">Log In</button></p>
        <hr>
        <P><button class="register-btn" onclick="showRegisterForm()">Create Account</button></P>
    `;
    root.innerHTML=str;
}
function showRegisterForm(){
    let str=`
    <h3>Registration Form</h3>
    <P><input type="text"id="txtName"placeholder="Enter Name"/></p>
    <p><input type="text"id="txtEmail"placeholder="Email Address"/></p>
    <p><input type="password"id="txtpassword"placeholder="Password"/></p>
    <p><button class="login-btn"onclick="addUser()">Submit</button></p>
    <hr>
    <p>Already a member?<a href="#" onclick="showLoginForm()">Login here</a></p>
    `;
    root.innerHTML=str;
}
const users=[];
function dispMessage(){
let email=document.getElementById("txtEmail").value;
let password=document.getElementById("txtpassword").value;
let found=users.find(
    (element)=>element.email===email&&element.password===password);
    if(found){
        lblMessage.innerHTML="Welcome";
    }else{
        lblMessage.innerHTML="Access Denied";
    }
}
function addUser(){
    let name=document.getElementById("txtName").value;
    let email=document.getElementById("txtEmail").value;
    let password=document.getElementById("txtpassword").value;
    let user={name:name,email:email,password:password }; 
    users.push(user);
    showLoginForm();
    console.log(users);
}