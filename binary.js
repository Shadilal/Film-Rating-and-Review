// const binary = (num)=>{
// let result = ''
// while(num>0){
//     let reminder = num % 2
//     result = reminder+result
//     num = Math.floor(num/2)
// }
// console.log(result)
// }
// binary(5)

// const student1 = {
//     name:'yedhu',
//     age:24,
//     x: function(){
//         console.log(this.name)
//     }
// }
// student1.x()

// class Product {
//     constructor(product,price){
//         this.product = product;
//         this.price = price;
//     }
//     display(){
//         console.log(`Product:${this.product} , Price:${this.price}`)
//     }
  
// }


// const newProduct = new Product("Laptop",75000)
// newProduct.display()

// class Person{
//     constructor(name){
//         this.name = name
//     }
//     displayName(){
//         return `My Name is ${this.name}`
//     }
// }

// class Age extends Person {
//     constructor(name,age){
//         super(name),
//         this.age = age
//     }
//     show(){
//         return this.displayName() + `, am ${this.age} Years Old`

    
//     }
// }
// const result = new Age ("Shadilal",24)
// console.log(result.show())

// const Person1 = {
//     name:"Yedhu",
//     age:24
// }
// const Person2 = {
//     name:"Shadilal",
//     age:24,
//     sayName:function(){
//         console.log(this.name)
//     }
// }


// Person2.sayName.call(Person1)
