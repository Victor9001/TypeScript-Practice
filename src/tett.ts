const number = [10, 20, 30];
const result = number.findIndex((n) => n === 99);
console.log(result);


const numbers = [10, 20, 30];
numbers[1] = 99;
console.log(numbers);
//          ^^^^^^^ the whole array, not numbers[1]

const first = checkRepo.getAll()[0];
console.log("Before:", first.status);

const next = advanceStatus(first);
console.log("After calling advanceStatus:", next.status);
console.log("Did first change too?", first.status);

console.log("Before update:", checkRepo.getAll()[0].status);

const updatedFirst = advanceStatus(checkRepo.getAll()[0]);
checkRepo.update(updatedFirst);

console.log("After update:", checkRepo.getAll()[0].status);
 renderOrder(checkRepo.getAll()[0]);




 const firstHolder = document.getElementById("01");
  const firstButton = firstHolder?.querySelector(".btn-1");

  firstButton?.addEventListener("click", () => {
    
    const order = checkRepo.findById("01");
    if(!order) return;

    const updated = advanceStatus(order);
    checkRepo.update(updated);
    renderOrder(updated);

  });