let array = []; // Thông qua index
console.log(typeof array);

// Object:
// Thuộc tính (key - tên của thuộc tính : value - giá trị của thuộc tính)

// Khởi tạo Object
let person = {};

let person_v2 = {
    id: 0,
    fullName: "Đạt bé bỏng",
    age: 19,
    sex: "Male",
    "full name": "Đạt đẹp trai",
};

console.log(person_v2);

// CRUD: Create - Read - Update - Delete

// Read

// Dot notation vs Bracket notation
// Cách 1: Dot notation
console.log(`Tên của bạn là: ${person_v2.fullName}`);

// Cách 2: Bracket notation
console.log(`Tên của bạn là theo cách 2 là: ${person_v2["full name"]}`);

// Create
person_v2.email = "đatz@gmail.com";

person_v2.handleSay = () => {
    console.log("Xin chào các bạn mình là đạt bé bỏng");
};

console.log(person_v2.handleSay());

// Update
person_v2.age = 20;

// Delete
delete person_v2["full name"];
console.log(person_v2);

let animalDog = {
    name: "Join",
    age: 2,
};

let person_v5 = {
    email: "cute@gmail.com",
}

let animalCat = {
    ...animalDog,
    ...person_v5,
    age: 3,
    id: 0,
};

console.log(animalCat);

// Array Object

const players = [
    { id: 0, name: "Đạt bé bỏng", age: 19, goals: -1},
    { id: 1, name: "Bệu", age: 19, goals: 0},
];

// In ra màn hình các cầu thủ ghi bàn phản lướt nhà (goal < 0)
// Hiển thị ra theo format Tên - số bàn phản lướt
let listPlayer = players.filter((player) => {
    return player.goals < 0;
});

listPlayer.forEach((player) => {
    console.log(`${player.name} - ${player.goals}`);
});

// Object lồng
let person_max = {
    id: 1,
    fullName: {
        firstName: "Đạt",
        lastName: "Bé Bỏng",
    },
};

console.log(person_max.fullName.firstName);

// Duyệt qua Object

console.log(Object.keys(person_v2));
console.log(Object.values(person_v2));
console.log(Object.entries(person_v2));