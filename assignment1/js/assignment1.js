let student = {
    math: 85,
    science: 90,
    english: 88
}

for (let subject in student) {
    let score = (`${subject.charAt(0).toUpperCase() + subject.slice(1)} score is ${student[subject]}`);
    console.log(score);
}