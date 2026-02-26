const player = {
    name: "De Bruyne",
    position: "Midfielder",
    goals: 8,
    assists: 25,
    matchesPlayed: 35,
};

const addPerformanceScore = (player) => {
    const efficiency = (player.goals + player.assists) / player.matchesPlayed;
    player.performancePerMatch = Number(efficiency.toFixed(2));

    if (player.performancePerMatch >= 1) {
        player.isKeyPlayer = true;
    } else {
        player.isKeyPlayer = false;
    }

    console.log(player);
}

addPerformanceScore(player);