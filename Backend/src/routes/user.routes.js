import { Router } from 'express'
import { loginUser, registerUser, sendOTP, verifyOTP } from '../controllers/user.controllers.js'

const router = Router()

router.route('/register').post(registerUser)
router.route('/send-otp').post(sendOTP)
router.route('/verify-otp').post(verifyOTP)
router.route('/login').post(loginUser)

export default router
