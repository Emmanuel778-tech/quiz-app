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

// TODO: Declare a variable to keep track of which question (index) we are on
let index = 0;

function showNextQuestion() {
    // TODO: Get the current question
    let question = questions[index];
    
    // TODO: Set the text of the question element
    let questionElem = document.getElementById("question");
    questionElem.innerText = question.question;

    // TODO: Set the text of each option element
    let option1Text = document.getElementById("option1Text");
    option1Text .innerText = question.option1;

    let option2Text = document.getElementById("option2Text");
    option2Text .innerText = question.option2;

    let option3Text = document.getElementById("option3Text");
    option3Text .innerText = question.option3;

    let option4Text = document.getElementById("option4Text");
    option4Text .innerText = question.option4;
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
of (option1.checked); {
    console.log("Opttion1 Picked");
}
    // TODO: Add one to the question index

    // TODO: Load the next question
}

function checkAnswers() {
    // TODO: Iterate through the user answers array and count how many are correct

    // TODO: Show an alert to the user with how many they got right out of the total

    // TODO: Reset and start over
}