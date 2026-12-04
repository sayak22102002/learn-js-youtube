// singleton
// object.create

// obj literals

const mySym= Symbol("key1")
const a= {
    name:"sayak",
    "full name": "sayakghosh",
    age: 24,
    location: "kolkata",
    email:"syak12@mail.com",
    isloggedin: false,
    lastlogindays: ["Mon",'tue',"wed"],
    [mySym]: "mykey1",

}

// console.log(a.email);
// console.log(a["email"]);
// // console.log(a.full name); not allowed
// console.log(a["full name"]);
// console.log(a[mySym])

// a.email= "sg123@email.com"
// Object.freeze(a)
// a.email="sg54@mail.com"
// console.log(a);

// function


a.greeting= function(){
    console.log("hello user");
    
}
a.greeting2= function(){
    console.log(`hello user,${this.name}`);
    
}
console.log(a.greeting());
console.log(a.greeting2());