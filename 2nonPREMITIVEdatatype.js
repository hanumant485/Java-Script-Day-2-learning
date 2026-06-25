// non primitive datatypes
// array , object , function

// let n = 10;
// let n2 = 20;
// let n3 = 50; it would be difficult to manage to print all these values

// so we use array to store multiple values in a single variable
let arr  = [10,20,50];
console.log(typeof arr)

// we can add also string

let ghj  = [10,20,50,"hnmnt,anant,sumant"];
console.log(ghj)

// object 
// key:value

let obj = {
    user_name: "hnmnt",
    account_number: 23456789,
    balance:420
}
console.log(obj);
console.log(typeof obj);

let fun = function(){
    console.log("hello coder army")
    return 10;
}

console.log(typeof fun);
console.log(fun());
fun();


// cd "c:\Users\ADMIN\OneDrive\Desktop\CODER ARMY\NEXUS JS\DAY 03 JS"
// node nonPREMITIVEdatatype.js