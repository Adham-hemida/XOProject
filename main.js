let title=document.querySelector('.title');
let turn='X';
let squares=[];

function end(num1,num2,num3){
    title.innerHTML=`${squares[num1].innerHTML} is the Winner`;
    squares[num1].style.background='#00d9ffff';
    squares[num2].style.background='#00d9ffff';
    squares[num3].style.background='#00d9ffff';
    setInterval(function(){title.innerHTML+='.'},1000);
    setInterval(function(){location.reload()},4000);
}

function winner(){
    for(let i=1;i<10;i++){
        squares[i]=document.getElementById('item'+i);
    }

    if(squares[1].innerHTML==squares[2].innerHTML && squares[2].innerHTML==squares[3].innerHTML && squares[1].innerHTML!=''){
        end(1,2,3);}

    if(squares[4].innerHTML==squares[5].innerHTML && squares[5].innerHTML==squares[6].innerHTML && squares[4].innerHTML!=''){
        end(4,5,6);}

    if(squares[7].innerHTML==squares[8].innerHTML && squares[8].innerHTML==squares[9].innerHTML && squares[7].innerHTML!=''){
        end(7,8,9);}

    if(squares[1].innerHTML==squares[4].innerHTML && squares[4].innerHTML==squares[7].innerHTML && squares[4].innerHTML!=''){
        end(1,4,7);}
    
        
    if(squares[2].innerHTML==squares[5].innerHTML && squares[5].innerHTML==squares[8].innerHTML && squares[5].innerHTML!=''){
        end(2,5,8);}
            
     if(squares[3].innerHTML==squares[6].innerHTML && squares[6].innerHTML==squares[9].innerHTML && squares[3].innerHTML!=''){
         end(3,6,9);}
                
     if(squares[1].innerHTML==squares[5].innerHTML && squares[5].innerHTML==squares[9].innerHTML && squares[1].innerHTML!=''){
          end(1,5,9);} 

     if(squares[3].innerHTML==squares[5].innerHTML && squares[5].innerHTML==squares[7].innerHTML && squares[5].innerHTML!=''){
          end(3,5,7);}
}
function game(id){
    let element=document.getElementById(id);
    if(turn==='X' && element.innerHTML==''){
        element.innerHTML='X';
        turn='O';
        title.innerHTML="Turn O";
    }
    else if(turn==='O' && element.innerHTML==''){
         element.innerHTML='O';
        turn='X';
        title.innerHTML="Turn X";
    }
    winner();
}




