// src/pages/student/Evaluate.jsx
const EvaluationForm = ({ questions }) => {
  return (
    <form className="space-y-6 bg-white p-8 rounded-xl shadow-sm border">
      {questions.map((q) => (
        <div key={q.id} className="border-b pb-4">
          <p className="font-medium text-gray-700 mb-2">{q.text}</p>
          <div className="flex gap-4">
            {[1, 2, 3, 4, 5].map(score => (
              <label key={score} className="flex items-center gap-1 cursor-pointer">
                <input type="radio" name={`q-${q.id}`} value={score} className="w-4 h-4 text-indigo-600" />
                <span>{score}</span>
              </label>
            ))}
          </div>
        </div>
      ))}
      <button className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition">
        Submit Evaluation
      </button>
    </form>
  );
};