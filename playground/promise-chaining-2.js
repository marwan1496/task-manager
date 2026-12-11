require('../src/db/mongoose')
const Task = require('../src/models/task')

//6b15c2eee9c20b5c307a6719
// Task.findByIdAndDelete('6b15d6614b842c753cb23ed2').then((task)=>{
//     console.log(task)

//     return Task.countDocuments({completed: false})
// }).then((result)=>{
//     console.log(result)
// }).catch((error)=>{
//     console.log(error)
// })

const deleteTaskAndCount = async (id) => {
    await Task.findByIdAndDelete(id)
    const inCompletedTasks = await Task.countDocuments({completed: false})

    return inCompletedTasks
}

deleteTaskAndCount('6b166e64d537779de4cc8434').then((count)=>{
    console.log(count)
}).catch((e)=>{
    console.log(e)
})