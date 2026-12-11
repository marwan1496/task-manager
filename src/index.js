const express = require('express')
require('./db/mongoose')

const userRouter = require('./routers/user')
const taskRouter = require('./routers/task')
const app = express()
const port = process.env.PORT || 3000

app.use(express.json()) // to parse any request
app.use([userRouter, taskRouter])


app.listen(port,()=>{
    console.log("server is up on port " + port)
})



// const mutler = require('multer')
// const upload = mutler({
//     dest: 'images',
//     limits:{
//         fileSize: 1000000, // it is in bytes and I need to limit to 1MB
//     },
//     fileFilter(req, file, cb){
        
//         // if(!file.originalname.endsWith('.pdf')){
//         if(!file.originalname.match(/\.(doc|docx)$/)){
//             return cb(new Error('Please upload Word document'))
//         }

//         cb(undefined, true)
        
        
//         // cb(new Error('File must be pdf')) // we throw an error message
//         // cb(undefined, true) // no error and file accepted
//         // cb(undefined, false) // will not give error and fail silently which I dont think it is good way
//     }
// })
// const errorMiddleware = (req, res, next) =>{

//     throw new Error('from my middleware')

// }
// app.post('/upload', upload.single('upload'), (req, res)=>{

//     res.send()
// }, (error, req, res, next)=>{
//     res.status(400).send({error: error.message})
// })



// const Task = require('./models/task')
// const User = require('./models/user')

// const main = async () => {
//     // const task = await Task.findById('6b19800535def1d19ca08105')
//     // await task.populate('owner').execPopulate()
//     // console.log(task.owner)

//     const user = await User.findById('6b197e8828a660c340ec31a3')

//     await user.populate('tasks').execPopulate()

//     console.log(user.tasks)

// }

// main()

// toJSON
// const pet = {
//     name: 'Hal',
//     pass: '12233'
// }

// pet.toJSON = function(){
    
//     delete this.pass
//     return this
// }
// console.log(JSON.stringify(pet))



// express use
// app.use((req, res, next)=>{

//     if(req.method === 'GET'){
//         res.send('GET ARE DSIABLED')
//     }else{
//         next()
//     }

//     // next() // to make contrinue to chain or next fucntion

// }) // middleware must be first use

// app.use((req, res, next)=>{
//      res.status(503).send({message: 'Our servers is in maintnenace mode'})
// })


// const jwt = require('jsonwebtoken')
// const myfunc = async () =>{
//     const token = jwt.sign({
//         _id: 'abc123'
//     }, 'thisismynewcourse', {expiresIn: '7 days'})
//     const data = jwt.verify(token, 'thisismynewcourse')
//     console.log(data)
// }

// myfunc()

// const bycrpt = require('bcryptjs')
// const myfunc = async () =>{
//     const password = "Red12345!"
//     const hashedPassword = await bycrpt.hash(password, 8)

//     const isMatch = await bycrpt.compare(password, hashedPassword)

//     console.log(password)
//     console.log(hashedPassword)
//     console.log(isMatch)
// }
// myfunc()