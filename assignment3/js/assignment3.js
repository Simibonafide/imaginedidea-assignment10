let word = "banana";
count = 0;

for (let i = 0; i < word.length; i++) {
    if (word[i] === 'a') {
        count++
    }
}

console.log(count);
console.log(`The letter 'a' appears ${count} times`);


