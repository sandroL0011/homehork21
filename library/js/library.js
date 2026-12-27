const FREE_DAYS = 3;
const MAX_FINE = 20;

// პასუხის შემოწმება: ცარიელი არ არის, მთელი რიცხვია და 0-დან max-მდეა
const isValidNumber = (text, max) => text.trim() !== '' && Number(text) % 1 === 0 && Number(text) >= 0 && Number(text) <= max;

function readNumber(message, max) {
  let answer = prompt(message);

  while (answer !== null && !isValidNumber(answer, max)) {
    answer = prompt(`ჩაწერე რიცხვი 0-დან ${max}-მდე:`);
  }

  if (answer === null) {
    return null;
  }

  return Number(answer);
}

function getFine(days) {
  let fine = 0;

  for (let day = 1; day <= days; day++) {
    if (day > 10) {
      fine += 2;
    } else if (day > FREE_DAYS) {
      fine += 1;
    }
  }

  if (fine > MAX_FINE) {
    fine = MAX_FINE;
  }

  return fine;
}

function applyDiscount(amount, isStudent) {
  let result = amount;

  if (isStudent) {
    result = amount / 2;
  }

  return result;
}

const formatPrice = (amount) => `${amount} ₾`;

const days = readNumber('რამდენი დღით დააგვიანე? (0–60)', 60);
if (days === null) {
  console.log('გამოთვლა გაუქმდა');
} else {
  const debt = readNumber('წინა ვალი ლარებში (0–50):', 50);

  if (debt === null) {
    console.log('გამოთვლა გაუქმდა');
  } else {
    const fine = getFine(days);
    const total = applyDiscount(fine, confirm('მოსწავლე ხარ?')) + debt;
    console.log(`დაგვიანება: ${days} დღე`);
    console.log(`ჯარიმა: ${formatPrice(fine)}`);
    console.log(`გადასახდელი: ${formatPrice(total)}`);
  }
}
