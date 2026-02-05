let role = '';
let questions = [];
let current = 0;
let score = 0;
let timer;

function selectRole(selectedRole) {
    role = selectedRole;
    document.getElementById("roleSelect").style.display = "none";
    document.getElementById("mainApp").style.display = "block";
    if (role === "organizer") {
        document.getElementById("organizer").style.display = "block";
        document.getElementById("startBtn").style.display = "none";
        document.getElementById("backFromStartBtn").style.display = "none";
        document.getElementById("navButtons").style.display = "flex";
        document.getElementById("backToRole").style.display = "none";
    } else {
        document.getElementById("organizer").style.display = "none";
        document.getElementById("startBtn").style.display = "block";
        document.getElementById("backFromStartBtn").style.display = "block";
        document.getElementById("navButtons").style.display = "none";
        document.getElementById("backToRole").style.display = "none";
    }
}

function addQuestion() {
    const question = document.getElementById("question").value;
    const options = [
        document.getElementById("opt1").value,
        document.getElementById("opt2").value,
        document.getElementById("opt3").value,
        document.getElementById("opt4").value
    ];
    const answer = parseInt(document.getElementById("answer").value);
    if (!question || options.includes("") || isNaN(answer) || answer < 0 || answer > 3) {
        document.getElementById("msg").innerText = "Fill all fields correctly (0–3)";
        return;
    }
    questions.push({ question, options, answer });
    document.getElementById("msg").innerText = "Question Added ✅";
    document.querySelectorAll("#organizer input").forEach(i => i.value = "");
}

function submitQuestions() {
    if (questions.length === 0) {
        alert("Please add at least one question before submitting!");
        return;
    }
    alert("All questions submitted successfully! Now Attender can start the quiz.");
    document.getElementById("mainApp").style.display = "none";
    document.getElementById("roleSelect").style.display = "block";
    document.getElementById("organizer").style.display = "block";
    document.querySelectorAll("#organizer input").forEach(i => i.value = "");
}

function startQuiz() {
    if (questions.length === 0) {
        alert("No questions available. Organizer needs to submit questions first!");
        return;
    }
    current = 0;
    score = 0;
    document.getElementById("quiz").style.display = "block";
    document.getElementById("startBtn").style.display = "none";
    document.getElementById("backFromStartBtn").style.display = "none";
    document.getElementById("result").style.display = "none";
    document.getElementById("navButtons").style.display = "flex";
    document.getElementById("backToRole").style.display = "block";
    loadQuestion();
}

function loadQuestion() {
    const q = questions[current];
    document.getElementById("qText").innerText = q.question;
    const optionsDiv = document.getElementById("options");
    optionsDiv.innerHTML = "";
    q.options.forEach((opt, index) => {
        const btn = document.createElement("button");
        btn.className = "option";
        btn.innerText = opt;
        btn.onclick = () => checkAnswer(btn, index);
        optionsDiv.appendChild(btn);
    });
    document.getElementById("backBtn").style.display = current === 0 ? "none" : "block";
    document.getElementById("nextBtn").style.display = "none";
}

function checkAnswer(button, selectedIndex) {
    const correctIndex = questions[current].answer;
    const buttons = document.querySelectorAll(".option");
    buttons.forEach(btn => btn.disabled = true);
    if (selectedIndex !== correctIndex) {
        button.style.backgroundColor = "#35dca7";
        button.style.color = "#fff";
    } else {
        score++;
    }
    document.getElementById("nextBtn").style.display = "block";
}

function nextQuestion() {
    current++;
    if (current >= questions.length) showResult();
    else loadQuestion();
}

function prevQuestion() {
    if (current > 0) {
        current--;
        loadQuestion();
    }
}

function backToRole() {
    document.getElementById("mainApp").style.display = "none";
    document.getElementById("roleSelect").style.display = "block";
    document.getElementById("startBtn").style.display = "none";
    document.getElementById("backFromStartBtn").style.display = "none";
    document.getElementById("quiz").style.display = "none";
    document.getElementById("organizer").style.display = "none";
    document.getElementById("navButtons").style.display = "none";
}

function showResult() {
    document.getElementById("quiz").style.display = "none";
    document.getElementById("result").style.display = "block";
    document.getElementById("result").innerHTML = `
        <h2>Quiz Completed 🎉</h2>
        <p>Score: ${score} / ${questions.length}</p>
        <button onclick="backToRole()">Back to Role Selection</button>
    `;
}



