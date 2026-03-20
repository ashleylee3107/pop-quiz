let score = 0;

alert("Hello! Welcome to this short pop quiz!");

//question 1
const question1 = Number(
  prompt(`What is the capital of Spain?
    [1] Madrid
    [2] Barcelona`),
);

if (Number.isNaN(question1)) {
  alert("You must enter a number.");
} else if (question1 < 1 || question1 > 2) {
  alert("Your number must be 1 or 2");
} else {
  if (question1 === 1) {
    alert("You are correct! hurray.");
    score++;
  } else {
    alert("Oh no! It's wrong :(");
  }
}
//question 2
const question2 = Number(
  prompt(`What planet do we live on?
    [1] Mars
    [2] Earth`),
);

if (Number.isNaN(question2)) {
  alert("You must enter a number.");
} else if (question2 < 1 || question2 > 2) {
  alert("Your number must be 1 or 2");
} else {
  if (question2 === 2) {
    alert("You are correct! hurray.");
    score++;
  } else {
    alert("Oh no! It's wrong :(");
  }
}
//question 3
const question3 = Number(
  prompt(`What colors are bananas? (usually)
    [1] Green
    [2] Purple
    [3] Yellow
    [4] Rainbow`),
);

if (Number.isNaN(question3)) {
  alert("You must enter a number.");
} else if (question3 < 1 || question3 > 4) {
  alert("Your number must be between 1 and 4.");
} else {
  if (question3 === 3) {
    alert("You are correct! hurray.");
    score++;
  } else {
    alert("Oh no! It's wrong :(");
  }
}
//question 4
const question4 = Number(
  prompt(`Which country is famous for sushi?
    [1] India
    [2] China
    [3] Germany
    [4] Japan`),
);

if (Number.isNaN(question4)) {
  alert("You must enter a number.");
} else if (question4 < 1 || question4 > 4) {
  alert("Your number must be between 1 and 4.");
} else {
  if (question4 === 4) {
    alert("You are correct! hurray.");
    score++;
  } else {
    alert("Oh no! It's wrong :(");
  }
}

//question 5
const question5 = Number(
  prompt(`Which is a continent?
    [1] Africa
    [2] Florida
    [3] Ice Age
    [4] Russia`),
);

if (Number.isNaN(question5)) {
  alert("You must enter a number.");
} else if (question5 < 1 || question5 > 4) {
  alert("Your number must be between 1 and 4.");
} else {
  if (question5 === 1) {
    alert("You are correct! hurray.");
    score++;
  } else {
    alert("Oh no! It's wrong :(");
  }
}

if (score === 0) {
  alert(`Your score is ${score}. Try harder next time.`);
} else if (score <= 4) {
  alert(`Your score is ${score}. You got some right!`);
} else {
  alert(`Your score is ${score}. You got all of them right!`);
}
