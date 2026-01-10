function dispMessage(){
    //a=10
    //b=20
   // c=a+b
    //alert("Hello")
   //alert(document.getElementById("txtEmail").value)
   //lblMessage.innerHTML=document.getElementById("txtEmail").value+"-"+document.getElementById("txtpassword").value
   let email=document.getElementById("txtEmail").value
   let pwd=document.getElementById("txtpassword").value
   if(email==="john@gmail.com" && pwd==="1234"){
    lblMessage.innerHTML="Welcome";
   }else{
    lblMessage.innerHTML="Access Denied";
   }
}
function showLoginForm(){
    let str=`
    <h3>Login Form</h3>
        <P><label id="lblMessage"></label></P>
        <p><input type="text"id="txtEmail"/></p>
        <p><input type="password"id="txtpassword"/></p>
        <p><button class="login-btn" onclick="dispMessage()">Log In</button></p>
        <hr>
        <P><button class="register-btn" onclick="showRegisterForm()">Create Account</button></P>
    `
    root.innerHTML=str
}
function showRegisterForm(){
    let str=`
    <h3>Registration Form</h3>
    `
    root.innerHTML=str
}