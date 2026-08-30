// Start Game


window.onload=function(){

    loadData();

};




// Daily Bonus


function bonus(){


let today =
new Date().toDateString();



if(playerData.lastBonus == today){


document.getElementById("message")
.innerHTML=
"🎁 Bonus Already Collected";


return;


}



let reward=1000;


playerData.coins += reward;


playerData.lastBonus=today;


document.getElementById("message")
.innerHTML=
"🎁 Daily Bonus +"+reward+" Coins";



updateCoins();



}
