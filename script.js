const friends = ["Mango", "Poly", "Kiwi", "Ajax"];

let string = "";

for (let i = 0; i < friends.length; i++) {
  string += friends[i];

  if (i < friends.length - 1) {
    string += ",";
  }
}

console.log(string);

const fruit = ["Mango", "Poly", "Kiwi", "Ajax"];

let str = fruit.join(",");

console.log(str);

const cards = [
  "Карточка-1",
  "Карточка-2",
  "Карточка-3",
  "Карточка-4",
  "Карточка-5",
];

console.log(cards);

const cardToRemove = "Карточка-3";

const index = cards.indexOf(cardToRemove);

if (index !== -1) {
  cards.splice(index, 1);
}

console.log(cards);

const cardToInsert = "Карточка-6";

cards.splice(2, 0, cardToInsert);

console.log(cards);

const cardToUpdate = "Карточка-4";

const indexToUpdate = cards.indexOf(cardToUpdate);

if (indexToUpdate !== -1) {
  cards.splice(indexToUpdate, 1, "Карточка-4 (оновлена)");
}

console.log(cards);
