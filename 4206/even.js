let numbers = [10, 15, 22, 37, 48, 51];

for (let num of numbers) {
    console.log(`${num} is ${num % 2 === 0 ? "Even" : "Odd"}`);
}