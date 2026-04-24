console.log("Script started");

/* Questions objects should be formatted like this:
{
    question: "What is the capital of Arizona?",
    option1: "Tucson",
    option2: "Phoenix",
    option3: "Yuma",
    option4: "Flagstaff",
    answer: "Phoenix"
}
*/

// TODO: Create an array of objects to store the questions, options, and answer
let questions = [
    {
        question: "What Is the Capital of Arizona?",
        option1: "Tucson",
        option2: "Phoenix",
        option3: "FlagStaff",
        option4: "Oracle",
        answer: "Phoenix"
    },
    {
        question: "What year was Arizona founded?",
        option1: "2001",
        option2: "1987",
        option3: "1912",
        option4: "1932",
        answer: "1912"
    }
]
// TODO: Declare an empty array that will hold the user's answers
let userAnswers = [];

// TODO: Declare a variable to keep track of which question (index) we are on
let index = 0;

function showNextQuestion() {
        //check amnswers
        if  (index >= questions.length) {
            checkAnswers();
            return;
        }
    // TODO: Get the current question
    let question = questions[index];
    
    // TODO: Set the text of the question element
    let questionElem = document.getElementById("question");
    questionElem.innerText = question.question;

    // TODO: Set the text of each option element
    let option1text = document.getElementById("option1text");
    option1text.innerText = question.option1;

    let option2text = document.getElementById("option2text");
    option2text .innerText = question.option2;

    let option3text = document.getElementById("option3text");
    option3text .innerText = question.option3;

    let option4text = document.getElementById("option4text");
    option4text .innerText = question.option4;
}

// TODO: Call showNextQuestion to load the first question when the page loads
showNextQuestion();

function submitAnswer(event) {
    console.log("Submit clicked");
    event.preventDefault();
    // TODO: Prevent the form from reloading the page

    // Get the radio button input elements
    let option1 = document.getElementById("option1");
    let option2 = document.getElementById("option2");
    let option3 = document.getElementById("option3");
    let option4 = document.getElementById("option4");

    // TODO: Get the current question
    let question = questions[index];

    // TODO: Use a conditional (if/else-if) to check which option was clicked and push the option text into the userAnswer array
if (option1.checked) {
    console.log("Option1 Picked");
    userAnswers.push(question.option1);
}
else if (option2.checked) {
    userAnswers.push(question.option2);
}
else if (option3.checked) {
    userAnswers.push(question.option3);
}
else if (option4.checked) {
    userAnswers.push(question.option4);
}
else {
    alert("You must select an answer");
    return;
}
console.log(userAnswers);
    // TODO: Add one to the question index
    index = index + 1;
    // TODO: Load the next question

}

function checkAnswers() {
    // TODO: Iterate through the user answers array and count how many are correct
    console.log("Checking Answers");
    let correct = 0;
    for (let i = 0; i < userAnswers.length; i++) {
        if (userAnswers[i] === questions[i].answer) {
            correct = correct + 1;
        }
    }
    // TODO: Show an alert to the user with how many they got right out of the total
    alert("You got " + correct + " out of " + questions.length + " correct!");
    // TODO: Reset and start over
    userAnswers = [];
    index = 0;
    showNextQuestion();
}