// Save and Load Player Data

let playerData = {

    coins:10000,
    lastBonus:null

};


// Load Data

function loadData(){

    let data = localStorage.getItem("casinoPlayer");


    if(data){

        playerData = JSON.parse(data);

    }


    document.getElementById("coins").innerHTML =
    playerData.coins;

}



// Save Data

function saveData(){

    localStorage.setItem(
        "casinoPlayer",
        JSON.stringify(playerData)
    );

}


// Update Coins

function updateCoins(){

    document.getElementById("coins").innerHTML =
    playerData.coins;

    saveData();

}
