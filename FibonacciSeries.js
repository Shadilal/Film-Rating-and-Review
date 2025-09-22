

const fibonacci = (number)=>{
        let a = 0;
        let b = 1;
        for(let i=2;i<=number;i++){
            let next = a + b;
            console.log(next)
            a = b;
            b = next;
        }
}
fibonacci(10)