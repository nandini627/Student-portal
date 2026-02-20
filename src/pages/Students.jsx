import { useState, useEffect } from 'react';
import './Students.css';

const INDIAN_NAMES = [
    'Aarav Sharma',
    'Priya Patel',
    'Rohan Verma',
    'Ananya Singh',
    'Karan Mehta',
    'Divya Nair',
];

function Students({ localStudents, onDelete }) {
    const [apiUsers, setApiUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/users')
            .then((res) => {
                if (!res.ok) throw new Error('Failed to fetch data');
                return res.json();
            })
            .then((data) => {
                // Replace API names with Indian names
                const indianized = data.slice(0, 6).map((user, i) => ({
                    ...user,
                    name: INDIAN_NAMES[i],
                }));
                setApiUsers(indianized);
                setLoading(false);
            })
            .catch((err) => {
                setError(err.message);
                setLoading(false);
            });
    }, []);

    if (loading) {
        return (
            <div className="students-container">
                <div className="loading-spinner">
                    <div className="spinner"></div>
                    <p>Loading...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="students-container">
                <div className="error-box">⚠️ Error: {error}</div>
            </div>
        );
    }

    return (
        <div className="students-container">
            <h2 className="page-title">📋 Students Directory</h2>
            <p className="page-subtitle">
                {apiUsers.length} API students &bull; {localStudents.length} added locally
            </p>

            {/* Locally Added Students */}
            {localStudents.length > 0 && (
                <>
                    <h3 className="section-label">✏️ Locally Added</h3>
                    <div className="cards-grid">
                        {localStudents.map((s, i) => (
                            <div key={`local-${i}`} className="user-card local-card">
                                <div className="card-avatar local-avatar">{s.name.charAt(0).toUpperCase()}</div>
                                <h3 className="card-name">{s.name}</h3>
                                <div className="card-info">
                                    <span className="card-icon">✉️</span>
                                    <span className="card-email">{s.email}</span>
                                </div>
                                <div className="card-info">
                                    <span className="card-icon">📞</span>
                                    <span className="card-phone">{s.phone}</span>
                                </div>
                                <div className="card-info">
                                    <span className="card-icon">🧑</span>
                                    <span className="card-phone">{s.gender}</span>
                                </div>
                                <button
                                    className="card-delete-btn"
                                    onClick={() => onDelete(i)}
                                    title="Delete student"
                                >
                                    ✕ Delete
                                </button>
                            </div>
                        ))}
                    </div>
                </>
            )}

            {/* API Students with Indian Names */}
            <h3 className="section-label">🌐 From API</h3>
            <div className="cards-grid">
                {apiUsers.map((user) => (
                    <div key={user.id} className="user-card">
                        <div className="card-avatar">{user.name.charAt(0)}</div>
                        <h3 className="card-name">{user.name}</h3>
                        <div className="card-info">
                            <span className="card-icon">✉️</span>
                            <a href={`mailto:${user.email}`} className="card-email">{user.email}</a>
                        </div>
                        <div className="card-info">
                            <span className="card-icon">📞</span>
                            <span className="card-phone">{user.phone}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Students;
