require('../src/db/mongoose')
const User = require('../src/models/user')

// 6b15bffc75a2af96a047ddd6
// User.findByIdAndUpdate('6b15c8df801c86a88cb9ba4f', {
//     age: 50
// }).then((user)=>{
//     console.log(user)

//     return User.countDocuments({age: 50})
// }).then((result)=>{
//     console.log(result)
// }).catch((error)=>{
//     console.log(error)
// })

 const updateAgeAndCount = async (id, age) =>{
    const user = await User.findByIdAndUpdate(id,{ age })
    const count = await User.countDocuments({age})

    return count

 }

 updateAgeAndCount('6b15c8df801c86a88cb9ba4f', 60).then((count)=>{
    console.log(count)
 }).catch((e)=>{
    console.log(e)
 })