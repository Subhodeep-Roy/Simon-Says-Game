let usrcolor=[];
let gmecolor=[];

let h2=document.querySelector("h2");

let level=0;
start=false;

document.addEventListener("keypress",function(){
    if(start==false){
        start=true;
        levelup();
    }
});

let color=["r","g","b","y"];

function gameflash(btn){
    btn.classList.add("gameflash");
    setTimeout(function(){ 
        btn.classList.remove("gameflash");
    },250)
}

function userflash(btn){
    btn.classList.add("userflash");
    setTimeout(function(){ 
        btn.classList.remove("userflash");
    },250)
}

function levelup(){
    usrcolor=[];     
    level++;
    h2.innerText=`Level : ${level}`;

    let idx=Math.floor(Math.random()*4);
    let rndcolor=color[idx];
    let rndbtn=document.querySelector(`.${rndcolor}`);
    gameflash(rndbtn);
    gmecolor.push(rndcolor);
    // console.log(gmecolor);
}

let allbtn=document.querySelectorAll(".btn");

function check(idx){
    if(usrcolor[idx]===gmecolor[idx]){
        if(usrcolor.length== gmecolor.length){
            setTimeout(levelup,500);
        }
    }else{
        document.body.style.backgroundColor="crimson";
        setTimeout(function(){
            document.body.style.backgroundColor="rgb(26, 26, 26)";
            // h2.style.color="brown";  
        },300);
        h2.innerText="You Loose! Press any key to replay !!";
        start=false;
        gmecolor=[];
        usrcolor=[];
        level=0;
    }
}

function actbtn(){
    userflash(this);

    let btn=this;
    let usercolor=btn.getAttribute("id");
    usrcolor.push(usercolor);
    // console.log(usrcolor);

    let c=0;
    let g=0;

    check(usrcolor.length-1);
}

for(btn of allbtn){
    btn.addEventListener("click",actbtn);

}


console.log(usrcolor);
console.log(gmecolor);
