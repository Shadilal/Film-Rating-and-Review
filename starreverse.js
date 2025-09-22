for(let i=10;i>=1;i--){
    let reverse = ''
    for(let j=1;j<=i;j++){
        reverse+='$ '
    }
    console.log(" ".repeat(10-i)+reverse)
}