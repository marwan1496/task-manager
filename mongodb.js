// CRUD
// const mongodb = require('mongodb')
// const mongoClient = mongodb.MongoClient
// const ObjectID = mongodb.ObjectID

const { MongoClient, ObjectID } = require('mongodb')
const connectionURL = "mongodb://127.0.0.1:27017"
const databaseName = "task-manager"

const id = new ObjectID()

// console.log(id)
// console.log(id.getTimestamp())
// console.log(id.id.length)
// console.log(id.toHexString().length)

MongoClient.connect(connectionURL, { useNewUrlParser: true }, (error, client) => {
    if (error) {
        return console.log('Unable to connect')
    }

    const db = client.db(databaseName) // database refernce and no need to create database we can use it directly


    // db.collection('users').deleteMany({age: 30}).then((result)=>{console.log(result)}).catch((error)=>{
    //     console.log(error)
    // })

    // db.collection('tasks').deleteOne({description: "Hello 2"}).then((result)=>console.log(result)).catch((error)=>console.log(error))


    
    // db.collection('tasks').updateMany({ completed: false },
    //     { $set: { completed: true } }).then((result) => { console.log(result) }).catch((error) => { console.log(error) })

    // const updatePromise = db.collection('users').updateOne({
    //     _id: new ObjectID('6b12d14c188efd5de86ed82d')
    // }, {
    //     // $set:{
    //     //     name: "Ramy"
    //     // }
    //     $inc:{
    //         age: 1
    //     }
    // })

    // updatePromise.then((result) => {
    //     console.log(result)
    // }).catch((error)=>{
    //     console.log(error)
    // })



    // db.collection('tasks').findOne({_id: new ObjectID('6b12cc72544d436dfcb152aa')}, (error, task)=>{
    //     if(error){
    //         return console.log(error)
    //     }

    //     console.log(task)
    // })

    // // it return cursor
    // db.collection('tasks').find({completed: true}).toArray((error, tasks)=>{
    //     if(error){
    //         return console.log(error)
    //     }
    //     console.log(tasks)
    // })

    // db.collection('users').findOne({_id: new ObjectID('6b12d14c188efd5de86ed82d')}, (error,user)=>{

    //     if(error){
    //         return console.log(error)
    //     }

    //     console.log(user)
    // })

    // db.collection('users').find({age: 30}).toArray((error, users)=>{
    //     if(error){
    //         return console.log(error)
    //     }

    //     console.log(users)
    // })

    // db.collection('users').find({age: 30}).count((error, count)=>{
    //     if(error){
    //         return console.log(error)
    //     }

    //     console.log(count)
    // })



    // db.collection('users').insertOne({
    //     name: 'hasouna',
    //     age: 26
    // }, (error, result) => {
    //     if(error){
    //         return console.log(error)
    //     }

    //     console.log(result.ops)
    // })

    // db.collection('tasks').insertMany([
    //     {
    //         description: "Hello 2",
    //         completed: true
    //     },
    //     {
    //         description: "Hello 2",
    //         completed: true
    //     },
    //     {
    //         description: "Hello 3",
    //         completed: false
    //     }
    // ],  (error,result) => {

    //     if(error){
    //         return console.log(error)
    //     }

    //     console.log(result.ops)
    // })

    // db.collection('users').insertMany([
    //     {
    //         name: "Miki",
    //         age: 27
    //     },
    //     {
    //         name: "Miki2",
    //         age: 27
    //     }
    // ], (error, result)=>{
    //     if(error){
    //         return console.log(error)
    //     }
    //     console.log(result.ops)
    // })
})