import mongoose from 'mongoose'
import bcrypt from 'bcrypt'

const userSchema = new mongoose.Schema({
    email : {
        type : String,
        unique : true,
        lowercase : true,
        required : true
    },
    password : {
        type : String,
        required : true
    },
    isEmailVerified : {
        type : Boolean,
        default : false
    },
    emailOTP: {
    type: String
    },
    emailOTPExpiry: {
    type: Date
    }
},{timestamps : true})

userSchema.pre("save",async function () {
    if(!this.isModified("password")) return;
    this.password = await bcrypt.hash(this.password,10)
})

userSchema.methods.isPasswordCorrect = async function (password) {
    return await bcrypt.compare(password,this.password)
}

export const User = mongoose.model('User',userSchema)
