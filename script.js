const themeToggle=document.getElementById("themeToggle");
const menuToggle=document.getElementById("menuToggle");
const navLinks=document.querySelector(".nav-links");

themeToggle.addEventListener("click",()=>{
  document.body.classList.toggle("dark");
  themeToggle.textContent=document.body.classList.contains("dark")?"☀":"☾";
  localStorage.setItem("theme",document.body.classList.contains("dark")?"dark":"light");
});
if(localStorage.getItem("theme")==="dark"){document.body.classList.add("dark");themeToggle.textContent="☀"}

menuToggle.addEventListener("click",()=>navLinks.classList.toggle("open"));
navLinks.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>navLinks.classList.remove("open")));

const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{if(entry.isIntersecting)entry.target.classList.add("visible")});
},{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));

const questions=[
 {q:"Which statement best describes Artificial Intelligence?",a:["A type of computer cable","Methods that enable computers to perform tasks associated with intelligence","A programming language","A computer monitor"],c:1},
 {q:"What does machine learning primarily use to learn patterns?",a:["Data and examples","Only handwritten rules","A keyboard","Internet speed"],c:0},
 {q:"What is Generative AI designed to do?",a:["Only store files","Generate new content such as text or images","Replace computer hardware","Measure temperature"],c:1},
 {q:"Which field helps computers understand images and video?",a:["Computer Vision","Word Processing","Networking","Databases"],c:0},
 {q:"Which decade saw major modern deep-learning breakthroughs?",a:["1950s","1970s","2010s","1890s"],c:2}
];
let current=0,score=0,answered=false;
const questionEl=document.getElementById("question"),answersEl=document.getElementById("answers"),feedback=document.getElementById("quizFeedback"),nextBtn=document.getElementById("nextBtn"),progress=document.getElementById("progressBar"),count=document.getElementById("questionCount"),scoreLabel=document.getElementById("scoreLabel");

function loadQuestion(){
 const item=questions[current]; answered=false;
 count.textContent=`Question ${current+1} of ${questions.length}`;
 scoreLabel.textContent=`Score: ${score}`;
 progress.style.width=`${(current/questions.length)*100}%`;
 questionEl.textContent=item.q; feedback.textContent=""; feedback.className="quiz-feedback";
 answersEl.innerHTML="";
 item.a.forEach((answer,i)=>{
   const btn=document.createElement("button");btn.className="answer";btn.textContent=answer;
   btn.addEventListener("click",()=>chooseAnswer(i));answersEl.appendChild(btn);
 });
 nextBtn.textContent=current===questions.length-1?"See my result →":"Next question →";
}
function chooseAnswer(i){
 if(answered)return; answered=true;
 const item=questions[current]; const buttons=[...answersEl.children];
 buttons.forEach((b,index)=>{b.disabled=true;if(index===item.c)b.classList.add("correct");if(index===i&&i!==item.c)b.classList.add("wrong")});
 if(i===item.c){score++;feedback.textContent="Correct! Nice work.";feedback.classList.add("correct-text")}
 else{feedback.textContent=`Not quite — the correct answer is “${item.a[item.c]}”.`;feedback.classList.add("wrong-text")}
 scoreLabel.textContent=`Score: ${score}`;progress.style.width=`${((current+1)/questions.length)*100}%`;
}
nextBtn.addEventListener("click",()=>{
 if(!answered){feedback.textContent="Choose an answer first.";return}
 if(current<questions.length-1){current++;loadQuestion()}
 else{
   questionEl.textContent=`You scored ${score}/${questions.length}!`;
   answersEl.innerHTML="";
   feedback.className="quiz-feedback correct-text";
   feedback.textContent=score===5?"Perfect score — you know your AI basics!":score>=3?"Great job — you have a solid AI foundation.":"Good start — explore the sections above and try again!";
   nextBtn.textContent="Try again ↻";
   nextBtn.onclick=()=>{current=0;score=0;nextBtn.onclick=null;loadQuestion()};
 }
});
loadQuestion();
