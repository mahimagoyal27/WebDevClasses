//promise
const checkAge = new Promise((allowed,rejected)=>{
    let age = 18;
    if(age>=18){
        allowed("You are allowed to take part in Voting!");
    }
    else{
        rejected("You are not allowed to take part in Voting!");
    }
});

checkAge.then(msg=> console.log(msg))
        .catch(error=>  console.log(error))