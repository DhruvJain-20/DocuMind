const API_URL = "http://localhost:8000/api/v1/users/register"
const SEND_OTP_URL = "http://localhost:8000/api/v1/users/send-otp"
const OTP_URL = "http://localhost:8000/api/v1/users/verify-otp"

async function registerUser() {
    const email = document.getElementById('email').value
    const password = document.getElementById('password').value
    try {
        const response = await fetch(API_URL,{
            method : 'POST',
            headers : {
                'Content-Type' : 'application/json'
            },
            body : JSON.stringify({
                email : email,
                password : password
            })
        })
        const data = await response.json()
        alert(data.message)
        if(response.ok) {
            const otpResponse = await fetch(SEND_OTP_URL,{
                method : 'POST',
                headers : {
                    'Content-Type' : 'application/json'
                },
                body : JSON.stringify({
                    email : email
                })
            })
            const otpData = await otpResponse.json()
            alert(otpData.message)
            if(otpResponse.ok)
            {
                sessionStorage.setItem("email", email)
                window.location.href = "otp.html"
            }
        }
    } catch (error) {
        console.log("Error : ",error)
    }
}

async function resendOTP() {
    try {
        const email = sessionStorage.getItem("email")
        const response = await fetch(SEND_OTP_URL,{
            method : "POST",
            headers : {
                "Content-Type" : "application/json"
            },
            body : JSON.stringify({
                email : email
            })
        })
        const data = await response.json()
        alert(data.message)
    } catch (error) {
        console.log("Error : ",error)
    }
}

async function verifyOTP() {
    const o1 = document.getElementById('o1').value
    const o2 = document.getElementById('o2').value
    const o3 = document.getElementById('o3').value
    const o4 = document.getElementById('o4').value
    const otp = o1 + o2 + o3 + o4
    const email = sessionStorage.getItem("email")
    try {
        const response = await fetch(OTP_URL,{
            method : 'POST',
            headers : {
                'Content-Type' : 'application/json'
            },
            body : JSON.stringify({
                email : email,
                otp : otp
            })
        })
        const data = await response.json()
        alert(data.message)
        if(response.ok) {
            sessionStorage.removeItem("email")
        }
    } catch (error) {
        console.log("Error : ",error)
    }
}

const registerButton = document.getElementById('register')

if(registerButton)
{
    registerButton.addEventListener('click',registerUser)
}

const otpButton = document.querySelector('.otp-button')

if(otpButton)
{
    otpButton.addEventListener('click',verifyOTP)
}

const reOtp = document.getElementById('resend')

if(reOtp)
{
    reOtp.addEventListener('click',resendOTP)
}

document.getElementById('already').addEventListener('click',()=>{
    window.location.href = 'login.html'
})
