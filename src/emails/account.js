const sgMail = require('@sendgrid/mail')
const sendgridApiKey = process.env.SENDGRID_API_KEY;

sgMail.setApiKey(sendgridApiKey)

const sendWelcomeEmail = (email, name) => {
    sgMail.send({
        to: email, 
        from: "marwanshokry14@gmail.com",
        subject: "Thanks for joining in!",
        text: `Welcome to the app, ${name}. Let me know how get along with app.`, 
        html: ''
    })
}

const sendCancelationEmail = (email, name) =>{
    sgMail.send({
        to: email,
        from: "marwanshokry14@gmail.com",
        subject: "Sorry to see you go!",
        text: `Sorry to see you leave ${name}, Can you help us improve our app by telling us why?`
    })
}

module.exports = {
    sendWelcomeEmail, 
    sendCancelationEmail
}

// sgMail.send({
//     to: 'marwanshokry14@gmail.com',
//     from: 'marwanshokry14@gmail.com',
//     subject: "My First Email",
//     text:"Hello from Node js"
// })

// const msg = {
//   to: 'marwanshokry14@gmail.com',
//   from: 'marwanshokry14@gmail.com',
//   subject: "My First Email",
//   text:"Hello from Node js"
// }
// sgMail
//   .send(msg)
//   .then(() => {
//     console.log('Email sent')
//   })
//   .catch((error) => {
//     console.error(error.message)
//   })