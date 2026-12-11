const c = document.getElementById('clock')
// cont c= document.querySelector('#clock')


setInterval(function(){
    let date =new Date()
// console.log(date.toLocaleTimeString);
clock.innerHTML= date.toLocaleTimeString()
},1000)