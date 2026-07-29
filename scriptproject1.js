let boxes =document.querySelectorAll(".box");
let reset =document.querySelector("#reset");
let newgame =document.querySelector("#newgame");
let msg_container=document.querySelector(".msg_container");
let msg =document.querySelector("#msg");

let turnO = true;

let winPattern =[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

 const resetgame=()=>{
    turnO =true;
    enableboxes();
    msg_container.classList.add("hide");

 };


let count =0;
boxes.forEach((box) =>{
    box.addEventListener("click",() =>{
        if(turnO){
            //playerO
            box.innerText="O";
            turnO = false;
        }else{
            //playerX
            box.innerText="X";
            turnO = true;
        }
        box.disabled = true;
        count++;

        let isWinner = checkwinner();

        if(count == 9 && !isWinner){
            gamedraw();
        }
    });

});
  const gamedraw =()=>{
    msg.innerText =`uff game draw.`;
    msg_container.classList.remove("hide");
    Disableboxes();
  };

  const Disableboxes =()=>{
    for(let box of boxes){
        box.disabled=true;
    }
  };

  const enableboxes =()=>{
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";
    }
  };

  const showWinner= (winner) =>{
    msg.innerText=`congratulations ,winner is ${winner};`
    msg_container.classList.remove("hide");
    Disableboxes();
  };

  const checkwinner =() =>{
    for(let pattern of winPattern){
    
           let position1val= boxes[pattern[0]].innerText;
           let position2val=  boxes[pattern[1]].innerText;
           let position3val=  boxes[pattern[2]].innerText;

        if(position1val !="" && position2val !="" && position3val !="" ){
            if(position1val === position2val && position2val === position3val){
                showWinner(position1val);
            }
        }
    }
};
newgame.addEventListener("click",resetgame);
reset.addEventListener("click" , resetgame);

