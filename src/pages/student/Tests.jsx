import "../../styles/student.css";

export default function Tests() {
  return (
    <div className="tests-page">
      <h2>Driving School Tests</h2>
      <p>Select a test to begin:</p>

      <div className="test-list">
        <div className="test-card">
          <h3>Test 1</h3>
          <p>20 Questions</p>
          <button>Start Test</button>
        </div>
        <div className="test-card">
          <h3>Test 2</h3>
          <p>25 Questions</p>
          <button>Start Test</button>
        </div>
      </div>
    </div>
  );
}
