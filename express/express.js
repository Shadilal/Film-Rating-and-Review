const express = require('express')
const mongoose = require('mongoose')
const app = express()
const port = 3000

app.get('/', (req, res) => {
    res.send('Hello World!')
})


async function main() {
    try {
        await mongoose.connect('mongodb://localhost:27017/')
        console.log("Db Connected")
        app.listen(port, () => {
        console.log(`Example app listening on port ${port}`)
})
    } catch (error) {
        console.log("Error")
    }
}
main()



