// 1
const color = 'წითელი';

function paint() {
  const color = 'ლურჯი';
  console.log(color);
}

paint();
console.log(color);
// ვარაუდი: ლურჯი, შემდეგ წითელი — ფუნქციის ლოკალური color გარე ცვლადს არ ცვლის.

// 2
let score = 1;

function win() {
  score += 10;
}

win();
win();
console.log(score);
// ვარაუდი: 21 — ფუნქცია გარე score-ს ცვლის ორჯერ.

// 3
function getNext() {
  let count = 10;
  count++;
  return count;
}

getNext();
getNext();
console.log(getNext());
// ვარაუდი: 11 — ყოველი გამოძახებისას ახალი ლოკალური count იწყება 10-ით.

// 4
if (true) {
  var first = 'var';
  let second = 'let';
}

console.log(first);
console.log(second);
// ვარაუდი: ჯერ var, შემდეგ ReferenceError — var ფუნქციის ფარგლებს სცდება, let კი ბლოკის ფარგლებს არა.

// 5
for (let i = 1; i <= 3; i++) {
  let double = i * 2;
  console.log(double);
}

console.log(double);
// ვარაუდი: 2, 4, 6, შემდეგ ReferenceError — double ციკლის ბლოკშია.

// 6
let temperature = 20;

function showTemperature() {
  console.log(temperature);
  let temperature = 35;
}

showTemperature();
// ვარაუდი: ReferenceError — ლოკალური temperature-ის TDZ-ში წაკითხვა ხდება ინიციალიზაციამდე.

