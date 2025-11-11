let boxes=document.querySelectorAll(".box");
let resbtn=document.querySelector("#reset-btn");
let newGame=document.querySelector("#new-btn");
let msgContainer=document.querySelector(".msg-container");
let msg=document.querySelector(".msg");
let turnO=true;
const winPatterns=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
];
boxes.forEach((box)=>{
    box.addEventListener("click", function(){
        if(turnO){
        box.innerText="O";
        turnO=false;
        }
        else{
            box.classList.add("green");
            box.innerText="X";
            turnO=true;
        }
        box.disabled=true;
        checkWinner();
    });
});
function disabled(){
    for(btn of boxes){
        btn.disabled=true;
    }
}
function showWinner(winner){
    msg.innerText=`Congratulation winner is ${winner}`;
    msgContainer.classList.remove("hide")
    disabled();
}
function checkWinner(){
    for(patterns of winPatterns){
    let pos1Val=boxes[patterns[0]].innerText;
    let pos2Val=boxes[patterns[1]].innerText;
    let pos3Val=boxes[patterns[2]].innerText;
    if(pos1Val!="" && pos2Val!="" && pos3Val!=""){
    if(pos1Val===pos2Val && pos2Val===pos3Val){
        showWinner(pos1Val);
        }
    }
    }
}
function resetGame(){
    turnO=true;
    enableBtn();
    msgContainer.classList.add("hide");
}
function enableBtn(){
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";
        box.classList.remove("green");
    }  
}
resbtn.addEventListener("click",resetGame);
newGame.addEventListener("click",resetGame);