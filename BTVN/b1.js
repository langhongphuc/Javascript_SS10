const player = {
    name: "Messi",
    position: "Forward", 
    age: 36,
    goals: 25,
    assists: 15,
};

const showPlayerInfo = (player) => {
    console.log("Tên: ", player.name);
    console.log("Vị trí: ", player.position);
    console.log("Tên: ", player.age);
    console.log("Tên: ", player.goals);
    console.log("Tên: ", player.assists);

    const total = player.goals + player.assists;
    console.log("Tổng đóng góp: ", total);
};

showPlayerInfo(player);