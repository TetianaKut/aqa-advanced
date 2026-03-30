function checkOrder(available, ordered) {
  let check;
  if (ordered === 0) {
    check = "Your order is empty";
  } else if (available < ordered) {
    check = "Your order is too large, we don't have enough goods";
  } else {
    check = "Your order is accepted";
  }
  return check;
}
const result = checkOrder(300, 100);
console.log(result);