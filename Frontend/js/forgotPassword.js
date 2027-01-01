const FORGET_URL = "http://localhost:8000/api/v1/users/change-password"
const SEND_OTP_URL = "http://localhost:8000/api/v1/users/send-otp"
const OTP_URL = "http://localhost:8000/api/v1/users/verify-otp"

async function sendOTP() {
    const email = document.getElementById('email').value
    const newPassword = document.getElementById('newPassword').value
    sessionStorage.setItem('email',email)
    sessionStorage.setItem('newPassword',newPassword)
    try {
        const response = await fetch(SEND_OTP_URL,{
            method : 'POST',
            headers : {
                'Content-Type' : 'application/json'
            },
            body : JSON.stringify({
                email : email
            })
        })
        const data = await response.json()
        // alert(data.message)
        if(response.ok)
        {
            window.location.href = 'otp1.html'
        }
    } catch (error) {
        console.log("Error : ",error)
    }
}

async function verifyOTP() {
    console.log("Verify button clicked")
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
        // alert(data.message)
        if(response.ok) {
            const newPassword = sessionStorage.getItem('newPassword')
            const response1 = await fetch(FORGET_URL,{
                method : 'POST',
                headers : {
                    'Content-Type' : 'application/json'
                },
                body : JSON.stringify({
                    email : email,
                    newPassword : newPassword
                })
            })
            const data1 = await response1.json()
            // alert(data1.message)
            if(response1.ok)
            {
                sessionStorage.removeItem("newPassword")
                sessionStorage.removeItem("email")
                window.location.href = 'login.html'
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
        // alert(data.message)
    } catch (error) {
        console.log("Error : ",error)
    }
}

const send = document.getElementById('send')
if(send)
{
    send.addEventListener('click',sendOTP)
}
const btn = document.querySelector('.otp-button')
if(btn)
{
    btn.addEventListener('click',verifyOTP)
}
const resend = document.getElementById('resend')
if(resend)
{
    resend.addEventListener('click',resendOTP)
}
