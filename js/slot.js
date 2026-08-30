const symbols = [

"🍒",
"🍋",
"🍊",
"⭐",
"💎",
"7️⃣"

];



function spin(){


let cost = 100;



if(playerData.coins < cost){

    document.getElementById("message")
    .innerHTML="❌ Not enough coins";

    return;

}



// Bet

playerData.coins -= cost;



let s1 =
symbols[Math.floor(Math.random()*symbols.length)];

let s2 =
symbols[Math.floor(Math.random()*symbols.length)];

let s3 =
symbols[Math.floor(Math.random()*symbols.length)];




// Animation

let slots =
document.querySelectorAll(".slot div");


slots.forEach(function(item){

    item.classList.add("animate");

});


setTimeout(()=>{


document.getElementById("slot1").innerHTML=s1;

document.getElementById("slot2").innerHTML=s2;

document.getElementById("slot3").innerHTML=s3;



slots.forEach(function(item){

    item.classList.remove("animate");

});



checkWin(s1,s2,s3);



},500);



updateCoins();



}





function checkWin(a,b,c){



let message="";



if(a==b && b==c){


let reward=5000;


playerData.coins += reward;


message =
"🎉 JACKPOT! You Win "+reward+" Coins";


}


else if(a==b || b==c || a==c){


let reward=500;


playerData.coins += reward;


message =
"✨ Small Win +"+reward+" Coins";


}


else{


message =
"😢 Try Again";


}




document.getElementById("message")
.innerHTML=message;


updateCoins();


}
