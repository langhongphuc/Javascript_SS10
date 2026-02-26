const players = [
    { name: "Messi", years: 18, salary: 100 },
    { name: "Ronaldo", years: 20, salary: 95 },
    { name: "Neymar", years: 12, salary: 90 },
    { name: "Mbappe", years: 7, salary: 85 },
    { name: "Haaland", years: 5, salary: 80 },
    { name: "Modric", years: 22, salary: 70 },
    { name: "Benzema", years: 19, salary: 75 }
];

const analyzeSalary = (minYears, teamPlayers) => {
    let totalSalary = 0;
    let highestPaid = null;
    let lowestPaid = null;

    for (let i = 0; i < teamPlayers.length; i++) {
    if (teamPlayers[i].years >= minYears) {
        let player = teamPlayers[i];
        totalSalary += player.salary;

        if (highestPaid === null || player.salary > highestPaid.salary) {
            highestPaid = { name: player.name, salary: player.salary };
        }

        if (lowestPaid === null || player.salary < lowestPaid.salary) {
            lowestPaid = { name: player.name, salary: player.salary };
        }
    }
}

return {
    totalSalary: totalSalary,
    highestPaid: highestPaid,
    lowestPaid: lowestPaid
};

}

console.log(analyzeSalary(10, players));