let count =0;
     const inc= document.getElementById('inc')
     const dec= document.getElementById('dec')
     const Counter= document.getElementById('counter')

     inc.addEventListener('click',function(){
        if( count >= 0 && count<10){
        count ++;
        Counter.innerHTML=count
     }
     })
     dec.addEventListener('click',function(){
        if(count > 0) {
            count --;
            Counter.innerHTML=count
        }
     })