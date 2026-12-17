let sevenCount = 0;
for (let i = 1; i <= 200; i++) {
  if (i % 7 === 0) {
    console.log(i);
    sevenCount++;
  }
}
console.log("Total: " + sevenCount);