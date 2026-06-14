//Task--1
//primitive
let int=10
let name="gopal"
let boolean=true
let car=""
let bike
let bigint=123456789012345678901234567890n
let uid=Symbol("id")

//non primitive
let arr=[1,2,4,5,6,8]
let obj={
    "name":"gopal",
    "last-name":"tank"
}

console.log("-----Task1------")
console.log("name",name,"-type:",typeof(name));
console.log("int",int,"-type:",typeof(int));
console.log("boolean",boolean,"-type:",typeof(boolean))
console.log("car",car,"-type:",typeof(car))
console.log("bike",bike,"-type:",typeof(bike))
console.log("bigint",bigint,"-type:",typeof(bigint))
console.log("uid",uid,"-type:",typeof(uid))
console.log("arr",arr,"-type:",typeof(arr))
console.log("obj",obj,"-type:",typeof(obj))

// Task--2
console.log("-----Task2------")
function isEven (i){
    if (i%2==0){
        return true;
    }
    else{
        return false;
    }
}

let a=11
console.log("a=",a,",iseven=",isEven(a))

// Task--3
console.log("-----Task3------")
let movies=["ABCD","ABCD-2","DHOOM","DON","READY"];
console.log("movies:",movies,"type:",typeof(movies))
console.log("first:",movies[0],"last",movies[movies.length-1])

// Task--4
console.log("-----Task4------")
let cars={
    "model":"honda",
    "price":1200000,
    "year" :2022
}
console.log("cars:\n",cars)

// Task--5
console.log("-----Task5------")
let p=1;
while(p<=50){
    console.log(p);
    p++;
}

// Task--6
console.log("-----Task6------")
console.log("cars:\n",cars)
a["color"]="black"
console.log("after adding color\n",cars)



