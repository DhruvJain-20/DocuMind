import mongoose from 'mongoose'

const userSchema = new mongoose.Schema({
    email : {
        type : String,
        unique : true,
        lowercase : true,
        required : true
    },
    password : {
        type : Number,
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

export const User = mongoose.model('User',userSchema)
