const express = require('express')
const router = express.Router()
const mongoose = require('mongoose')
const User = require('../models/user')
const auth = require('../middleware/auth')
const mutler = require('multer')
const sharp = require('sharp')
const {sendWelcomeEmail, sendCancelationEmail} = require('../emails/account')

router.post('/users', async (req, res)=>{

    const existingUser = await User.findOne({email: req.body.email})
    if(existingUser){
        return res.status(400).send({error: "User already exists"})
    }
    const user = new User(req.body)

    try{
        await user.save() // form my point of view we dont need to save it here as we already saving it in generateAuthToken
        sendWelcomeEmail(user.email, user.name)
        const token = await user.generateAuthToken()
        res.status(201).send({user: user.getPublicProfile(), token})
    }catch(error){
        res.status(400).send(error)
    }

    // user.save().then(()=>{
    //     res.status(201)
    //     res.send(user)
    // }).catch((error)=>{
    //     res.status(400).send(error)
    // })
})

router.post('/users/login', async (req, res)=>{
    try{
        const user = await User.findByCredentials(req.body.email, req.body.password ) // define function that will be used accross ther User model
        const token = await user.generateAuthToken() // creating method that will be realted to specific user Because I already found the user
        res.send({user, token})
        // res.send({user: user.getPublicProfile(), token})
    }catch(e){
        res.status(400).send()
    }
})

router.post('/users/logout', auth, async (req, res) => {
    try{
        req.user.tokens = req.user.tokens.filter((token)=> {
            return token.token !== req.token
        })
        await req.user.save()

        res.send()

    }catch(e){
        res.status(500).send()
    }
})

router.post('/users/logoutAll', auth, async (req, res) => {
    try{
        req.user.tokens = []

        await req.user.save()

        res.send()

    }catch(e){
        res.status(500).send()
    }
})

router.get('/users/me', auth , async (req, res)=>{
    
    try{
        // const users = await User.find({})
        const user = req.user
        res.send(user)
    }catch(e){
        res.status(500).send()
    }

    // User.find({}).then((users)=>{
    //     res.status(200).send(users)
    // }).catch((error)=>{
    //     res.status(500).send(error)
    // })
})

// we dont need this route anymore as we have me route
// router.get('/users/:id', auth, async (req, res)=>{
    
//     const _id = req.params.id

//     // didnt mentioned in the course marwan but it is useful
//     if(!mongoose.Types.ObjectId.isValid(_id)){
//         return res.status(400).send({
//             error: "The ID is invalid"
//         })
//     }

//     try{
//         const user = await User.findById(_id)
//         if(!user){
//             return res.status(404).send()
//         }
//         res.send(user)

//     }catch(error){
//         res.status(500).send()
//     }

//     // User.findById(_id).then((user)=>{
//     //     if(!user){
//     //         return res.status(404).send()
//     //     }
//     //     res.send(user)

//     // }).catch((error)=>{
//     //     res.status(500).send(error)
//     // })
// })


router.patch('/users/me', auth, async (req, res) => {
    const updates = Object.keys(req.body)
    const allowedUpdates = ['name', 'email', 'password', 'age']

    const isValidOperation = updates.every((update)=> allowedUpdates.includes(update))
    // const _id = req.user._id
    const body = req.body

    if(!isValidOperation){
        return res.status(400).send({
            error: 'Invalid Updates!'
        })
    }
    // didnt mentioned in the course marwan but it is useful
    // if(!mongoose.Types.ObjectId.isValid(_id)){
    //     return res.status(400).send({
    //         error: "The ID is invalid"
    //     })
    // }

    try{
        // new to get the user with the new data and runvalidators to make sure we run validation like if name not exist will make na error
        //const user = await User.findByIdAndUpdate(_id, body, {new: true, runValidators: true})
        
        // we added those three lines not the one line above as our middleware work on save 
        // const user = await User.findById(_id)
        
        // if(!user){
            //     res.status(404).send()
            // }
        
            const user = req.user
        
        updates.forEach((update)=> user[update] = body[update] )
        await user.save()
        res.send(user)
        
    }catch(error){
        res.status(400).send({error})
    }
})

router.delete('/users/me', auth, async (req, res) => {

    const _id = req.user._id // we are getting from aut

    try{
        // const user = await User.findByIdAndDelete(_id)
        
        // if(!user){
        //     return res.status(404).send()
        // }

        await req.user.remove()
        sendCancelationEmail(req.user.email, req.user.name)
        res.send(req.user)
    }catch(e){
        res.status(500).send()
    }
})

const upload = mutler({
    // dest: 'avatars', // to make mutler pass daata to our function
    limits:{
        fileSize: 1000000
    },
    fileFilter(req, file, cb){
        if(!file.originalname.match(/\.(jpg|jpeg|png)$/)){
            return cb(new Error('Please upload an image'))
        }

        cb(undefined, true)
    }
})
router.post('/users/me/avatar', auth, upload.single('avatar'), async (req, res)=>{
    // req.user.avatar = req.file.buffer
    const buffer = await sharp(req.file.buffer).resize({
        width: 250,
        height: 250,
    }).png().toBuffer()
    req.user.avatar = buffer
    await req.user.save()
    res.send()
}, (error, req, res, next)=>{
    res.status(400).send({error: error.message})
} )

router.delete('/users/me/avatar', auth, async (req, res)=>{
    req.user.avatar = undefined
    try{
        await req.user.save()
        res.send()
    }catch(e){
        res.status(500).send('Failed To Save')
    }
})

router.get('/users/:id/avatar', async (req, res) =>{
    try{
        const user = await User.findById(req.params.id)
        if(!user || !user.avatar){
            throw new Error()
        }

        res.setHeader('Content-Type', 'image/png')
        res.send(user.avatar)
    }catch(e){
        res.status(404).send()
    }
})
module.exports = router