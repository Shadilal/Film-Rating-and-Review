let http = require('http')
let Server = http.createServer((req,res)=>{
    let out = 'Hello , This is Yopur New Server'
    
    res.write(out)
    res.end()
})
const port = process.env.PORT || 3000
Server.listen(port,()=>console.log(`Server Running on port ${port}`))