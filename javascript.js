// const questions = [
//   {
//     question: "What is Tailwind CSS?",
//     answers: [
//       { text: "JavaScript framework", correct: false },
//       { text: "Utility-first CSS framework", correct: true },
//       { text: "CSS preprocessor", correct: false },
//       { text: "UI design tool", correct: false }
//     ]
//   },
//   {
//     question: "Which class adds padding in Tailwind CSS?",
//     answers: [
//       { text: "margin-4", correct: false },
//       { text: "pd-4", correct: false },
//       { text: "p-4", correct: true },
//       { text: "pad-4", correct: false }
//     ]
//   },
//   {
//     question: "Which prefix is used for margin?",
//     answers: [
//       { text: "p-", correct: false },
//       { text: "m-", correct: true },
//       { text: "sp-", correct: false },
//       { text: "mg-", correct: false }
//     ]
//   },
//   {
//     question: "Tailwind spacing values usually range from?",
//     answers: [
//       { text: "1–10", correct: false },
//       { text: "0–100", correct: false },
//       { text: "0–16", correct: true },
//       { text: "5–50", correct: false }
//     ]
//   },
//   {
//     question: "Which class sets text color to blue?",
//     answers: [
//       { text: "color-blue", correct: false },
//       { text: "text-blue", correct: false },
//       { text: "text-blue-500", correct: true },
//       { text: "font-blue", correct: false }
//     ]
//   },
//   {
//     question: "Tailwind color shades range from?",
//     answers: [
//       { text: "1 to 100", correct: false },
//       { text: "10 to 500", correct: false },
//       { text: "50 to 900", correct: true },
//       { text: "100 to 1000", correct: false }
//     ]
//   },
//   {
//     question: "Which class sets font size?",
//     answers: [
//       { text: "font-lg", correct: false },
//       { text: "text-lg", correct: true },
//       { text: "size-lg", correct: false },
//       { text: "fs-lg", correct: false }
//     ]
//   },
//   {
//     question: "Which class makes text bold?",
//     answers: [
//       { text: "text-bold", correct: false },
//       { text: "font-heavy", correct: false },
//       { text: "font-bold", correct: true },
//       { text: "bold-text", correct: false }
//     ]
//   },
//   {
//     question: "How do you center text horizontally?",
//     answers: [
//       { text: "text-center", correct: true },
//       { text: "align-center", correct: false },
//       { text: "center-text", correct: false },
//       { text: "justify-center", correct: false }
//     ]
//   },
//   {
//     question: "Which class adds underline to text?",
//     answers: [
//       { text: "text-line", correct: false },
//       { text: "underline", correct: true },
//       { text: "text-underline", correct: false },
//       { text: "line-text", correct: false }
//     ]
//   },
//   {
//     question: "Which class sets full width?",
//     answers: [
//       { text: "w-100", correct: false },
//       { text: "width-full", correct: false },
//       { text: "w-full", correct: true },
//       { text: "full-w", correct: false }
//     ]
//   },
//   {
//     question: "Which class enables Flexbox?",
//     answers: [
//       { text: "flexbox", correct: false },
//       { text: "d-flex", correct: false },
//       { text: "flex", correct: true },
//       { text: "display-flex", correct: false }
//     ]
//   },
//   {
//     question: "Which class makes flex items column direction?",
//     answers: [
//       { text: "flex-row", correct: false },
//       { text: "flex-col", correct: true },
//       { text: "flex-column", correct: false },
//       { text: "column-flex", correct: false }
//     ]
//   },
//   {
//     question: "Which class aligns items vertically in flex?",
//     answers: [
//       { text: "justify-center", correct: false },
//       { text: "align-center", correct: false },
//       { text: "items-center", correct: true },
//       { text: "content-center", correct: false }
//     ]
//   },
//   {
//     question: "Which class aligns items horizontally in flex?",
//     answers: [
//       { text: "items-center", correct: false },
//       { text: "justify-center", correct: true },
//       { text: "align-center", correct: false },
//       { text: "flex-center", correct: false }
//     ]
//   },
//   {
//     question: "Which class creates a grid container?",
//     answers: [
//       { text: "display-grid", correct: false },
//       { text: "grid-box", correct: false },
//       { text: "grid", correct: true },
//       { text: "grid-layout", correct: false }
//     ]
//   },
//   {
//     question: "Which class creates 3 grid columns?",
//     answers: [
//       { text: "grid-3", correct: false },
//       { text: "grid-cols-3", correct: true },
//       { text: "cols-3", correct: false },
//       { text: "grid-column-3", correct: false }
//     ]
//   },
//   {
//     question: "Which class adds space between grid items?",
//     answers: [
//       { text: "space-4", correct: false },
//       { text: "gap-4", correct: true },
//       { text: "grid-gap-4", correct: false },
//       { text: "spacing-4", correct: false }
//     ]
//   },
//   {
//     question: "Which class makes element span 2 columns?",
//     answers: [
//       { text: "span-2", correct: false },
//       { text: "col-span-2", correct: true },
//       { text: "grid-span-2", correct: false },
//       { text: "column-2", correct: false }
//     ]
//   },
//   {
//     question: "Which prefix is used for small screens?",
//     answers: [
//       { text: "xs:", correct: false },
//       { text: "sm:", correct: true },
//       { text: "md:", correct: false },
//       { text: "lg:", correct: false }
//     ]
//   },
//   {
//     question: "What screen size does md represent?",
//     answers: [
//       { text: "640px", correct: false },
//       { text: "768px", correct: true },
//       { text: "1024px", correct: false },
//       { text: "1280px", correct: false }
//     ]
//   },
//   {
//     question: "Which class means half width on medium screens?",
//     answers: [
//       { text: "w-1/2", correct: false },
//       { text: "md:w-1/2", correct: true },
//       { text: "lg:w-1/2", correct: false },
//       { text: "sm:w-1/2", correct: false }
//     ]
//   },
//   {
//     question: "Tailwind responsive classes work using?",
//     answers: [
//       { text: "JavaScript", correct: false },
//       { text: "Media queries", correct: true },
//       { text: "Inline styles", correct: false },
//       { text: "External plugins", correct: false }
//     ]
//   }
// ];

// const questionElement = document.getElementById("question");
// const answerBtn = document.getElementById("answer-btn");
// const nextBtn = document.getElementById("next-btn");

// let currentQuestionIndex =0;
// let score =0;
// function startQuiz(){
//     currentQuestionIndex =0;
//     score =  0;
//     nextBtn.innerHTML = "Next";
//     showQuestion()

// }

// function showQuestion(){
//     resetState()
//     let currentQuestion = questions[currentQuestionIndex];
//     let questionNo = currentQuestionIndex + 1;
//     questionElement.innerHTML = questionNo + ". "+currentQuestion.question;

//     currentQuestion.answers.forEach(answer => {
//         const button = document.createElement("button");
//         button.innerHTML = answer.text;
//         button.classList.add("btn");
//         answerBtn.appendChild(button);
//         if (answer.correct) {
//             button.dataset.correct = answer.correct
//         }
//         button.addEventListener("click",selectAnswer)
//     });
// }

    
//  function resetState(){
//     nextBtn.style.display = "none"
//     while (answerBtn.firstChild) {
//         answerBtn.removeChild(answerBtn.firstChild)
//     }
//  }

// function selectAnswer(e){
//     const selectBtn = e.target;
//     const isCorrect = selectBtn.dataset.correct === "true";
//     if (isCorrect) {
//         selectBtn.classList.add("correct")
//         score++
//     }else{
//         selectBtn.classList.add("incorrect")
//     }
//     Array.from(answerBtn.children).forEach(button => {
//         if (button.dataset.correct === "true") {
//             button.classList.add("correct")
//         }
//         button.disabled = true;
//     });
//     nextBtn.style.display = "block"
// }


// function showScore(){
//     resetState();
//     questionElement.innerHTML = `you score ${score} out of ${questions.length}!`
//     nextBtn.innerHTML = "play Again"
//     nextBtn.style.display = "block"
// }

// function handleNextBtn(){
//     currentQuestionIndex ++;
//     if (currentQuestionIndex < questions.length) {
//         showQuestion()
//     }else{
//         showScore()
//     }
// }

// nextBtn.addEventListener("click", ()=>{
//     if (currentQuestionIndex < questions.length) {
//         handleNextBtn()
//     }
//     else{
//         startQuiz();
        
//     }
// })

// startQuiz();


