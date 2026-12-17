for (let i = 1; i <= 10; i++) {
  let amount = Math.floor(Math.random() * 100001);
  if (amount === 0) {
    console.log("Rs. " + amount + " - Invalid Amount");
  } else if (amount <= 50000) {
    console.log("Rs. " + amount + " - Withdrawal Allowed");
  } else {
    console.log("Rs. " + amount + " - Limit Exceeded");
  }
}