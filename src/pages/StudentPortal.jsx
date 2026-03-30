import { useState, useEffect } from 'react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { LogOut, CheckCircle, BookOpen, Loader2, User } from 'lucide-react';

export default function StudentPortal() {
  const { user, logout } = useAuth();
  const [courses, setCourses] = useState([]);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(false);
  const [ratings, setRatings] = useState({ 
    teaching_quality: 0, 
    punctuality: 0, 
    course_content: 0, 
    comments: "" 
  });

  // Load courses upon login
  useEffect(() => {
    api.get('/courses/')
      .then(res => setCourses(res.data))
      .catch(err => {
        console.error("Fetch error:", err);
        // Fallback para hindi blank ang screen habang nagte-test
        setCourses([{ id: 1, name: "Web Development", code: "IT101", faculty_name: "Prof. Aris", faculty: 2 }]);
      });
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Check if all stars are selected
    if (!ratings.teaching_quality || !ratings.punctuality || !ratings.course_content) {
      alert("Please provide a rating for all categories.");
      return;
    }

    setLoading(true);

    // Payload construction - matches Django model fields
    const payload = {
      course: selected.id,
      faculty: selected.faculty,
      teaching_quality: ratings.teaching_quality,
      punctuality: ratings.punctuality,
      course_content: ratings.course_content,
      comments: ratings.comments
    };

    try {
      const response = await api.post('/submit-evaluation/', payload);
      
      if (response.status === 201 || response.status === 200) {
        alert("✅ Evaluation submitted successfully!");
        setCourses(prev => prev.filter(c => c.id !== selected.id));
        setSelected(null);
        setRatings({ teaching_quality: 0, punctuality: 0, course_content: 0, comments: "" });
      }
    } catch (err) {
      console.error("Submission error details:", err.response?.data);
      const errorMsg = err.response?.data 
        ? JSON.stringify(err.response.data) 
        : "Check if Django is running and terminal is showing requests.";
      alert("Submission Failed: " + errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header Section */}
      <nav className="bg-white border-b px-8 py-4 flex justify-between items-center shadow-sm sticky top-0 z-10">
        <div className="flex items-center gap-2">
          <BookOpen className="text-indigo-600" size={24} />
          <h1 className="font-black text-indigo-800 text-xl tracking-tighter">CIT EVALUATION</h1>
        </div>
        <div className="flex items-center gap-4">
          <div className="hidden sm:block text-right">
            <p className="text-[10px] font-bold text-slate-400 uppercase">Logged in as</p>
            <p className="text-sm font-bold text-slate-700">{user?.username || 'Student'}</p>
          </div>
          <button onClick={logout} className="text-red-500 font-bold hover:bg-red-50 px-4 py-2 rounded-xl flex items-center gap-2 transition-all">
            <LogOut size={18}/> Logout
          </button>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto p-6 md:p-10">
        {!selected ? (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-slate-800">Pending Evaluations</h2>
            <div className="grid gap-4">
              {courses.map(course => (
                <div key={course.id} className="bg-white p-6 rounded-3xl flex justify-between items-center border border-slate-100 hover:border-indigo-300 transition-all shadow-sm">
                  <div>
                    <span className="text-indigo-500 font-bold text-xs">{course.code}</span>
                    <h3 className="text-xl font-black text-slate-800">{course.name}</h3>
                    <p className="text-slate-400 text-sm flex items-center gap-1"><User size={14}/> {course.faculty_name}</p>
                  </div>
                  <button 
                    onClick={() => setSelected(course)} 
                    className="bg-indigo-600 text-white px-6 py-2 rounded-xl font-bold hover:bg-indigo-700 transition-all"
                  >
                    Rate Now
                  </button>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="max-w-2xl mx-auto bg-white p-8 md:p-12 rounded-[2.5rem] shadow-xl border border-slate-50 animate-in fade-in zoom-in-95 duration-300">
            <button onClick={() => setSelected(null)} className="text-indigo-600 font-bold mb-6 flex items-center gap-1 hover:gap-2 transition-all">
              ← Back to courses
            </button>
            <h2 className="text-3xl font-black text-slate-800 mb-2">{selected.name}</h2>
            <p className="text-slate-400 mb-10 italic text-sm">Evaluation is Anonymous</p>
            
            <form onSubmit={handleSubmit} className="space-y-10">
              {['teaching_quality', 'punctuality', 'course_content'].map(metric => (
                <div key={metric}>
                  <label className="block font-bold text-slate-700 capitalize mb-4 text-lg">
                    {metric.replace('_', ' ')}
                  </label>
                  <div className="flex justify-between gap-2">
                    {[1, 2, 3, 4, 5].map(n => (
                      <button 
                        key={n} 
                        type="button" 
                        onClick={() => setRatings({...ratings, [metric]: n})} 
                        className={`flex-1 py-4 rounded-2xl border-2 font-black text-xl transition-all ${
                          ratings[metric] === n 
                          ? 'bg-indigo-600 border-indigo-600 text-white shadow-md' 
                          : 'bg-slate-50 border-transparent text-slate-300 hover:border-slate-200'
                        }`}
                      >
                        {n}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
              
              <div>
                <label className="block font-bold text-slate-700 mb-4 text-lg">Comments (Optional)</label>
                <textarea 
                  placeholder="Share your thoughts..." 
                  className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl h-32 outline-none focus:border-indigo-500 transition-all"
                  onChange={e => setRatings({...ratings, comments: e.target.value})}
                  value={ratings.comments}
                />
              </div>

              <button 
                type="submit" 
                disabled={loading}
                className="w-full bg-indigo-600 text-white py-5 rounded-2xl font-black text-xl flex items-center justify-center gap-3 hover:bg-indigo-700 disabled:opacity-50 transition-all"
              >
                {loading ? <Loader2 className="animate-spin" /> : <CheckCircle />}
                {loading ? 'Submitting...' : 'Submit Evaluation'}
              </button>
            </form>
          </div>
        )}
      </main>
    </div>
  );
}