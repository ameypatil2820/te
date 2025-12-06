// Section C - logic Question
// 1

let n = 20
if(n % 2 === 0){
    console.log("Prime Number");  
}else{
    console.log("Not prime Num"); 
}


// 2

let ary = [2,3,7,4,9,5,8]
let rev = ary.slice("").reverse().join("")
console.log(rev);


// 3

let str = ["a","b","c","d","e","f","g"]
if("aeiou"==="aeiou"){
    console.log("Vowels");
}else{
    console.log("Not"); 
}


// 4

let days = 2;
switch (days) {

    case 1:
        console.log("mon");
        break;

    case 2:
        console.log("Whn");
        break;

    case 3:
        console.log("Ther");
        break;

    case 4:
        console.log("Fri");
        break;

    case 5:
        console.log("sat");
        break;

    case 6:
        console.log("sun");
        break;

    default:
        console.log("Weeakly Days");
        break;

}


// 5
for(let i=1; i<=50; i++){
    if(i % 5===0){
        console.log(i); 
    }    
}


// Section 3 Array Object 
// 1

function sumFunction(a,b){
    return[2,3,4,5,6,7]
}
console.log(sumFunction());


// 2

let student = {
   name:"Amey",
    age:22,
    marks:70
}
console.log(student);


// 3
let miltyplay = ((a,b)=>{
          return a > b
})
console.log(miltyplay(10,2));

// 4
let arrry = [2,4,5];

let mapp = arrry.map(num => num *2)
console.log(mapp);

let fil = arrry.filter(numb => numb % 2 === 0 );
console.log(fil);


// Section E

// 3

let user = {
    name:"Ajay",
    age:22,
}
localStorage.setItem("user",JSON.stringify(user));
console.log("Data Store");









