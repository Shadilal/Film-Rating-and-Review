for(i=1;i<=10;i++){
    let text1=""
    let text2=""
    let space=""
    for(j=1;j<=i;j++){
        text1+="*"
    }
    for(s=1;s<=10-i;s++){
        space+="  "
    }
    for(j=1;j<=i;j++){
        text2+="*"
    }
    console.log(text1+space+text2)
}