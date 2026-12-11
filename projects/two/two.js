const f =document.querySelector('form')
f.addEventListener('submit',function(e){
    e.preventDefault()
    const h=parseInt(document.querySelector('#height').value)
    const w=parseInt(document.querySelector('#weight').value)
    const r=parseInt(document.querySelector('#results').value)
    if(h===''||h<0||isNaN(h)){
        results.innerHTML="Please give a valid height"
    }else if(w===''||w<0||isNaN(w)){
        results.innerHTML="Please give a valid weight"
    }else{
      const bmi =  (w/((h*h)/10000)).toFixed(2);
        results.innerHTML=`<span>${bmi}</span>`;
    }
})
