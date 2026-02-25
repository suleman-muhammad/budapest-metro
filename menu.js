let menuScreen = document.querySelector("#menu-screen")
let startBtn = document.querySelector("#start-game-btn")
let playerNameField = document.querySelector("#player-name-input");
startBtn.addEventListener("click",function(){
        
    
    playerName = playerNameField.value;
    if (playerName === ""){
        playerNameField.classList.add("input-error")
        playerNameField.placeholder = "Enter a name please."
        return;
    }else{
        playerNameField.classList.remove("input-error")
        menuScreen.style.display = 'None';
        localStorage.setItem("playerName",playerName);
        window.location.href = "gameplay.html"
    }
        
});

playerNameField.addEventListener("input", function(){
    if (playerNameField.value === ""){
        playerNameField.classList.add("input-error")
    }else{
        playerNameField.classList.remove("input-error")
    }
})
