let myDate = newDate()
console.log(myDate);
console.log(myDate.tostring());
console.log(myDate.toDateString());
console.log(myDate.toLocalString());
console.log(typeof myDate);

let myCreatedDate = new Date(2023,0,23)
console.log(myCreatedDate.toDateString());
// months are started from 0 in js

console.log(myCreatedDate.toLocaleDateString());

let newDate = new Date("2023-01-14")
console.log(newDate.toDateString());
console.log(newDate.toLocaleDateString());
console.log(newDate.getTime());


let Timestamp = Date.now()
console.log(Timestamp);
console.log(Date.now());
console.log(Math.floor(Date.now()/1000));

let newDate2 = new Date()
console.log(newDate2);
console.log(newDate2.getMonth()+1);
console.log(newDate2.getDay());
`${newDate2.getDay()}and the time`

// use ctrl+space to chek the properties
newDate2.toLocalString('defalt',{
    weekday: "long"
})