let userScore=0;
let compScore=0;
const userScorePara= document.querySelector("#user-score");
const compScorePara= document.querySelector("#comp-score");

const msg= document.querySelector("#msg");
const drawgame= () =>{
 
        msg.innerText="game is draw -play again";
        msg.style.backgroundColor="blue";

}
const showwinner= (userwin, userchoice, compchoice) =>{
    if(userwin){
       userScore++;
       userScorePara.innerText= userScore;
        msg.innerText="you win!";
        msg.innerText=`you win! your ${userchoice} beats ${compchoice}`;
        msg.style.backgroundColor="green";
}
else{
    compScore++;
     compScorePara.innerText= compScore;
            msg.innerText="you lose.";
        msg.style.backgroundColor="red";
msg.innerText=`you lose. comp ${compchoice} beats your ${userchoice}`;
}
}
const choices=document.querySelectorAll(".choice");
const gencompchoice= () => {
    const options=["rock", "paper", "scissor"];
    const randIdx= Math.floor(Math.random() * 3);
    return options[randIdx];
}
const playgame= (userchoice) => {
console.log("user choice=", userchoice);
//gen computer choice -> modular small function for each work 
const compchoice= gencompchoice();
console.log("comp choice=", compchoice);

if(userchoice === compchoice){
    //console.log("draw");
drawgame();
}
else{
let userwin=true;
if(userchoice==="rock"){
    userwin=compchoice==="paper"?false:true;
}
else if(userchoice==="paper"){
     userwin=compchoice==="scissor"?false:true;
}
else{
    userwin=compchoice==="rock"?false:true;
}
showwinner(userwin, userchoice, compchoice);

}}
;
choices.forEach((choice)=>{
    choice.addEventListener("click", () => {
        const userchoice=choice.getAttribute("id");
playgame(userchoice);

    });
});
