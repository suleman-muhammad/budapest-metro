const scoreScreen = document.querySelector("#scores-screen")


let scoreTable = document.querySelector("#scores-table-body")
    scoreScreen.style.display = 'flex';

    let sc = JSON.parse(localStorage.getItem("metroRecord")) ?? [];
    if (sc.length === 0){
        result = `<tr><td colspan="4">No previous game found.</td></tr>`
    }else{
        result = sc.map(function(player,index) {
            return `<tr>
                        <td>${index + 1}</td>
                        <td>${player.Name}</td>
                        <td>${player.Scores}</td>
                        <td>${player.Time}</td>
                    </tr>`;
        });

    }
    scoreTable.innerHTML = result;