let guess = prompt("Guess the number");
let max = prompt("enter the max number")
let random = Math.floor(Math.random() * max) + 1;
while (true) {
    if (guess == "quit") {
        break;   
    } 
    if (random == guess) {
        console.log(random);
        alert1 = alert("correct!")
        console.log("guessed it right! , The number is "+ guess)
        break;
    } else if (guess < random) {
        guess = prompt("your guess was too small , please try again");
    }
    else if (guess > random) {
        guess = prompt("your guess was too big, please try again");
    }
    


    else { 
        guess=prompt("wrong guess,please try again");
    
}
}