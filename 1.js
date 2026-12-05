let sym1=Symbol('123')
let sym2=Symbol('123')

// console.log(sym1==sym2)
min=10
max=20
// console.log(Math.floor(Math.random()*(max-min+1)+min))

// Date in JS
let myDate=new Date(2026,0,22,6,30)
// console.log(myDate.toLocaleString())


// console.log(Date.now())
// console.log(myDate.getTime())
var Sym1=Symbol('123')
var obj={
name:"Dhruv",
username:"dhruv111",
[Sym1]:'1234'


}
var obj1={
name2:"name2",
username2:"user2",
}
obj.age=20
console.log(obj)

obj.greeting=function(){
console.log(`Hello, ${this.name}`)

}


// obj.greeting()

const obj2={...obj,...obj1}
// console.log(Object.entries(obj2))

function objFun(obj){

console.log(`Hello, Your name is ${obj.name}`)

}

// objFun(obj2)

const fun2=function(num){

return num+2
}

let v=fun2(5)
// console.log(v)

