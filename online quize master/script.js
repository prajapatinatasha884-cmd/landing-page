let quizzes = [];

function showCreateQuiz() {
  document.getElementById('quizCreation').style.display = 'block';
  document.getElementById('quizTaking').style.display = 'none';
  document.getElementById('quizResult').style.display = 'none';
}

function showTakeQuiz() {
  document.getElementById('quizCreation').style.display = 'none';
  document.getElementById('quizTaking').style.display = 'block';
  document.getElementById('quizResult').style.display = 'none';

  loadQuizList();
}

function loadQuizList() {
  const quizList = document.getElementById('quizList');
  quizList.innerHTML = '<option value="">Select a Quiz</option>';
  quizzes.forEach((quiz, index) => {
    const option = document.createElement('option');
    option.value = index;
    option.textContent = `Quiz ${index + 1}`;
    quizList.appendChild(option);
  });
}

function loadQuiz() {
  const quizIndex = document.getElementById('quizList').value;
  if (quizIndex !== '') {
    const quiz = quizzes[quizIndex];
    let quizHTML = `<h3>${quiz.question}</h3>`;
    quiz.options.forEach((option, i) => {
      quizHTML += `<label><input type="radio" name="answer" value="option${i + 1}"> ${option}</label><br>`;
    });
    quizHTML += '<button onclick="submitQuizAnswer()">Submit Answer</button>';
    document.getElementById('quizQuestions').innerHTML = quizHTML;
  }
}

function submitQuizAnswer() {
  const selectedOption = document.querySelector('input[name="answer"]:checked');
  const quizIndex = document.getElementById('quizList').value;

  if (selectedOption && quizzes[quizIndex].correctAnswer === selectedOption.value) {
    alert('Correct Answer!');
  } else {
    alert('Wrong Answer!');
  }
}

function submitQuiz() {
  const question = document.getElementById('question').value;
  const options = [
    document.getElementById('option1').value,
    document.getElementById('option2').value,
    document.getElementById('option3').value,
    document.getElementById('option4').value
  ];
  const correctAnswer = document.getElementById('correctAnswer').value;

  const newQuiz = {
    question,
    options,
    correctAnswer
  };

  quizzes.push(newQuiz);

  alert('Quiz Created Successfully!');
  document.getElementById('quizForm').reset();
  showTakeQuiz();
}