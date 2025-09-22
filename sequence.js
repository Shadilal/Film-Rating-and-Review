// for(let i=1;i<=5;i++){
//     let result = ''
//     for(let j=1;j<=i;j++){
//         result+= j
//     }
//     console.log(result)
// }



class RollNumber{
    constructor(rollnumber,std){
        this.rollnumber = rollnumber,
        this.std = std
    }
}

 class Students extends RollNumber{
    constructor(name,age,dob,rollnumber,std){
        super(rollnumber,std)
        this.name = name,
        this.age = age,
        this.dob = dob
    }
    showDetails(){
        console.log(`The Student Name is ${this.name} , He is ${this.age} , His date of Birth is in ${this.dob}, He is Studying in Class ${this.std}, his roll number is ${this.rollnumber} `)
    }
 }

 const Student = new Students("Manu",12,"2001",30,"V")

 Student.showDetails()