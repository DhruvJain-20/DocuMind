const login = document.querySelector(".login-button")
const LOGIN_URL = "http://localhost:8000/api/v1/users/login"
async function loginUser()
{
    const email = document.getElementById('email').value
    const password = document.getElementById('password').value
    try {
        const response = await fetch(LOGIN_URL,{
            method : "POST",
            headers : {
                "Content-Type" : "application/json"
            },
            body : JSON.stringify({
                email : email,
                password : password
            })
        })
        const data = await response.json()
        alert(data.message)
    } catch (error) {
        console.log("Error : ",error)
    }
}
login.addEventListener('click',loginUser)

document.getElementById("reg").addEventListener('click',()=>{
    window.location.href = "register.html"
})

