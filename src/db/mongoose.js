const mongoose = require('mongoose')
const connectionDBURL = "mongodb://127.0.0.1:27017/task-manager-api"

mongoose.connect(connectionDBURL,{
    useNewUrlParser: true,
    useCreateIndex: true,
    useFindAndModify: false
})

// Models
// const User = mongoose.model('User',{
//     name: {
//         type: String,
//         required: true,
//         trim: true
//     },
//     email:{
//         type: String,
//         required: true,
//         trim: true,
//         lowercase: true,
//         validate(value){
//             if(!validator.isEmail(value)){
//                 throw new Error('Email is invalid') 
//             }
//         }
//     },
//     age: {
//         type: Number,
//         default: 0,
//         validate(value){
//             if(value < 0){
//                 throw new Error('Age Must be a positive number')
//             }
//         }
//     },
//     password:{
//         type: String,
//         required: true,
//         minLength: 7,
//         trim: true,
//         validate(value){
//             if(value.toLowerCase().includes('password')){
//                 throw new Error("Password can't contain 'password'")
//             }
//         }

//     }
// })

// const me = new User({
//     name: "Marwan",
//     email: "Mike@yahoo.com",
//     password: "               resss"
// });

// me.save().then((result)=>{
//     console.log(result)
// }).catch((error)=> {
//     console.log(error)
// })


// const Task = mongoose.model('Task',{
//     description:{
//         type: String,
//         required: true,
//         trim: true
//     },
//     completed:{
//         type: Boolean,
//         default: false
//     }
// })

// const myTask = new Task({
//     description: "Clean my house",
// })

// myTask.save().then(()=>console.log(myTask)).catch((error)=>console.log(error))