


const OddEven = (num)=>{
    try {
        if(typeof num !== "number") return "Invalid Input"
        return num % 2 == 0? "Even Number" : "Odd number"
    } catch (error) {
        return `Error`
    }
}

   console.log(OddEven(2))