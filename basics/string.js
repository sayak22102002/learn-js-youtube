const name = 'sayak'
const repoCount = 50

// console.log(name+repoCount+'value');
console.log(`Hello my nameis ${name}and my repocount is ${repoCount}`);

const gameName = new String('sayak-01')
console.log(gameName[0]);
console.log(gameName.__proto__);
console.log(gameName.length)
console.log(gameName.toUpperCase());
console.log(gameName.charAt(2));
console.log(gameName.indexOf('t'));

const newString= gameName.substring(0,4)
console.log(newString);

const anotherString= gameName.slice(-8,4)
// neg values can only be used in slice

const newStringOne= "   Sayak   "
console.log(newStringOne);
console.log(newStringOne.trim());

const url = "https://sayak%20ghosh"
console.log(url.replace('%20','-'));
console.log(url.includes('priya'));
console.log(gameName.split('-'));
