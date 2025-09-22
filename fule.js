class Animal{
    makeSound(){
        console.log("Animal Making Sounds")
    }
}
class Dog extends Animal{
    makeSound(){
        console.log("Bow,Bow")
    }
}
class Cat extends Animal{
    makeSound(){
        console.log("Meow,Meow")
    }
}


const animals =[new Animal(), new Dog(), new Cat()]
animals.forEach(a => a.makeSound())