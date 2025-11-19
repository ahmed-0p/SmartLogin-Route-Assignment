var usernameInput =document.getElementById("usernameInput")
var useremailInput =document.getElementById("useremailInput")
var userpasswordInput =document.getElementById("userpasswordInput")

var userinfo;
if (localStorage.getItem("users")==null) {
    var userinfo = []
}else{
   userinfo =JSON.parse(localStorage.getItem("users"))
}

function signup(){
    validationInputs()
    isExist()

    if (validationInputs()==true && isExist()==false ) {
        var user = {
       name :usernameInput.value,
       email :useremailInput.value,
       password :userpasswordInput.value
    }
    userinfo.push(user)
    localStorage.setItem("users",JSON.stringify(userinfo)) 
    var successmsg =document.getElementById("successmsg");
    successmsg.classList.replace("d-none","d-block")

    var signin =document.getElementById("signin");
    signin.classList.replace("d-none","d-block")
    }
    else{
    var failedmsg =document.getElementById("failedmsg")
    failedmsg.classList.replace("d-none","d-block")

    }
    
}
function usernameValidation()
{
    const usernameAlert = document.getElementById("usernameAlert");

    let regex = /^[A-Za-z]{3,10}(\s?[A-Za-z]{3,10})?$/
    if( regex.test(usernameInput.value) == true && usernameInput.value != "")
    {
        usernameInput.classList.add("is-valid");
        usernameInput.classList.remove("is-invalid");
        usernameAlert.classList.replace("d-block", "d-none");

        return true
    }
    else
    {
        
        usernameInput.classList.add("is-invalid");
        usernameInput.classList.remove("is-valid");
        usernameAlert.classList.replace("d-none", "d-block");

        return false
    }
}
function userPasswordValidation()
{
    let regex = /^.{5,15}$/;
    const userPasswordAlert = document.getElementById("userPasswordAlert");

    if( regex.test(userpasswordInput.value) == true && userpasswordInput.value != "")
    {
        userpasswordInput.classList.add("is-valid");
        userpasswordInput.classList.remove("is-invalid");
        userPasswordAlert.classList.replace("d-block", "d-none");

        return true
    }
    else
    {
        
        userpasswordInput.classList.add("is-invalid");
        userpasswordInput.classList.remove("is-valid");
        userPasswordAlert.classList.replace("d-none", "d-block");

        return false
    }
}

function userEmailValidation()
{
    const userEmailAlert = document.getElementById("userEmailAlert");

    let regex = /@[a-z]{5,10}(\.com)$/;
    if( regex.test(useremailInput.value) == true && useremailInput.value != "")
    {
        useremailInput.classList.add("is-valid");
        useremailInput.classList.remove("is-invalid");
        userEmailAlert.classList.replace("d-block", "d-none");

        return true
    }
    else
    {
        
        useremailInput.classList.add("is-invalid");
        useremailInput.classList.remove("is-valid");
        userEmailAlert.classList.replace("d-none", "d-block");

        return false
    }
}

function isExist()
{
    let existmsg = document.getElementById("existmsg");
    
    for(let i = 0; i < userinfo.length; i++)
    {

        if(userinfo[i].name.toLowerCase() == usernameInput.value.toLowerCase() || userinfo[i].email.toLowerCase() == useremailInput.value.toLowerCase())
        {
            existmsg.classList.replace("d-none", "d-block");
            usernameInput.classList.remove("is-valid");
            useremailInput.classList.remove("is-valid");
            userpasswordInput.classList.remove("is-valid");

            return true
        }
    }
    return false
}
function validationInputs() {
      usernameValidation();   
    userEmailValidation();
    userPasswordValidation();

    if( (usernameValidation() == true && userEmailValidation() == true && userPasswordValidation() == true))
    {
        return true
    }
    else
    {
        return false
    }
}


var username = localStorage.getItem("sessionUsername");
function login()
{
    let loginEmail = document.getElementById("loginEmail");
    let loginPassword = document.getElementById("loginPassword");
    let loginBtn = document.getElementById("loginBtn");
    let wrongMsg = document.getElementById("wrongMsg");

    if(loginEmail.value == "" || loginPassword.value == "")
    {
        let fillMsg = document.getElementById("fillMsg");
        fillMsg.classList.replace("d-none", "d-block");
        return false
    }

    for(var i = 0; i < userinfo.length; i++)
    {
        if(userinfo[i].email.toLowerCase() == loginEmail.value.toLowerCase() && userinfo[i].password.toLowerCase() == loginPassword.value.toLowerCase())
        {
            
            localStorage.setItem('sessionUsername', userinfo[i].name)
            loginBtn.setAttribute("href", "welcome.html");
        }
        else
        {
            wrongMsg.classList.replace("d-none", "d-block");
        }
    }
}
function displayWelcomeUser()
{
    document.getElementById("username").innerHTML = "Welcome "+ username;

}

function logout() {
    localStorage.removeItem('sessionUsername')
}
