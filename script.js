const nameinput = document.getElementById("name")
const emailinput = document.getElementById("email")
const passinput = document.getElementById("password")
const btn = document.getElementById("btn")

const namerror = document.getElementById("nameerror")
const emailerror = document.getElementById("emailerror")
const passerror = document.getElementById("passerror")

const emailpattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/


//name validation

function validname() {



    if (nameinput.value === "") {
        namerror.textContent = "Name is required!!!"
       

    }
    else {
        namerror.textContent = ""
    }

checkForm()
}
function validemail() {
    //email validation

    if (!emailpattern.test(emailinput.value)) {
        emailerror.textContent = "Enter a valid email!!"
        
    } else {
        emailerror.textContent = ""
    }
checkForm()
}
function validpass() {
    //password validation

    if (passinput.value.length < 6) {
        passerror.textContent = "password should be atlest 6 characters!!"
       
    }
    else {
        passerror.textContent = ""
    }

checkForm()
}

function checkForm() {
    if (nameinput.value.trim() !== "" && emailpattern.test(emailinput.value) && passinput.value.length >= 6) {
        btn.disabled = false
    } else {
        btn.disabled = true
    }
}


nameinput.addEventListener("input", validname)
emailinput.addEventListener("input", validemail)
passinput.addEventListener("input", validpass)