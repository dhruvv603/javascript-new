// iife
(function hello(){

    // console.log("hello");
    
}
)();


const arr=[1,2,3,4,5,6]

let a1=arr.reduce((acc,item)=>{
    console.log(item,acc)
    return item+acc
},0)

console.log(a1)
