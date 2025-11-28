function sum(n1,n2){//Normal Function
    console.log(`Sum = ${n1 + n2}`);
}
sum(23,45);

const mul = (n1,n2) => {//Arrow Function
    console.log(`Multiply = ${n1*n2}`);
}
mul(2,3);

//calc is the higer orde function
//here calc dont know what is calculate, it's only a reference - it may be any function, array, normal variable.
function calc(calculate){//calculate is the parameter
    calculate(23,45);//callback function
}

function calc1(calculate){
    console.log(calculate);
}
calc(sum);
calc(mul);
// calc("Harsh");

let num=10;
calc1(num);
calc1(mul);
calc1(sum);
calc1("harsh");
calc1(null);