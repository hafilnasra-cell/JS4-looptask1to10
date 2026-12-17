let eventCount = 0;
let oddCount = 0;
for(let i = 1; i <= 100; i++) {
    console.log(i);
    if (i % 2 === 0) {
        eventCount++;
    } else {
        oddCount++;
    }
}
console.log("Event count: " + eventCount);
console.log("Odd count " + oddCount); 
