const mongoose = require('mongoose')
const validator = require('validator')
const bycrpt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const Task = require('../models/task')

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    email:{
        type: String,
        unique: true,
        required: true,
        trim: true,
        lowercase: true,
        validate(value){
            if(!validator.isEmail(value)){
                throw new Error('Email is invalid') 
            }
        }
    },
    age: {
        type: Number,
        default: 0,
        validate(value){
            if(value < 0){
                throw new Error('Age Must be a positive number')
            }
        }
    },
    password:{
        type: String,
        required: true,
        minLength: 7,
        trim: true,
        validate(value){
            if(value.toLowerCase().includes('password')){
                throw new Error("Password can't contain 'password'")
            }
        }

    },
    tokens: [{
        token: {
            type: String,
            required: true
        }
    }],
    avatar:{
        type: Buffer
    }
}, {
    timestamps: true
})

userSchema.virtual('tasks', {
    ref: 'Task',
    localField: '_id', // user id which stored in owner
    foreignField: 'owner' // field in task for user
})


userSchema.methods.toJSON = function (){
    const user = this
    const userObject = user.toObject() // Mongoose converts the document into a normal JavaScript object
    

    delete userObject.password // delete is a JavaScript operator used to remove a property from an object.
    delete userObject.tokens
    delete userObject.avatar

    return userObject
}

// not async as we will not do anything with database
userSchema.methods.getPublicProfile = function (){
    const user = this
    const userObject = user.toObject() // Mongoose converts the document into a normal JavaScript object
    
    delete userObject.password // delete is a JavaScript operator used to remove a property from an object.
    delete userObject.tokens

    return userObject
}
// I already have the user
userSchema.methods.generateAuthToken = async function (){
    const user = this

    const token = jwt.sign({_id: user.id.toString()}, process.env.JWT_SECRET)

    user.tokens = user.tokens.concat({ token })
    await user.save()

    return token


}

userSchema.statics.findByCredentials = async (email, password) =>{
    const user = await User.findOne({email})
    
    if(!user){
        throw new Error('Unable to login in')
    }
    
    const isMatch = await bycrpt.compare(password, user.password)

    if(!isMatch){
        throw new Error('Unable to login')
    }

    return user
}

// hash plain text password before saving
userSchema.pre('save', async function(next) {
    const user = this
    
    if(user.isModified('password')){
        user.password = await bycrpt.hash(user.password, 8)
    }
    
    // to inform function finished
    next()
})

// Delete user task when user removed
userSchema.pre('remove', async function(next){
    const user = this
    await Task.deleteMany({owner: user._id})
    next()
})
const User = mongoose.model('User', userSchema)

module.exports = User