import { useState } from "react";
import "../../styles/superadmin.css";

export default function ManageTests() {
  const [questions, setQuestions] = useState([]);
  const [question, setQuestion] = useState({
    text: "",
    image: "",
    answers: ["", "", "", ""],
    correct: [],
    points: 1,
  });

  const handleQuestionChange = (e) => {
    setQuestion({ ...question, [e.target.name]: e.target.value });
  };

  const handleAnswerChange = (index, value) => {
    const updated = [...question.answers];
    updated[index] = value;
    setQuestion({ ...question, answers: updated });
  };

  const handleCheckboxChange = (index) => {
    const selected = [...question.correct];
    if (selected.includes(index)) {
      selected.splice(selected.indexOf(index), 1);
    } else {
      selected.push(index);
    }
    setQuestion({ ...question, correct: selected });
  };

  const handleAddQuestion = () => {
    setQuestions([...questions, question]);
    setQuestion({
      text: "",
      image: "",
      answers: ["", "", "", ""],
      correct: [],
      points: 1,
    });
  };

  return (
    <div className="manage-tests-page">
      <h2>Manage Tests</h2>
      <p>Create new test questions with points and multiple answers.</p>

      <div className="question-form">
        <input
          name="text"
          placeholder="Question text"
          value={question.text}
          onChange={handleQuestionChange}
        />

        <label>Upload Image (optional):</label>
        <input
          type="file"
          onChange={(e) =>
            setQuestion({ ...question, image: URL.createObjectURL(e.target.files[0]) })
          }
        />

        <label>Points:</label>
        <input
          type="number"
          name="points"
          value={question.points}
          min="1"
          max="10"
          onChange={handleQuestionChange}
        />

        <h4>Answers (select correct ones):</h4>
        {question.answers.map((ans, i) => (
          <div key={i} className="answer-option">
            <input
              type="text"
              value={ans}
              onChange={(e) => handleAnswerChange(i, e.target.value)}
              placeholder={`Answer ${i + 1}`}
            />
            <input
              type="checkbox"
              checked={question.correct.includes(i)}
              onChange={() => handleCheckboxChange(i)}
            />
          </div>
        ))}

        <button type="button" onClick={handleAddQuestion}>
          Add Question
        </button>
      </div>

      <div className="questions-list">
        <h3>Created Questions</h3>
        {questions.length === 0 ? (
          <p>No questions added yet.</p>
        ) : (
          questions.map((q, index) => (
            <div key={index} className="question-card">
              <h4>{q.text}</h4>
              {q.image && <img src={q.image} alt="question" />}
              <ul>
                {q.answers.map((a, i) => (
                  <li key={i}>
                    {a} {q.correct.includes(i) && <strong>(✔)</strong>}
                  </li>
                ))}
              </ul>
              <p>Points: {q.points}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
