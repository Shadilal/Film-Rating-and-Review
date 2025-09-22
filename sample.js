const Users = [{name:"Yedhu",age:24,notification:["h1"]},{name:"Shadilal",age:24,notification:["h2"]}]

let message = "Create New concert Check it Out!"
 
   Users.forEach((user)=>{
    user.notification.push(message)
   })
   console.log(Users)