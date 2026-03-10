
import User from '../models/user_model.js'

export const userRegister=(req,res)=>{
    const user = new User(req.body);
    user
    .save()
    .then(data=>res.status(201).send(data))
    .catch(err=>res.status(500).send(err))
}
export const userUpdate=(req,res)=>{
    res.send('Update api working')
}
export const userDelete=(req,res)=>{
    res.send('Delete api working')
}
