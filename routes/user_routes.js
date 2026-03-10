import express from 'express'
const router = express.Router()
import { userRegister,userUpdate,userDelete } from '../controllers/user_controller.js'

router.post('/register',userRegister)
router.put('/update',userUpdate)
router.put('/delete',userDelete)


export default router;