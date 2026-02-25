let lines = [
    {"id": 0, "name": "M1", "color": "#FFD800", "start": 19},
    {"id": 1, "name": "M2", "color": "#E41F18", "start": 28},
    {"id": 2, "name": "M3", "color": "#005CA5", "start":  3},
    {"id": 3, "name": "M4", "color": "#4CA22F", "start": 39}
]
let stations = [ 
    {"id":  0, "x": 0, "y": 0, "type": "A", "train": false, "side": "Buda", "district":  0},
    {"id":  1, "x": 2, "y": 0, "type": "B", "train": false, "side": "Buda", "district":  1},
    {"id":  2, "x": 4, "y": 0, "type": "D", "train": false, "side": "Buda", "district":  2},
    {"id":  3, "x": 6, "y": 0, "type": "D", "train": false, "side": "Pest", "district":  2},
    {"id":  4, "x": 7, "y": 0, "type": "B", "train": false, "side": "Pest", "district":  3},
    {"id":  5, "x": 9, "y": 0, "type": "C", "train": false, "side": "Pest", "district":  4},
    {"id":  6, "x": 0, "y": 1, "type": "D", "train": false, "side": "Buda", "district":  1},
    {"id":  7, "x": 1, "y": 1, "type": "B", "train": false, "side": "Buda", "district":  1},
    {"id":  8, "x": 5, "y": 1, "type": "A", "train": false, "side": "Buda", "district":  2},
    {"id":  9, "x": 8, "y": 1, "type": "C", "train": false, "side": "Pest", "district":  3},
    {"id": 10, "x": 9, "y": 1, "type": "A", "train": false, "side": "Pest", "district":  3},
    {"id": 11, "x": 2, "y": 2, "type": "D", "train": false, "side": "Buda", "district":  1},
    {"id": 12, "x": 4, "y": 2, "type": "D", "train": false, "side": "Buda", "district":  2},
    {"id": 13, "x": 5, "y": 2, "type": "D", "train": false, "side": "Buda", "district":  3},
    {"id": 14, "x": 6, "y": 2, "type": "C", "train": false, "side": "Pest", "district":  3},
    {"id": 15, "x": 9, "y": 2, "type": "D", "train": true , "side": "Pest", "district":  4},
    {"id": 16, "x": 0, "y": 3, "type": "C", "train": false, "side": "Buda", "district":  5},
    {"id": 17, "x": 2, "y": 3, "type": "B", "train": false, "side": "Buda", "district":  5},
    {"id": 18, "x": 3, "y": 3, "type": "C", "train": false, "side": "Buda", "district":  6},
    {"id": 19, "x": 7, "y": 3, "type": "A", "train": false, "side": "Pest", "district":  7},
    {"id": 20, "x": 8, "y": 3, "type": "D", "train": false, "side": "Pest", "district":  7},
    {"id": 21, "x": 0, "y": 4, "type": "B", "train": false, "side": "Buda", "district":  5},
    {"id": 22, "x": 3, "y": 4, "type": "A", "train": false, "side": "Buda", "district":  6},
    {"id": 23, "x": 4, "y": 4, "type": "B", "train": false, "side": "Buda", "district":  6},
    {"id": 24, "x": 5, "y": 4, "type": "C", "train": false, "side": "Pest", "district":  6},
    {"id": 25, "x": 6, "y": 4, "type": "A", "train": true , "side": "Pest", "district":  6},
    {"id": 26, "x": 9, "y": 4, "type": "A", "train": false, "side": "Pest", "district":  7},
    {"id": 27, "x": 0, "y": 5, "type": "A", "train": false, "side": "Buda", "district":  5},
    {"id": 28, "x": 2, "y": 5, "type": "C", "train": false, "side": "Buda", "district":  5},
    {"id": 29, "x": 5, "y": 5, "type": "D", "train": false, "side": "Pest", "district":  6},
    {"id": 30, "x": 6, "y": 5, "type": "?", "train": false, "side": "Pest", "district":  6},
    {"id": 31, "x": 9, "y": 5, "type": "B", "train": false, "side": "Pest", "district":  7},
    {"id": 32, "x": 1, "y": 6, "type": "C", "train": false, "side": "Buda", "district":  5},
    {"id": 33, "x": 3, "y": 6, "type": "D", "train": true , "side": "Buda", "district":  6},
    {"id": 34, "x": 6, "y": 6, "type": "B", "train": false, "side": "Pest", "district":  6},
    {"id": 35, "x": 7, "y": 6, "type": "D", "train": false, "side": "Pest", "district":  7},
    {"id": 36, "x": 8, "y": 6, "type": "C", "train": true , "side": "Pest", "district":  7},
    {"id": 37, "x": 0, "y": 7, "type": "B", "train": false, "side": "Buda", "district":  9},
    {"id": 38, "x": 3, "y": 7, "type": "A", "train": false, "side": "Buda", "district": 10},
    {"id": 39, "x": 4, "y": 7, "type": "B", "train": false, "side": "Buda", "district": 10},
    {"id": 40, "x": 6, "y": 7, "type": "B", "train": false, "side": "Pest", "district": 10},
    {"id": 41, "x": 9, "y": 7, "type": "A", "train": false, "side": "Pest", "district": 11},
    {"id": 42, "x": 1, "y": 8, "type": "A", "train": false, "side": "Buda", "district":  9},
    {"id": 43, "x": 2, "y": 8, "type": "B", "train": false, "side": "Buda", "district":  9},
    {"id": 44, "x": 5, "y": 8, "type": "C", "train": false, "side": "Buda", "district": 10},
    {"id": 45, "x": 8, "y": 8, "type": "D", "train": false, "side": "Pest", "district": 11},
    {"id": 46, "x": 0, "y": 9, "type": "D", "train": false, "side": "Buda", "district":  8},
    {"id": 47, "x": 2, "y": 9, "type": "C", "train": false, "side": "Buda", "district":  9},
    {"id": 48, "x": 3, "y": 9, "type": "A", "train": true , "side": "Buda", "district": 10},
    {"id": 49, "x": 6, "y": 9, "type": "D", "train": false, "side": "Buda", "district": 10},
    {"id": 50, "x": 7, "y": 9, "type": "A", "train": false, "side": "Pest", "district": 11},
    {"id": 51, "x": 8, "y": 9, "type": "C", "train": false, "side": "Pest", "district": 11},
    {"id": 52, "x": 9, "y": 9, "type": "B", "train": false, "side": "Pest", "district": 12}
]


//imp vars:
let time = 0
let timeIntervalId = null;
let isCardDrawn = false;
let cardDrawn = null;
let currentLine = null;
let turnsLeft = 8;
let currRound  = 1;
let scores = 0;
let PP = 0;
let playerName = localStorage.getItem("playerName") ?? "Player";



//arrays or dict:
let gameBoard = []
let completedLines = [];
let connectedStations = [];
let connectedDistricts = {};
let PlayingLines = lines.map(e=>e);
const startStationIds = lines.map(v => v.id);
let choosenForLine = [];
const cards = ["A-side","B-side","C-side","D-side","J-side","A-central","B-central","C-central","D-central","J-central"]
const cardImages = {"A-side" : "./media/a_side",
    "B-side" : "./media/b_side",
    "C-side" : "./media/c_side",
    "D-side" : "./media/d_side",
    "A-central" : "./media/a_central",
    "B-central" : "./media/b_central",
    "C-central" : "./media/c_central",
    "D-central" : "./media/d_central",
    "J-side" : "./media/joker_side",
    "J-central" : "./media/joker_central"
}
let roundScores = {
    "PK" : 0,
    "PM" : 0,
    "PD" : 0,
    "FP" : 0
}
let totalScores = {
    "FP" : 0,
    "PP" : 0,
    "CP2": 0,
    "CP3": 0,
    "CP4": 0
}
const railwayPoints = [0, 1, 2, 4, 6, 8, 11, 14, 17, 21, 25];
//doms:
const drawCardBtn = document.querySelector("#draw-card-btn");
const cardHolder = document.querySelector("#card-holder");
let visualBoard = document.querySelector("#game-board");
let gameScreen = document.querySelector("#game-screen");
// let menuScreen = document.querySelector("#menu-screen")
// let startBtn = document.querySelector("#start-game-btn")
const infoScreen = document.querySelector("#game-hud");
const roundScoreDisplay = document.querySelector("#round-score");
const railwayScoreDisplay = document.querySelector("#railway-score-display");
const errorDisplay = document.querySelector("#errors-display");
const board = document.querySelector("#game-board");
const backBtn = document.querySelector("#back-btn")


function initListeners(){
    drawCardBtn.addEventListener("click",drawCard);
    delegate(visualBoard,"click","div",cellClickManager);
}


function initGameBoard(){
    for(let i = 0; i<= 9; i++){
        let row = []
        let available = []
        for(let station of stations){
            if (station.y  == i){
                available.push(station)
            }
        }
        let index  = 0;
        let idx = null;
        if (available.length != 0){
            idx = available[index].x;
        }

        for (let j = 0; j <= 9; j++){
            if (idx !== null){
                if (j == idx){    
                    available[index].visited = false;
                    available[index].metros = [];         
                    row.push(available[index]);                
                    if (index >= available.length-1){                    
                        idx = 10               
                    }else{
                        index++;
                        idx = available[index].x;
                    }
                }
                else{
                    row.push(null);
                }
            }else{
                row.push(null);
            }  
        }
        gameBoard.push(row);
    }
}

function visualiseGameBoard(){
    
    idx = 1;
    result  = '';
    for(let r = 0; r<gameBoard.length; r++){
        for (let c = 0; c<gameBoard[r].length; c++){
            v = gameBoard[r][c];
            if (v === null){
                result += `<div class="cell" data-visited="false" data-x="${c}" data-y="${r}"></div>`
                
            }else{
                result += `<div class= 'cell station-cell' 
                            data-id="${v.id}" 
                            data-x="${v.x}"
                            data-y="${v.y}"
                            data-type="${v.type}"
                            data-train="${v.train === true}"
                            data-dist = "${v.district}"
                            data-start="${startStationIds.includes(v.id)}"
                            data-visited= "${v.visited}"
                            ></div>`
                
            }
        }
    } 
    
    board.innerHTML = result;
}


function updateInfoScreen(){
    infoScreen.innerHTML  = `
    <div>Player: <span id="hud-player-name">${playerName}</span></div>
        <div>Time: <span id="hud-timer">00:00</span></div>
        <div>Round: <span id="hud-timer">${currRound}</span></div>
        <div>Turns Left <span id="hud-timer">${Math.min(8,turnsLeft)}</span></div>
        <div>Current Line: <span id="hud-current-line" style="color: ${currentLine.color};">${currentLine.name}</span></div>
        <div>Total Score: <span id="hud-total-score">${scores}</span></div>
    `
}


function timerSetting(){
    time++;
    min = Math.floor(time / 60);
    sec = time % 60;
    timerElem = document.querySelector("#hud-timer");
    timerElem.innerHTML = 
    `${String(min).padStart(2, "0")}:
    ${String(sec).padStart(2,"0")}`
}





function cellClickManager(){
    errorDisplay.innerHTML = ``
    if (!cardDrawn){
        errorDisplay.innerHTML = `<p style="background-color: red;">Draw a card First</p>`
        return;
    }
    if ((String(this.className)) === "cell station-cell"){
        this.style.outline = "3px solid green"; 
        if (choosenForLine.length === 0){
            if (connectedStations.length === 0){
                if(this.dataset.id == currentLine.start){
                    let y = Number(this.dataset.y);
                    let x = Number(this.dataset.x);
                    if (gameBoard[y][x].train){
                        if(!gameBoard[y][x].visited){
                            PP++
                        }
                    }
                    this.dataset.visited = "true";
                    gameBoard[y][x].visited = true;
                    choosenForLine[0] = this;
                    connectedStations.push(Number(this.dataset.id));
                    gameBoard[y][x].metros.push(currentLine.id);
                }else{
                    this.style.outline = "2px solid transparent"
                }
            }else{
                this.style.outline = "2px solid transparent"
            }
            
        }else{

            choosenForLine.push(this);
            let drawn = false;
            if (this.dataset.id == 30){
                if(isValidLine()){
                    drawLine()
                    updateGameStatus() 
                    drawn = true;
                }
            }
            
            else if(cardDrawn === "J"){
                if(isValidLine()){
                    drawLine()
                    updateGameStatus()
                    drawn = true;
                }
            }

            else if(this.dataset.type === cardDrawn){
                if(isValidLine()){
                    drawLine()
                    updateGameStatus()
                    drawn = true;
                }            
            }
            if (!drawn){
                this.style.outline = "2px solid transparent";
                choosenForLine.pop();
                errorDisplay.innerHTML =  `<p style="background-color: red;">Not a valid Path.</p>`
            }
        }
    }
}




function drawCard(){
    
    let indx = Math.random();
    indx = Math.floor(indx * cards.length);
    let drawnCard =  cards[indx];
    let cardHolder = document.querySelector("#card-holder");
    cardHolder.innerHTML = `<img src="${cardImages[drawnCard]}.png" alt="Station Card">`
    isCardDrawn = true;
    cardDrawn = drawnCard.at(0);
    turnsLeft--;
    roundManager();
    errorDisplay.innerHTML = ``;
}

function drawLine(){
    let x2 = Number(choosenForLine[1].dataset.x);
    let y2 = Number(choosenForLine[1].dataset.y);
    let x1 = Number(choosenForLine[0].dataset.x);
    let y1 = Number(choosenForLine[0].dataset.y);
    let toDrawLineOn = document.querySelector("#segment-layer")
    toDrawLineOn.innerHTML = toDrawLineOn.innerHTML + 
        `<line x1='${(x1*10)+5}' y1='${(y1*10)+5}' x2='${(x2*10)+5}' 
        y2='${(y2*10)+5}' stroke="${currentLine.color}"></line>`
    

    if(x1 == x2 ){
        let startY = Math.min(y1,y2);
        let endY = Math.max(y1,y2);
        for (let y = startY; y <= endY ; y++){
            let cell = document.querySelector(`.cell[data-x='${x1}'][data-y='${y}']`);
            cell.dataset.visited = "true";
        }

    }else if(y1 == y2){
        let startX = Math.min(x1,x2);
        let endX = Math.max(x1,x2);
        for (let x = startX; x <= endX ; x++){
            let cell = document.querySelector(`.cell[data-x='${x}'][data-y='${y1}']`);
            cell.dataset.visited = "true";
        }
    }else{
        let totalCells = Math.abs(x2-x1);
        let yDir = y1 < y2 ? 1 : -1;
        let xDir = x1 < x2 ? 1 : -1;
        for (let step = 0; step <= totalCells; step++){
            let x = x1 + (step * xDir);
            let y = y1 + (step * yDir);
            let cell = document.querySelector(`.cell[data-x='${x}'][data-y='${y}']`);
            cell.dataset.visited = "true";
        }
    }

    if(checkDenubeCrossing()){
        roundScores["PD"] ++;
    }
 
}
function updateGameStatus(){
    choosenForLine[0].style.outline = "2px solid transparent";
    connectedStations.push(Number(choosenForLine[1].dataset.id));
    choosenForLine[1].dataset.visited = "true";
    cardHolder.innerHTML = `?`;
    let y = Number(choosenForLine[1].dataset.y);
    let x = Number(choosenForLine[1].dataset.x);
    if (gameBoard[y][x].train){
        if(!gameBoard[y][x].visited){
            PP++;
        }
    }
    gameBoard[y][x].visited = true
    gameBoard[y][x].metros.push(currentLine.id);
    let dist = Number(choosenForLine[1].dataset.dist);
    let curDists = connectedDistricts[`${dist}`] ?? null;

    if (curDists === null){
        connectedDistricts[`${dist}`] = 1;
    }else{
        connectedDistricts[[`${dist}`]] = curDists+1;
    }
    let elem = choosenForLine.pop();
    choosenForLine.pop();
    choosenForLine.push(elem);
    isCardDrawn = false;
    cardDrawn = null; 
    updateInfoScreen();
    showScores();
}

function isValidLine(){
    let x2 = Number(choosenForLine[1].dataset.x);
    let y2 = Number(choosenForLine[1].dataset.y);
    let x1 = Number(choosenForLine[0].dataset.x);
    let y1 = Number(choosenForLine[0].dataset.y);
    let result = (x1 === x2 || y1 === y2 || 
    Math.abs(x1-x2) === Math.abs(y1-y2)) 
    && (!connectedStations.includes(Number(choosenForLine[1].dataset.id)));
    if(!result){
        return result;
    }

    if(x1 == x2 ){
        let startY = Math.min(y1,y2);
        let endY = Math.max(y1,y2);

        for (let y = startY + 1; y < endY ; y++){
            let cell = document.querySelector(`.cell[data-x='${x1}'][data-y='${y}']`);
            
            if (cell.className == "cell station-cell"){
                return false;
            }

            if(cell.dataset.visited === "true"  && (cell.className !== "cell station-cell")){
                return false;
            }
        }

    }else if(y1 == y2){
        let startX = Math.min(x1,x2);
        let endX = Math.max(x1,x2);

        for (let x = startX + 1; x < endX ; x++){
            let cell = document.querySelector(`.cell[data-x='${x}'][data-y='${y1}']`);
            if (cell.className == "cell station-cell"){
                return false;
            }


            if(cell.dataset.visited === "true" && (cell.className !== "cell station-cell")){
                return false;
            }
        }

    }else{
        let totalCells = Math.abs(x2-x1);
        let yDir = y1 < y2 ? 1 : -1;
        let xDir = x1 < x2 ? 1 : -1;

        for (let step = 1; step < totalCells; step++){
            let x = x1 + (step * xDir);
            let y = y1 + (step * yDir);

            let cell = document.querySelector(`.cell[data-x='${x}'][data-y='${y}']`);


            if (cell.className == "cell station-cell"){
                console.log(`cell with x=${x} and y=${y} is visited`)
                return false;
            }


            if(cell.dataset.visited === "true" && (cell.className !== "cell station-cell")){
                console.log(`cell with x= ${x} and y=${y} is visited`)
                return false;
            }
        }
        
    }

    if (connectedStations.length != 0){
        for(let idx = 1; idx < connectedStations.length;idx++){
            let csId1 = connectedStations[idx-1];
            let csId2 = connectedStations[idx];
            let cFL1 = choosenForLine[0].dataset.id;
            let cFL2 = choosenForLine[1].dataset.id;

            if ((csId1 == cFL1 && csId2 == cFL2) 
                || 
                (csId2 == cFL1 && csId1 == cFL2)){
                    return false;
            }
        }  
    }


    if(completedLines.length !== 0){
        choosenSt1 = Number(choosenForLine[0].dataset.id);
        choosenSt2 = Number(choosenForLine[1].dataset.id);
        for(let m of completedLines){
            linkSt = m.stations;
            for(let i = 1; i < linkSt.length; i++){
                if((linkSt[i-1] === choosenSt1 && linkSt[i] === choosenSt2)
                    ||
                    (linkSt[i-1] === choosenSt2 && linkSt[i] === choosenSt1)
                ){
                    return false;
                }
            }
        }
    }

    return true;
}


function getNextLine(){
    if (PlayingLines.length === 0){
        return null;
    }
    return PlayingLines.pop();
}

function startRound(n){
    updateTotalScore()
    if (n == 1){
        currentLine = getNextLine();
        timeIntervalId = setInterval(timerSetting,1000);
        cardHolder.innerHTML = "?"; 
        return;  
    }
    else{
        currentLine.stations = connectedStations;
        currentLine.connectedDistricts = connectedDistricts;
        completedLines.push(currentLine);
        currentLine = getNextLine();
        if (currentLine === null){
            endGame();
            return;
        }
        connectedDistricts = {};
        connectedStations = [];
        if (choosenForLine.length !== 0){
            choosenForLine[0].style.outline = "2px solid transparent";
        }
        
        choosenForLine =  [];
        turnsLeft = 7;
        roundScores = {
        "PK" : 0,
        "PM" : 0,
        "PD" : 0,
        "FP" : 0
        }
        
    }
    
    updateInfoScreen();
    showScores();
}

function roundManager(){
    if (currRound === 1 && turnsLeft === 8){
        startRound(1);
        return
    }

    if (turnsLeft == -1){
        startRound(0);
        currRound++;
    }

    else{
        updateInfoScreen();
    }
}
//imp delegate funct:
function delegate(parent, type, selector, handler) {   
    parent.addEventListener(type, function (event) {     
        const targetElement = event.target.closest(selector);     
        if (this.contains(targetElement)) {       
            handler.call(targetElement, event);     
        }   
    });
}

function getRoundScore(){
    let pk = Object.keys(connectedDistricts).length;
    let pm = 0;
    for (let k of Object.keys(connectedDistricts)){
        if (connectedDistricts[k] > pm){
            pm = connectedDistricts[k];
        }
    }

    roundScores["PK"]  = pk;
    roundScores["PM"] = pm;
    roundScores["FP"] = (pk * pm) + roundScores["PD"];
}


function checkDenubeCrossing(){
    xMin = Math.min(choosenForLine[0].dataset.x,choosenForLine[1].dataset.x);
    xMax = Math.max(choosenForLine[0].dataset.x,choosenForLine[1].dataset.x);
    yMin = Math.min(choosenForLine[0].dataset.y,choosenForLine[1].dataset.y);
    yMax = Math.max(choosenForLine[0].dataset.y,choosenForLine[1].dataset.y);



    if (yMin <= 2 && yMax <= 2){
        return (xMin <= 5 && xMax >= 6 || xMax <= 5 && xMin >= 6);
    }else if (yMin <=2 && yMax <= 7){
        return (xMin <= 4  && xMax >= 5 || xMax <= 4  && xMin >= 5);
    }else if (yMin <= 2 && YMax >= 8){
        return (xMin <= 4 && xMax  >= 7 || xMax <= 4 && xMin  >= 7);
    }else if(yMin <= 7 && yMax <= 7){
        return (xMin <= 4 && xMax >=5 || xMax <= 4 && xMin >=5);
    }
    else{
        return (xMin <= 6 && xMax >= 7 || xMax <= 6 && xMin >= 7);
    }
}

function showScores(){
    getRoundScore();
    roundScoreDisplay.innerHTML = 
    `
        <div>Districts (PK): <span id="score-pk">${roundScores["PK"]}</span></div>
        <div>Max in District (PM): <span id="score-pm">${roundScores["PM"]}</span></div>
        <div>Danube Crossings (PD): <span id="score-pd">${roundScores["PD"]}</span></div>
        <div><strong>Round Total (FP): <span id="score-fp">${roundScores["FP"]}</span></strong></div>
    `
    
    let span = ``
    for(let i = 0; i<railwayPoints.length; i++){
        if(i === PP){
            span += `<span style="background-color: crimson;">${railwayPoints[i]}</span>`
        }else{
            span+= `<span>${railwayPoints[i]}</span>`
        }
    }


    railwayScoreDisplay.innerHTML = `<label>Railway Points (PP) </label>
    <div class="slider-track">` + 
    span + `</div>`

}

function updateTotalScore(){
    totalScores["FP"] += roundScores["FP"];
    totalScores["PP"] = railwayPoints[PP];
    scores = 0;
    for(let r = 0; r < 10; r++){
        for(let c = 0; c<10; c++){
            if(gameBoard[r][c] !== null){
                let len = gameBoard[r][c].metros.length;
                if(len == 2){
                    totalScores["CP2"]++;
                }else if (len === 3){
                    totalScores["CP3"]++;

                }else if (len === 4){
                    totalScores["CP4"]++;
                }
            }
        }
    }
    scores += totalScores["FP"];
    scores += totalScores["PP"];
    scores += (2 * totalScores["CP2"]);
    scores += (5 * totalScores["CP3"]);
    scores += (9 * totalScores["CP4"]);
}
function endGame(){
    isCardDrawn = false;
    board.innerHTML = ``;
    drawCardBtn.removeEventListener("click",drawCard);
    drawCardBtn.addEventListener("click",function(){
        errorDisplay.innerHTML = `<p style="background-color: green;">Game Has Ended.</p>`
    });
    cardHolder.innerHTML = `?`;
    roundScoreDisplay.innerHTML = 
    `
        <div>Sum(PF): <span id="score-pk">${totalScores["FP"]}</span></div>
        <div>CP2: <span id="score-pm">${totalScores["CP2"]}</span></div>
        <div>CP3: <span id="score-pd">${totalScores["CP3"]}</span></div>
        <div><strong>CP4: <span id="score-fp">${totalScores["CP4"]}</span></strong></div>
    `

    visualBoard.removeEventListener("click",cellClickManager);

    delegate(visualBoard,"click","div",function(){
        errorDisplay.innerHTML = `<p style="background-color: black;">Game Has Ended.</p>`
    });

    clearInterval(timeIntervalId);
    
    finalTime = 
    `${String(min).padStart(2, "0")}:${String(sec).padStart(2,"0")}`

    infoScreen.innerHTML  = `
    <div>Player: <span id="hud-player-name">${playerName}</span></div>
        <div>Time: <span id="hud-timer">${finalTime}</span></div>
        <div>Round: <span id="hud-timer">4</span></div>
        <div>Turns Left <span id="hud-timer">--</span></div>
        <div>Current Line: <span id="hud-current-line">--</span></div>
        <div>Total Score: <span id="hud-total-score">${scores}</span></div>
    `
    saveScores(finalTime);
    backBtn.addEventListener("click",function(){
        window.location.href = "index.html";
    })
    backBtn.style.display = "flex";
    localStorage.removeItem("playerName");
}
function saveScores(fTime){
    let fs = {
        "Name": (playerName.length === 0 ? "Unknown" : playerName),
        "Scores" : scores,
        "Time" : fTime
    }


    let pastScores = JSON.parse(localStorage.getItem("metroRecord")) ?? []
    pastScores.push(fs);

    pastScores.sort((a,b)=> b.Scores - a.Scores);
    pastScores.splice(5)
    localStorage.setItem("metroRecord",JSON.stringify(pastScores))
}
function getPlayingLines(){
    let list = [];
    for(let i = 0; i < 3; i++){
        let indx = Math.random();
        indx = Math.floor(indx * PlayingLines.length);
        list.push(PlayingLines[indx]);
        let temp = PlayingLines[indx];
        PlayingLines[indx] = PlayingLines[PlayingLines.length - 1];
        PlayingLines[PlayingLines.length - 1] = temp;
        PlayingLines.pop()
    }
    list.push(PlayingLines.pop());

    PlayingLines = list;
}
function startGame(){
    getPlayingLines();
    initGameBoard()
    visualiseGameBoard()
    initListeners()
    gameScreen.style.display = 'flex';
    roundManager()
    
}
startGame();

