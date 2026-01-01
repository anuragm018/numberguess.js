let min = 1;
let max = 50;
let answer = Math.floor(Math.random() * (max - min + 1)) + min;

let attempt = 0;
let guess;
let running = true;

while (running) {
    guess = window.prompt(`Enter a number between ${min} and ${max}`);
    guess = Number(guess);

    if (Number.isNaN(guess)) {
        window.alert("Please enter a valid number");
    } 
    else if (guess < min || guess > max) {
        window.alert("Number out of range");
    } 
    else {
        attempt++;

        if (guess < answer) {
            window.alert("Guessed value is TOO LOW");
        } 
        else if (guess > answer) {
            window.alert("Guessed value is TOO HIGH");
        } 
        else {
            window.alert(`🎉 Correct! The answer was ${answer}
Attempts: ${attempt}`);
            running = false; 
        }
    }
}

