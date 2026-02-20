import './Home.css';

function Home({ students, onDelete }) {
    return (
        <div className="home-container">
            <div className="home-card">
                <h1 className="home-title">🎓 Student Portal</h1>
                <p className="home-subtitle">Manage and track your students easily</p>

                <div className="home-stat">
                    <span className="stat-number">{students.length}</span>
                    <span className="stat-label">Total Students Registered</span>
                </div>

                {students.length === 0 ? (
                    <p className="no-students">No students added yet.</p>
                ) : (
                    <div className="student-list">
                        {students.map((s, i) => (
                            <div key={i} className="student-row">
                                <div className="student-row-info">
                                    <div className="student-avatar">{s.name.charAt(0).toUpperCase()}</div>
                                    <div className="student-details">
                                        <span className="student-name">{s.name}</span>
                                        <span className="student-meta">{s.email} &bull; {s.phone} &bull; {s.gender}</span>
                                    </div>
                                </div>
                                <button
                                    className="delete-btn"
                                    onClick={() => onDelete(i)}
                                    title="Delete student"
                                >
                                    ✕
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

export default Home;
