const express = require('express')
const mongoose = require('mongoose')
const router = express.Router()
const Task = require('../models/task')
const auth = require('../middleware/auth')


router.post('/tasks', auth, async (req, res)=>{

    // const task = new Task(req.body)
    const task = new Task({
        ...req.body,
        owner: req.user._id
    })

    try{
        await task.save()
        res.status(201).send(task)
    }catch(error){
        res.status(400).send(error)
    }

    // task.save().then(()=>{
    //     res.status(201).send(task)
    // }).catch((error)=>{
    //     res.status(400).send(error)
    // })
})


// GET /tasks ?completed=false/true
// GET tasks?limit=10&skip=10
// GET tasks?sortBy=createdAt:desc
router.get('/tasks', auth, async (req, res)=>{

    const match  = {}
    const sort = {}

    if(req.query.completed){
        match.completed = req.query.completed === 'true'
    }
    if(req.query.sortBy){
        const parts = req.query.sortBy.split(":")
        console.log(parts[1])
        sort[parts[0]] = parts[1] === 'desc' ? -1 : 1
    }
    try{
        // const tasks = await Task.find({})
        // const tasks = await Task.find({owner: req.user._id})
        // res.send(tasks)
        // await req.user.populate('tasks').execPopulate()
        await req.user.populate({
            path: 'tasks',
            match,
            options:{
                limit: parseInt(req.query.limit),
                skip: parseInt(req.query.skip),
                sort
                // sort:{
                //     completed: 1
                //     // createdAt: 1 // asc is 1 and desc is -1
                // }
            }
        }).execPopulate()
        res.send(req.user.tasks)
    }catch(error){
        res.status(500).send()
    }
    // Task.find({}).then((tasks)=>{
    //     res.send(tasks)
    // }).catch((error)=>{
    //     res.status(500).send()
    // })
})

router.get('/tasks/:id', auth, async (req, res) => {
    const _id = req.params.id

    if(!mongoose.Types.ObjectId.isValid(_id)){
        return res.status(400).send({error: "this is invalid ID"})
    }

    try{
        // const task = await Task.findById(_id)

        const task = await Task.findOne({_id, owner: req.user._id})
        if(!task){
           return res.status(404).send()
        }
        res.send(task)
    }catch(error){
        res.status(500).send()
    }

    // Task.findById(_id).then((task)=>{

    //     if(!task){
    //         return res.status(404).send({error: "No Tasks Found"})
    //     }
    //     res.send(task)
    // }).catch((error)=>{
    //     res.status(500).send()
    // })
})

router.patch('/tasks/:id', auth, async (req, res)=>{

    const _id = req.params.id
    const body = req.body
    const allowedUpdates = ['description', 'completed']
    const updates = Object.keys(req.body)
    const isValidOperation = updates.every((update) => allowedUpdates.includes(update))
    
    if(!isValidOperation){
        return res.status(400).send({error: "Invalid Operation!"})
    }

    try{
        //const task = await Task.findByIdAndUpdate(_id, body, {new: true, runValidators: true})
        // const task = await Task.findById(_id)

        const task = await Task.findOne({_id, owner: req.user._id})
        
        
        if(!task){
            return res.status(404).send()
        }

        updates.forEach((update) => task[update] = body[update])
        await task.save()
        res.send(task)
    }catch(e){
        res.status(400).send(e)
    }
})

router.delete('/tasks/:id', auth, async (req, res) => {
    try{
        // const task = await Task.findByIdAndDelete(req.params.id)
        const task = await Task.findOneAndDelete({_id: req.params.id, owner: req.user._id})
        if(!task){
            return res.status(404).send()
        }
        res.send(task)
    }catch(e){
        res.status(500).send()
    }
})

module.exports = router